from datetime import datetime, timezone

from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session, selectinload

from app.api.deps import get_current_user, get_db
from app.models.models import (
    Course,
    Flashcard,
    FlashcardDeck,
    FlashcardReview,
    Lesson,
    LessonProgress,
    Module,
    QuizAttempt,
    User,
)
from app.schemas.schemas import DashboardOut, QuizAttemptOut, UserOut, ProfileOut

router = APIRouter(tags=["dashboard"])


def _as_utc(dt):
    if dt is None:
        return None
    if dt.tzinfo is None:
        return dt.replace(tzinfo=timezone.utc)
    return dt.astimezone(timezone.utc)


def _user_out(user: User) -> UserOut:
    profile = None
    if user.profile:
        profile = ProfileOut(
            goal=user.profile.goal,
            experience_level=user.profile.experience_level,
            certification_pathway=user.profile.certification_pathway,
            target_date=user.profile.target_date,
            daily_goal_minutes=user.profile.daily_goal_minutes,
            timezone=user.profile.timezone,
            state=getattr(user.profile, "state", None),
            locality=getattr(user.profile, "locality", None),
        )
    return UserOut(id=user.id, email=user.email, display_name=user.display_name, role=user.role, profile=profile)


@router.get("/dashboard", response_model=DashboardOut)
def dashboard(db: Session = Depends(get_db), current_user: User = Depends(get_current_user)):
    # Lesson progress stats
    published_lessons = (
        db.query(Lesson)
        .join(Module, Lesson.module_id == Module.id)
        .join(Course, Module.course_id == Course.id)
        .filter(Lesson.status == "published", Module.status == "published", Course.status == "published")
        .all()
    )
    lesson_ids = [l.id for l in published_lessons]
    progress_rows = (
        db.query(LessonProgress)
        .filter(LessonProgress.user_id == current_user.id, LessonProgress.lesson_id.in_(lesson_ids))
        .all()
    ) if lesson_ids else []
    prog_map = {p.lesson_id: p for p in progress_rows}
    completed_lessons = sum(1 for l in published_lessons if (prog_map.get(l.id) and prog_map[l.id].status == "completed"))
    in_progress = sum(1 for l in published_lessons if (prog_map.get(l.id) and prog_map[l.id].status == "in_progress"))

    # Recent attempts
    attempts = (
        db.query(QuizAttempt)
        .filter(QuizAttempt.user_id == current_user.id)
        .order_by(QuizAttempt.started_at.desc())
        .limit(5)
        .all()
    )
    submitted = [a for a in attempts if a.status == "submitted" and a.score_percent is not None]
    avg_score = round(sum(a.score_percent for a in submitted) / len(submitted), 1) if submitted else None

    # Domain performance aggregate from submitted attempts
    all_submitted = (
        db.query(QuizAttempt)
        .filter(QuizAttempt.user_id == current_user.id, QuizAttempt.status == "submitted")
        .order_by(QuizAttempt.started_at.desc())
        .limit(20)
        .all()
    )
    domain_agg: dict[str, dict] = {}
    for a in all_submitted:
        for topic, info in (a.domain_summary or {}).items():
            d = domain_agg.setdefault(topic, {"topic": topic, "correct": 0, "total": 0})
            d["correct"] += int(info.get("correct", 0))
            d["total"] += int(info.get("total", 0))
    domain_performance = []
    for d in domain_agg.values():
        d["percent"] = round((d["correct"] / d["total"] * 100), 1) if d["total"] else 0.0
        domain_performance.append(d)
    domain_performance.sort(key=lambda x: x["percent"])

    # Due flashcards
    now = datetime.now(timezone.utc)
    published_cards = (
        db.query(Flashcard)
        .join(FlashcardDeck)
        .filter(Flashcard.status == "published", FlashcardDeck.status == "published")
        .all()
    )
    reviews = db.query(FlashcardReview).filter(FlashcardReview.user_id == current_user.id).order_by(FlashcardReview.reviewed_at.desc()).all()
    latest: dict[str, FlashcardReview] = {}
    for r in reviews:
        if r.flashcard_id not in latest:
            latest[r.flashcard_id] = r
    due_count = 0
    for c in published_cards:
        lr = latest.get(c.id)
        next_due = _as_utc(lr.next_due_at) if lr else None
        if lr is None or (next_due is not None and next_due <= now):
            due_count += 1

    # Continue learning: first in-progress lesson, else next not-started
    continue_learning = None
    # prefer in-progress
    in_prog_rows = [p for p in progress_rows if p.status == "in_progress"]
    in_prog_rows.sort(key=lambda p: _as_utc(p.last_accessed_at) or _as_utc(p.updated_at) or datetime.min.replace(tzinfo=timezone.utc), reverse=True)
    target_lesson = None
    if in_prog_rows:
        target_lesson = db.get(Lesson, in_prog_rows[0].lesson_id)
    if not target_lesson:
        # next not completed in course order
        courses = (
            db.query(Course)
            .options(selectinload(Course.modules).selectinload(Module.lessons))
            .filter(Course.status == "published")
            .order_by(Course.sort_order)
            .all()
        )
        for c in courses:
            for m in sorted([m for m in c.modules if m.status == "published"], key=lambda x: x.sort_order):
                for l in sorted([l for l in m.lessons if l.status == "published"], key=lambda x: x.sort_order):
                    p = prog_map.get(l.id)
                    if not p or p.status != "completed":
                        target_lesson = l
                        break
                if target_lesson:
                    break
            if target_lesson:
                break
    if target_lesson:
        mod = db.get(Module, target_lesson.module_id)
        course = db.get(Course, mod.course_id) if mod else None
        continue_learning = {
            "lesson_id": target_lesson.id,
            "lesson_title": target_lesson.title,
            "module_title": mod.title if mod else None,
            "course_title": course.title if course else None,
            "course_slug": course.slug if course else None,
        }

    # Recommendations
    recommendations = []
    weakest = [d for d in domain_performance if d["total"] >= 2][:2]
    for d in weakest:
        recommendations.append({
            "type": "review_topic",
            "title": f"Review {d['topic']}",
            "reason": f"Recent accuracy: {d['percent']}% ({d['correct']}/{d['total']}).",
            "topic": d["topic"],
        })
    if due_count > 0:
        recommendations.insert(0, {
            "type": "flashcards",
            "title": "Review due flashcards",
            "reason": f"You have {due_count} card(s) due for review.",
        })
    if not recommendations and continue_learning:
        recommendations.append({
            "type": "lesson",
            "title": f"Continue: {continue_learning['lesson_title']}",
            "reason": "Pick up where you left off.",
            "lesson_id": continue_learning["lesson_id"],
        })

    return DashboardOut(
        user=_user_out(current_user),
        stats={
            "lessons_completed": completed_lessons,
            "lessons_in_progress": in_progress,
            "lessons_total": len(published_lessons),
            "completion_percent": round((completed_lessons / len(published_lessons) * 100), 1) if published_lessons else 0.0,
            "quizzes_taken": len([a for a in all_submitted]),
            "average_score": avg_score,
            "due_flashcards": due_count,
        },
        continue_learning=continue_learning,
        recent_attempts=[
            QuizAttemptOut(
                id=a.id, mode=a.mode, status=a.status, started_at=a.started_at, submitted_at=a.submitted_at,
                time_limit_seconds=a.time_limit_seconds, score_percent=a.score_percent, correct_count=a.correct_count,
                question_count=a.question_count, config_json=a.config_json,
            ) for a in attempts
        ],
        domain_performance=domain_performance,
        due_flashcards_count=due_count,
        recommendations=recommendations,
    )

@router.get("/progress/summary")
def progress_summary(db: Session = Depends(get_db), current_user: User = Depends(get_current_user)):
    # reuse dashboard logic pieces
    published_lessons = (
        db.query(Lesson)
        .join(Module, Lesson.module_id == Module.id)
        .join(Course, Module.course_id == Course.id)
        .filter(Lesson.status == "published", Module.status == "published", Course.status == "published")
        .all()
    )
    lesson_ids = [l.id for l in published_lessons]
    progress_rows = (
        db.query(LessonProgress)
        .filter(LessonProgress.user_id == current_user.id, LessonProgress.lesson_id.in_(lesson_ids))
        .all()
    ) if lesson_ids else []
    prog_map = {p.lesson_id: p for p in progress_rows}
    completed_lessons = sum(1 for l in published_lessons if (prog_map.get(l.id) and prog_map[l.id].status == "completed"))

    all_submitted = (
        db.query(QuizAttempt)
        .filter(QuizAttempt.user_id == current_user.id, QuizAttempt.status == "submitted")
        .order_by(QuizAttempt.started_at.desc())
        .all()
    )
    domain_agg: dict[str, dict] = {}
    for a in all_submitted:
        for topic, info in (a.domain_summary or {}).items():
            d = domain_agg.setdefault(topic, {"topic": topic, "correct": 0, "total": 0})
            d["correct"] += int(info.get("correct", 0))
            d["total"] += int(info.get("total", 0))
    domain_performance = []
    for d in domain_agg.values():
        d["percent"] = round((d["correct"] / d["total"] * 100), 1) if d["total"] else 0.0
        domain_performance.append(d)
    domain_performance.sort(key=lambda x: x["percent"])

    recent = all_submitted[:10]
    avg_score = round(sum(a.score_percent for a in recent if a.score_percent is not None) / len([a for a in recent if a.score_percent is not None]), 1) if any(a.score_percent is not None for a in recent) else None

    return {
        "lessons_completed": completed_lessons,
        "lessons_total": len(published_lessons),
        "completion_percent": round((completed_lessons / len(published_lessons) * 100), 1) if published_lessons else 0.0,
        "quizzes_taken": len(all_submitted),
        "average_score": avg_score,
        "domain_performance": domain_performance,
        "recent_attempts": [
            {
                "id": a.id, "mode": a.mode, "score_percent": a.score_percent,
                "correct_count": a.correct_count, "question_count": a.question_count,
                "started_at": a.started_at.isoformat() if a.started_at else None,
            } for a in recent
        ],
    }
