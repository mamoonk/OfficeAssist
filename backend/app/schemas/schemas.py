from __future__ import annotations

from datetime import datetime, date
from typing import Any, Optional, Literal
from pydantic import BaseModel, EmailStr, Field


class TokenOut(BaseModel):
    access_token: str
    token_type: str = "bearer"


class UserCreate(BaseModel):
    email: EmailStr
    password: str = Field(min_length=8, max_length=128)
    display_name: str = Field(min_length=1, max_length=120)


class UserLogin(BaseModel):
    email: EmailStr
    password: str


class ProfileOut(BaseModel):
    goal: str
    experience_level: str
    certification_pathway: str | None = None
    target_date: date | None = None
    daily_goal_minutes: int | None = None
    timezone: str | None = None
    state: str | None = None
    locality: str | None = None


class ProfileUpdate(BaseModel):
    goal: Optional[str] = None
    experience_level: Optional[str] = None
    certification_pathway: Optional[str] = None
    target_date: Optional[date] = None
    daily_goal_minutes: Optional[int] = Field(default=None, ge=5, le=600)
    timezone: Optional[str] = None
    state: Optional[str] = Field(default=None, max_length=2)
    locality: Optional[str] = Field(default=None, max_length=120)
    display_name: Optional[str] = Field(default=None, min_length=1, max_length=120)


class UserOut(BaseModel):
    id: str
    email: EmailStr
    display_name: str
    role: str
    profile: ProfileOut | None = None

    class Config:
        from_attributes = True


class AuthResponse(BaseModel):
    access_token: str
    token_type: str = "bearer"
    user: UserOut


class LessonSummary(BaseModel):
    id: str
    slug: str
    title: str
    summary: str
    estimated_minutes: int
    sort_order: int
    status: str
    completed: bool = False


class ModuleOut(BaseModel):
    id: str
    title: str
    summary: str
    sort_order: int
    lessons: list[LessonSummary] = []


class CourseSummary(BaseModel):
    id: str
    slug: str
    title: str
    summary: str
    level: str
    estimated_minutes: int
    status: str
    module_count: int = 0
    lesson_count: int = 0
    progress_percent: float = 0.0


class CourseDetail(CourseSummary):
    modules: list[ModuleOut] = []


class LessonOut(BaseModel):
    id: str
    module_id: str
    course_id: str
    course_title: str
    module_title: str
    slug: str
    title: str
    summary: str
    body_json: list[Any]
    learning_objectives: list[str]
    estimated_minutes: int
    sort_order: int
    status: str
    completed: bool = False
    next_lesson_id: str | None = None
    prev_lesson_id: str | None = None


class LessonProgressUpdate(BaseModel):
    status: Literal["not_started", "in_progress", "completed"]
    completion_percent: float | None = Field(default=None, ge=0, le=100)


class QuestionOptionOut(BaseModel):
    option_key: str
    option_text: str


class QuestionOut(BaseModel):
    id: str
    module_id: str
    topic: str
    difficulty: str
    stem: str
    options: list[QuestionOptionOut]
    # correct_answer_key/explanation intentionally omitted for active exam payloads; included in practice results


class QuestionPracticeOut(QuestionOut):
    correct_answer_key: str | None = None
    explanation: str | None = None


class QuizStartRequest(BaseModel):
    mode: Literal["practice", "mock_exam", "diagnostic", "lesson_check"] = "practice"
    module_id: str | None = None
    topic: str | None = None
    question_count: int = Field(default=10, ge=1, le=50)
    time_limit_seconds: int | None = Field(default=None, ge=60, le=7200)


class QuizAnswerIn(BaseModel):
    selected_option_key: str | None = None
    marked_for_review: bool = False
    response_seconds: int | None = None


class QuizAttemptOut(BaseModel):
    id: str
    mode: str
    status: str
    started_at: datetime
    submitted_at: datetime | None = None
    time_limit_seconds: int | None = None
    score_percent: float | None = None
    correct_count: int | None = None
    question_count: int
    config_json: dict | None = None


class QuizQuestionItem(BaseModel):
    response_id: str
    question: QuestionOut
    selected_option_key: str | None = None
    marked_for_review: bool = False


class QuizAttemptDetail(BaseModel):
    attempt: QuizAttemptOut
    questions: list[QuizQuestionItem]


class QuizResultItem(BaseModel):
    question_id: str
    stem: str
    options: list[QuestionOptionOut]
    selected_option_key: str | None
    correct_answer_key: str
    is_correct: bool
    explanation: str
    topic: str
    difficulty: str


class QuizResultOut(BaseModel):
    attempt: QuizAttemptOut
    domain_summary: dict[str, Any]
    results: list[QuizResultItem]
    recommendations: list[dict[str, Any]] = []


class DashboardOut(BaseModel):
    user: UserOut
    stats: dict[str, Any]
    continue_learning: dict[str, Any] | None = None
    recent_attempts: list[QuizAttemptOut] = []
    domain_performance: list[dict[str, Any]] = []
    due_flashcards_count: int = 0
    recommendations: list[dict[str, Any]] = []


class FlashcardDeckOut(BaseModel):
    id: str
    title: str
    description: str
    module_id: str | None = None
    card_count: int = 0
    due_count: int = 0


class FlashcardOut(BaseModel):
    id: str
    deck_id: str
    front_text: str
    back_text: str


class FlashcardReviewIn(BaseModel):
    rating: Literal[0, 1, 2, 3]  # again, hard, good, easy


class FlashcardReviewOut(BaseModel):
    flashcard_id: str
    next_due_at: datetime
    interval_days: float
    ease_factor: float
    repetition_count: int


class SimulationOut(BaseModel):
    id: str
    title: str
    category: str
    description: str
    scenario_json: dict
    rubric_json: dict


class SimulationSubmitIn(BaseModel):
    responses: dict[str, Any]
