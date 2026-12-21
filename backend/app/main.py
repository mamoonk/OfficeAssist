from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.api.routes_auth import router as auth_router
from app.api.routes_courses import router as courses_router
from app.api.routes_quizzes import router as quizzes_router
from app.api.routes_flashcards import router as flashcards_router
from app.api.routes_dashboard import router as dashboard_router
from app.api.routes_simulations import router as simulations_router
from app.api.routes_settings import router as settings_router
from app.core.config import settings
from app.core.db import Base, SessionLocal, engine
from app.content.seed import seed_if_empty

app = FastAPI(title=settings.app_name)

app.add_middleware(
    CORSMiddleware,
    allow_origins=[settings.frontend_origin, "http://localhost:5173", "http://127.0.0.1:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


def _ensure_sqlite_columns():
    """Lightweight dev migration for SQLite when new columns are added."""
    if not settings.database_url.startswith("sqlite"):
        return
    with engine.begin() as conn:
        # learner_profiles: add state/locality if missing
        rows = conn.exec_driver_sql("PRAGMA table_info(learner_profiles)").fetchall()
        cols = {r[1] for r in rows} if rows else set()
        if "state" not in cols:
            conn.exec_driver_sql("ALTER TABLE learner_profiles ADD COLUMN state VARCHAR(2)")
        if "locality" not in cols:
            conn.exec_driver_sql("ALTER TABLE learner_profiles ADD COLUMN locality VARCHAR(120)")


@app.on_event("startup")
def on_startup():
    Base.metadata.create_all(bind=engine)
    _ensure_sqlite_columns()
    db = SessionLocal()
    try:
        seed_if_empty(db)
    finally:
        db.close()


@app.get("/api/v1/health")
def health():
    return {"status": "ok"}


api_prefix = "/api/v1"
app.include_router(auth_router, prefix=api_prefix)
app.include_router(courses_router, prefix=api_prefix)
app.include_router(quizzes_router, prefix=api_prefix)
app.include_router(flashcards_router, prefix=api_prefix)
app.include_router(dashboard_router, prefix=api_prefix)
app.include_router(simulations_router, prefix=api_prefix)
app.include_router(settings_router, prefix=api_prefix)
