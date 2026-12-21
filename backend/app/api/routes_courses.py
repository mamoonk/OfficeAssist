from datetime import datetime, timezone

from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session, selectinload

from app.api.deps import get_current_user_optional, get_db, get_current_user
from app.models.models import Course, Lesson, LessonProgress, Module, User
from app.schemas.schemas import CourseDetail, CourseSummary, LessonOut, LessonProgressUpdate, LessonSummary, ModuleOut

router = APIRouter(tags=["courses"])


def _lesson_completed_map(db: Session, user: User | None, lesson_ids: list[str]) -> dict[str, bool]:
    if not user or not lesson_ids:
        return {}
    rows = (
        db.query(LessonProgress)
        .filter(LessonProgress.user_id == user.id, LessonProgress.lesson_id.in_(lesson_ids))
        .all()
    )
    return {r.lesson_id: r.status == "completed" for r in rows}


@router.get("/courses", response_model=list[CourseSummary])
def list_courses(db: Session = Depends(get_db), current_user: User | None = Depends(get_current_user_optional)):
    courses = (
        db.query(Course)
        .options(selectinload(Course.modules).selectinload(Module.lessons))
        .filter(Course.status == "published")
        .order_by(Course.sort_order, Course.title)
        .all()
    )
    all_lesson_ids = [l.id for c in courses for m in c.modules for l in m.lessons if l.status == "published"]
    completed = _lesson_completed_map(db, current_user, all_lesson_ids)

    result = []
    for c in courses:
        lessons = [l for m in c.modules for l in m.lessons if l.status == "published"]
        done = sum(1 for l in lessons if completed.get(l.id))
        pct = (done / len(lessons) * 100) if lessons else 0.0
        result.append(
            CourseSummary(
                id=c.id,
                slug=c.slug,
                title=c.title,
                summary=c.summary,
                level=c.level,
                estimated_minutes=c.estimated_minutes,
                status=c.status,
                module_count=len([m for m in c.modules if m.status == "published"]),
                lesson_count=len(lessons),
                progress_percent=round(pct, 1),
            )
        )
    return result


@router.get("/courses/{course_slug}", response_model=CourseDetail)
def get_course(course_slug: str, db: Session = Depends(get_db), current_user: User | None = Depends(get_current_user_optional)):
    course = (
        db.query(Course)
        .options(selectinload(Course.modules).selectinload(Module.lessons))
        .filter(Course.slug == course_slug, Course.status == "published")
        .first()
    )
    if not course:
        raise HTTPException(status_code=404, detail="Course not found")
    lesson_ids = [l.id for m in course.modules for l in m.lessons if l.status == "published"]
    completed = _lesson_completed_map(db, current_user, lesson_ids)
    modules_out = []
    total = 0
    done_total = 0
    for m in sorted([m for m in course.modules if m.status == "published"], key=lambda x: x.sort_order):
        lessons_out = []
        for l in sorted([l for l in m.lessons if l.status == "published"], key=lambda x: x.sort_order):
            total += 1
            is_done = bool(completed.get(l.id))
            if is_done:
                done_total += 1
            lessons_out.append(
                LessonSummary(
                    id=l.id,
                    slug=l.slug,
                    title=l.title,
                    summary=l.summary,
                    estimated_minutes=l.estimated_minutes,
                    sort_order=l.sort_order,
                    status=l.status,
                    completed=is_done,
                )
            )
        modules_out.append(ModuleOut(id=m.id, title=m.title, summary=m.summary, sort_order=m.sort_order, lessons=lessons_out))
    pct = (done_total / total * 100) if total else 0.0
    return CourseDetail(
        id=course.id,
        slug=course.slug,
        title=course.title,
        summary=course.summary,
        level=course.level,
        estimated_minutes=course.estimated_minutes,
        status=course.status,
        module_count=len(modules_out),
        lesson_count=total,
        progress_percent=round(pct, 1),
        modules=modules_out,
    )


@router.get("/lessons/{lesson_id}", response_model=LessonOut)
def get_lesson(lesson_id: str, db: Session = Depends(get_db), current_user: User | None = Depends(get_current_user_optional)):
    lesson = (
        db.query(Lesson)
        .options(selectinload(Lesson.module).selectinload(Module.course), selectinload(Lesson.module).selectinload(Module.lessons))
        .filter(Lesson.id == lesson_id)
        .first()
    )
    if not lesson or lesson.status != "published" or lesson.module.status != "published" or lesson.module.course.status != "published":
        raise HTTPException(status_code=404, detail="Lesson not found")

    completed = False
    if current_user:
        prog = (
            db.query(LessonProgress)
            .filter(LessonProgress.user_id == current_user.id, LessonProgress.lesson_id == lesson.id)
            .first()
        )
        completed = bool(prog and prog.status == "completed")
        # mark as in_progress on access
        now = datetime.now(timezone.utc)
        if not prog:
            prog = LessonProgress(
                user_id=current_user.id,
                lesson_id=lesson.id,
                status="in_progress",
                completion_percent=10.0,
                started_at=now,
                last_accessed_at=now,
            )
            db.add(prog)
        else:
            if prog.status == "not_started":
                prog.status = "in_progress"
                prog.completion_percent = max(prog.completion_percent, 10.0)
                prog.started_at = prog.started_at or now
            prog.last_accessed_at = now
        db.commit()

    siblings = sorted([l for l in lesson.module.lessons if l.status == "published"], key=lambda x: x.sort_order)
    idx = next((i for i, l in enumerate(siblings) if l.id == lesson.id), None)
    prev_id = siblings[idx - 1].id if idx is not None and idx > 0 else None
    next_id = siblings[idx + 1].id if idx is not None and idx < len(siblings) - 1 else None

    return LessonOut(
        id=lesson.id,
        module_id=lesson.module_id,
        course_id=lesson.module.course_id,
        course_title=lesson.module.course.title,
        module_title=lesson.module.title,
        slug=lesson.slug,
        title=lesson.title,
        summary=lesson.summary,
        body_json=lesson.body_json or [],
        learning_objectives=lesson.learning_objectives or [],
        estimated_minutes=lesson.estimated_minutes,
        sort_order=lesson.sort_order,
        status=lesson.status,
        completed=completed,
        next_lesson_id=next_id,
        prev_lesson_id=prev_id,
    )


@router.put("/lessons/{lesson_id}/progress")
def update_lesson_progress(
    lesson_id: str,
    payload: LessonProgressUpdate,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    lesson = db.get(Lesson, lesson_id)
    if not lesson or lesson.status != "published":
        raise HTTPException(status_code=404, detail="Lesson not found")
    prog = (
        db.query(LessonProgress)
        .filter(LessonProgress.user_id == current_user.id, LessonProgress.lesson_id == lesson_id)
        .first()
    )
    now = datetime.now(timezone.utc)
    if not prog:
        prog = LessonProgress(user_id=current_user.id, lesson_id=lesson_id, started_at=now)
        db.add(prog)
    prog.status = payload.status
    if payload.completion_percent is not None:
        prog.completion_percent = payload.completion_percent
    elif payload.status == "completed":
        prog.completion_percent = 100.0
    elif payload.status == "in_progress":
        prog.completion_percent = max(prog.completion_percent, 10.0)
    if payload.status == "completed":
        prog.completed_at = now
        prog.completion_percent = 100.0
    prog.last_accessed_at = now
    if not prog.started_at:
        prog.started_at = now
    db.commit()
    return {"ok": True, "lesson_id": lesson_id, "status": prog.status, "completion_percent": prog.completion_percent}
