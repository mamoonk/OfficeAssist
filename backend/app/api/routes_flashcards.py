from datetime import datetime, timedelta, timezone

from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy import func
from sqlalchemy.orm import Session, selectinload

from app.api.deps import get_current_user, get_db
from app.models.models import Flashcard, FlashcardDeck, FlashcardReview, User
from app.schemas.schemas import FlashcardDeckOut, FlashcardOut, FlashcardReviewIn, FlashcardReviewOut

router = APIRouter(prefix="/flashcards", tags=["flashcards"])


def _now():
    return datetime.now(timezone.utc)


def _as_utc(dt):
    if dt is None:
        return None
    if dt.tzinfo is None:
        return dt.replace(tzinfo=timezone.utc)
    return dt.astimezone(timezone.utc)


def _latest_review_subquery(db: Session, user_id: str):
    # For simplicity, fetch latest review per card in code for small scale.
    return None


@router.get("/decks", response_model=list[FlashcardDeckOut])
def list_decks(db: Session = Depends(get_db), current_user: User = Depends(get_current_user)):
    decks = db.query(FlashcardDeck).options(selectinload(FlashcardDeck.cards)).filter(FlashcardDeck.status == "published").order_by(FlashcardDeck.title).all()
    # compute due counts
    now = _now()
    # get latest review per card for user
    reviews = db.query(FlashcardReview).filter(FlashcardReview.user_id == current_user.id).order_by(FlashcardReview.reviewed_at.desc()).all()
    latest: dict[str, FlashcardReview] = {}
    for r in reviews:
        if r.flashcard_id not in latest:
            latest[r.flashcard_id] = r
    out = []
    for deck in decks:
        cards = [c for c in deck.cards if c.status == "published"]
        due = 0
        for c in cards:
            lr = latest.get(c.id)
            next_due = _as_utc(lr.next_due_at) if lr else None
            if lr is None or (next_due is not None and next_due <= now):
                due += 1
        out.append(FlashcardDeckOut(id=deck.id, title=deck.title, description=deck.description, module_id=deck.module_id, card_count=len(cards), due_count=due))
    return out


@router.get("/due", response_model=list[FlashcardOut])
def due_cards(deck_id: str | None = None, limit: int = 20, db: Session = Depends(get_db), current_user: User = Depends(get_current_user)):
    q = db.query(Flashcard).join(FlashcardDeck).filter(Flashcard.status == "published", FlashcardDeck.status == "published")
    if deck_id:
        q = q.filter(Flashcard.deck_id == deck_id)
    cards = q.all()
    reviews = db.query(FlashcardReview).filter(FlashcardReview.user_id == current_user.id).order_by(FlashcardReview.reviewed_at.desc()).all()
    latest: dict[str, FlashcardReview] = {}
    for r in reviews:
        if r.flashcard_id not in latest:
            latest[r.flashcard_id] = r
    now = _now()
    due = []
    for c in cards:
        lr = latest.get(c.id)
        next_due = _as_utc(lr.next_due_at) if lr else None
        if lr is None or (next_due is not None and next_due <= now):
            # sort key: never reviewed first, then oldest due
            due.append((0 if lr is None else 1, next_due or now, c))
    due.sort(key=lambda x: (x[0], x[1]))
    return [FlashcardOut(id=c.id, deck_id=c.deck_id, front_text=c.front_text, back_text=c.back_text) for _, __, c in due[: max(1, min(limit, 100))]]


@router.post("/{flashcard_id}/review", response_model=FlashcardReviewOut)
def review_card(flashcard_id: str, payload: FlashcardReviewIn, db: Session = Depends(get_db), current_user: User = Depends(get_current_user)):
    card = db.get(Flashcard, flashcard_id)
    if not card or card.status != "published":
        raise HTTPException(status_code=404, detail="Flashcard not found")
    # latest review
    latest = (
        db.query(FlashcardReview)
        .filter(FlashcardReview.user_id == current_user.id, FlashcardReview.flashcard_id == flashcard_id)
        .order_by(FlashcardReview.reviewed_at.desc())
        .first()
    )
    ease = latest.ease_factor if latest else 2.5
    interval = latest.interval_days if latest else 0.0
    reps = latest.repetition_count if latest else 0

    rating = payload.rating
    # Simple SM-2 inspired mapping: 0=again,1=hard,2=good,3=easy
    if rating == 0:
        reps = 0
        interval = 0.02  # ~30 minutes conceptually, but we store days; use small fraction
        ease = max(1.3, ease - 0.2)
        next_due = _now() + timedelta(minutes=10)
    elif rating == 1:
        reps = max(1, reps)
        interval = max(0.04, interval * 1.2) if interval > 0 else 0.04
        ease = max(1.3, ease - 0.15)
        next_due = _now() + timedelta(days=interval)
    elif rating == 2:
        reps = reps + 1
        if reps == 1:
            interval = 1.0
        elif reps == 2:
            interval = 3.0
        else:
            interval = max(1.0, interval * ease)
        next_due = _now() + timedelta(days=interval)
    else:  # easy
        reps = reps + 1
        if reps == 1:
            interval = 2.0
        else:
            interval = max(1.0, interval * ease * 1.3)
        ease = ease + 0.05
        next_due = _now() + timedelta(days=interval)

    review = FlashcardReview(
        user_id=current_user.id,
        flashcard_id=flashcard_id,
        rating=rating,
        reviewed_at=_now(),
        next_due_at=next_due,
        interval_days=round(interval, 4),
        ease_factor=round(ease, 4),
        repetition_count=reps,
        algorithm_version="sm2-v1",
    )
    db.add(review)
    db.commit()
    return FlashcardReviewOut(
        flashcard_id=flashcard_id,
        next_due_at=review.next_due_at,
        interval_days=review.interval_days,
        ease_factor=review.ease_factor,
        repetition_count=review.repetition_count,
    )


@router.get("/stats")
def stats(db: Session = Depends(get_db), current_user: User = Depends(get_current_user)):
    total = db.query(Flashcard).join(FlashcardDeck).filter(Flashcard.status == "published", FlashcardDeck.status == "published").count()
    reviews = db.query(FlashcardReview).filter(FlashcardReview.user_id == current_user.id).order_by(FlashcardReview.reviewed_at.desc()).all()
    latest: dict[str, FlashcardReview] = {}
    for r in reviews:
        if r.flashcard_id not in latest:
            latest[r.flashcard_id] = r
    now = _now()
    due = sum(1 for card_id, r in latest.items() if (_as_utc(r.next_due_at) or now) <= now)
    # cards never reviewed are also due
    reviewed_ids = set(latest.keys())
    # count never-reviewed published cards
    published_cards = db.query(Flashcard).join(FlashcardDeck).filter(Flashcard.status == "published", FlashcardDeck.status == "published").all()
    never_reviewed = sum(1 for c in published_cards if c.id not in reviewed_ids)
    return {"total_cards": total, "reviewed_cards": len(reviewed_ids), "due_now": due + never_reviewed, "total_reviews": len(reviews)}
