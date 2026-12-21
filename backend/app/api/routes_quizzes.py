import random
from datetime import datetime, timezone

from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session, selectinload

from app.api.deps import get_current_user, get_db
from app.models.models import Question, QuizAttempt, QuizResponse, User, LessonProgress, Lesson, Module
from app.schemas.schemas import (
    QuizAnswerIn,
    QuizAttemptDetail,
    QuizAttemptOut,
    QuizQuestionItem,
    QuizResultItem,
    QuizResultOut,
    QuizStartRequest,
    QuestionOptionOut,
    QuestionOut,
)

router = APIRouter(prefix="/quizzes", tags=["quizzes"])


def _attempt_out(a: QuizAttempt) -> QuizAttemptOut:
    return QuizAttemptOut(
        id=a.id,
        mode=a.mode,
        status=a.status,
        started_at=a.started_at,
        submitted_at=a.submitted_at,
        time_limit_seconds=a.time_limit_seconds,
        score_percent=a.score_percent,
        correct_count=a.correct_count,
        question_count=a.question_count,
        config_json=a.config_json,
    )


def _question_public(q: Question) -> QuestionOut:
    return QuestionOut(
        id=q.id,
        module_id=q.module_id,
        topic=q.topic,
        difficulty=q.difficulty,
        stem=q.stem,
        options=[QuestionOptionOut(option_key=o.option_key, option_text=o.option_text) for o in sorted(q.options, key=lambda x: x.sort_order)],
    )


def _as_utc(dt):
    if dt is None:
        return None
    if dt.tzinfo is None:
        return dt.replace(tzinfo=timezone.utc)
    return dt.astimezone(timezone.utc)


def _is_expired(attempt: QuizAttempt) -> bool:
    if attempt.status != "in_progress":
        return False
    if not attempt.time_limit_seconds:
        return False
    started = _as_utc(attempt.started_at)
    if started is None:
        return False
    elapsed = (datetime.now(timezone.utc) - started).total_seconds()
    return elapsed > attempt.time_limit_seconds + 5  # small grace


@router.post("/start", response_model=QuizAttemptDetail)
def start_quiz(payload: QuizStartRequest, db: Session = Depends(get_db), current_user: User = Depends(get_current_user)):
    q = db.query(Question).options(selectinload(Question.options)).filter(Question.status == "published")
    if payload.module_id:
        q = q.filter(Question.module_id == payload.module_id)
    if payload.topic:
        q = q.filter(Question.topic == payload.topic)
    questions = q.all()
    if not questions:
        raise HTTPException(status_code=400, detail="No questions available for the selected filters.")
    random.shuffle(questions)
    selected = questions[: payload.question_count]

    attempt = QuizAttempt(
        user_id=current_user.id,
        mode=payload.mode,
        status="in_progress",
        question_count=len(selected),
        time_limit_seconds=payload.time_limit_seconds,
        config_json={
            "module_id": payload.module_id,
            "topic": payload.topic,
            "question_count": payload.question_count,
        },
    )
    db.add(attempt)
    db.flush()

    items: list[QuizQuestionItem] = []
    for idx, question in enumerate(selected):
        resp = QuizResponse(
            attempt_id=attempt.id,
            question_id=question.id,
            question_version=question.content_version,
            sort_order=idx,
        )
        db.add(resp)
        db.flush()
        items.append(QuizQuestionItem(response_id=resp.id, question=_question_public(question)))

    db.commit()
    db.refresh(attempt)
    return QuizAttemptDetail(attempt=_attempt_out(attempt), questions=items)


@router.get("/attempts/{attempt_id}", response_model=QuizAttemptDetail)
def get_attempt(attempt_id: str, db: Session = Depends(get_db), current_user: User = Depends(get_current_user)):
    attempt = (
        db.query(QuizAttempt)
        .options(selectinload(QuizAttempt.responses).selectinload(QuizResponse.question).selectinload(Question.options))
        .filter(QuizAttempt.id == attempt_id, QuizAttempt.user_id == current_user.id)
        .first()
    )
    if not attempt:
        raise HTTPException(status_code=404, detail="Attempt not found")
    if _is_expired(attempt):
        # auto-submit expired attempt as-is
        _grade_attempt(db, attempt)
        db.commit()
        db.refresh(attempt)
    items = []
    for r in sorted(attempt.responses, key=lambda x: x.sort_order):
        items.append(
            QuizQuestionItem(
                response_id=r.id,
                question=_question_public(r.question),
                selected_option_key=r.selected_option_key,
                marked_for_review=r.marked_for_review,
            )
        )
    return QuizAttemptDetail(attempt=_attempt_out(attempt), questions=items)


@router.put("/attempts/{attempt_id}/responses/{question_id}")
def save_response(
    attempt_id: str,
    question_id: str,
    payload: QuizAnswerIn,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    attempt = db.query(QuizAttempt).filter(QuizAttempt.id == attempt_id, QuizAttempt.user_id == current_user.id).first()
    if not attempt:
        raise HTTPException(status_code=404, detail="Attempt not found")
    if attempt.status != "in_progress":
        raise HTTPException(status_code=400, detail="Attempt is no longer in progress.")
    if _is_expired(attempt):
        _grade_attempt(db, attempt)
        db.commit()
        raise HTTPException(status_code=400, detail="Attempt time has expired and was submitted.")
    resp = (
        db.query(QuizResponse)
        .filter(QuizResponse.attempt_id == attempt_id, QuizResponse.question_id == question_id)
        .first()
    )
    if not resp:
        raise HTTPException(status_code=404, detail="Question not found in attempt")
    resp.selected_option_key = payload.selected_option_key
    resp.marked_for_review = payload.marked_for_review
    resp.response_seconds = payload.response_seconds
    resp.answered_at = datetime.now(timezone.utc)
    db.commit()
    return {"ok": True}


def _grade_attempt(db: Session, attempt: QuizAttempt):
    if attempt.status == "submitted":
        return
    # ensure responses/questions loaded
    responses = (
        db.query(QuizResponse)
        .options(selectinload(QuizResponse.question).selectinload(Question.options))
        .filter(QuizResponse.attempt_id == attempt.id)
        .all()
    )
    correct = 0
    domain: dict[str, dict] = {}
    for r in responses:
        q = r.question
        is_correct = (r.selected_option_key or "") == q.correct_answer_key
        r.is_correct = is_correct
        if is_correct:
            correct += 1
        d = domain.setdefault(q.topic, {"topic": q.topic, "correct": 0, "total": 0})
        d["total"] += 1
        if is_correct:
            d["correct"] += 1
    total = len(responses)
    attempt.correct_count = correct
    attempt.question_count = total
    attempt.score_percent = round((correct / total * 100), 1) if total else 0.0
    attempt.status = "submitted"
    attempt.submitted_at = datetime.now(timezone.utc)
    # add percent
    summary = {}
    for k, v in domain.items():
        summary[k] = {**v, "percent": round((v["correct"] / v["total"] * 100), 1) if v["total"] else 0.0}
    attempt.domain_summary = summary


@router.post("/attempts/{attempt_id}/submit", response_model=QuizResultOut)
def submit_attempt(attempt_id: str, db: Session = Depends(get_db), current_user: User = Depends(get_current_user)):
    attempt = (
        db.query(QuizAttempt)
        .options(selectinload(QuizAttempt.responses).selectinload(QuizResponse.question).selectinload(Question.options))
        .filter(QuizAttempt.id == attempt_id, QuizAttempt.user_id == current_user.id)
        .first()
    )
    if not attempt:
        raise HTTPException(status_code=404, detail="Attempt not found")
    _grade_attempt(db, attempt)
    db.commit()
    db.refresh(attempt)
    return build_result(db, attempt, current_user)


def build_result(db: Session, attempt: QuizAttempt, current_user: User) -> QuizResultOut:
    responses = (
        db.query(QuizResponse)
        .options(selectinload(QuizResponse.question).selectinload(Question.options))
        .filter(QuizResponse.attempt_id == attempt.id)
        .order_by(QuizResponse.sort_order)
        .all()
    )
    results = []
    weak_topics: dict[str, int] = {}
    for r in responses:
        q = r.question
        is_correct = bool(r.is_correct)
        if not is_correct:
            weak_topics[q.topic] = weak_topics.get(q.topic, 0) + 1
        results.append(
            QuizResultItem(
                question_id=q.id,
                stem=q.stem,
                options=[QuestionOptionOut(option_key=o.option_key, option_text=o.option_text) for o in sorted(q.options, key=lambda x: x.sort_order)],
                selected_option_key=r.selected_option_key,
                correct_answer_key=q.correct_answer_key,
                is_correct=is_correct,
                explanation=q.explanation or "Review this topic in the related lesson.",
                topic=q.topic,
                difficulty=q.difficulty,
            )
        )

    # Recommendations: suggest lessons in modules that match weak topics (simple heuristic)
    recommendations = []
    if weak_topics:
        # map topic -> module title match by finding questions/topics; simplest: suggest lessons from modules where topic appears
        topic_names = sorted(weak_topics.keys(), key=lambda t: weak_topics[t], reverse=True)[:3]
        for topic in topic_names:
            # find a published lesson in same module as a question with this topic
            q = db.query(Question).filter(Question.topic == topic, Question.status == "published").first()
            if q:
                lesson = (
                    db.query(Lesson)
                    .join(Module, Lesson.module_id == Module.id)
                    .filter(Module.id == q.module_id, Lesson.status == "published")
                    .order_by(Lesson.sort_order)
                    .first()
                )
                if lesson:
                    recommendations.append({
                        "type": "lesson",
                        "title": f"Review: {lesson.title}",
                        "reason": f"You missed {weak_topics[topic]} question(s) in {topic}.",
                        "lesson_id": lesson.id,
                        "topic": topic,
                    })
        # dedupe by lesson_id
        seen = set()
        deduped = []
        for r in recommendations:
            if r["lesson_id"] in seen:
                continue
            seen.add(r["lesson_id"])
            deduped.append(r)
        recommendations = deduped

    return QuizResultOut(
        attempt=_attempt_out(attempt),
        domain_summary=attempt.domain_summary or {},
        results=results,
        recommendations=recommendations,
    )


@router.get("/attempts/{attempt_id}/results", response_model=QuizResultOut)
def get_results(attempt_id: str, db: Session = Depends(get_db), current_user: User = Depends(get_current_user)):
    attempt = (
        db.query(QuizAttempt)
        .options(selectinload(QuizAttempt.responses).selectinload(QuizResponse.question).selectinload(Question.options))
        .filter(QuizAttempt.id == attempt_id, QuizAttempt.user_id == current_user.id)
        .first()
    )
    if not attempt:
        raise HTTPException(status_code=404, detail="Attempt not found")
    if attempt.status != "submitted":
        # if expired, grade; otherwise force submit not allowed silently
        if _is_expired(attempt):
            _grade_attempt(db, attempt)
            db.commit()
            db.refresh(attempt)
        else:
            raise HTTPException(status_code=400, detail="Attempt has not been submitted yet.")
    return build_result(db, attempt, current_user)


@router.get("/history", response_model=list[QuizAttemptOut])
def history(db: Session = Depends(get_db), current_user: User = Depends(get_current_user)):
    attempts = (
        db.query(QuizAttempt)
        .filter(QuizAttempt.user_id == current_user.id)
        .order_by(QuizAttempt.started_at.desc())
        .limit(50)
        .all()
    )
    return [_attempt_out(a) for a in attempts]
