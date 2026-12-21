# MedOffice Academy

Free, web-first Medical Office Assistant (MOA) learning platform (MVP).

MedOffice Academy helps beginners and certification candidates learn medical office fundamentals, practice administrative workflows, take quizzes with explanations, review flashcards, and track progress.

> **Educational use only.** Not medical, legal, billing compliance, or official certification advice. Practice scenarios use fictional data only.

## What's included (MVP foundation)

- **Frontend:** React + TypeScript (Vite), responsive UI
- **Backend:** FastAPI + SQLAlchemy + Pydantic
- **Database:** SQLite for local dev by default (Postgres-ready via `DATABASE_URL`)
- **Auth:** Email/password registration and login (JWT bearer token)
- **Learning:** Course catalog, module/lesson reader, lesson completion tracking
- **Assessment:** Practice quizzes, timed mock-exam mode, server-side scoring, explanations, attempt history
- **Flashcards:** Decks, due-card review, SM-2-style scheduling
- **Progress:** Dashboard stats, topic performance, recommendations
- **Simulations:** Interactive front-office scenario with scoring/feedback
- **Seed content:** Sample original MOA foundations course, questions, flashcards, and a simulation

## Project structure

```text
frontend/    React web app
backend/     FastAPI API
content/     Curriculum/source-note placeholders
docs/        Architecture and process docs (starter)
plan.md      Product requirements and implementation plan
```

## Quick start (local, Windows / PowerShell)

### 1) Backend

```powershell
cd backend
python -m venv .venv
.\.venv\Scripts\python -m pip install -r requirements.txt
# or: .\.venv\Scripts\python -m pip install fastapi "uvicorn[standard]" sqlalchemy alembic pydantic pydantic-settings python-multipart "passlib[bcrypt]" "python-jose[cryptography]" email-validator
.\.venv\Scripts\python -m uvicorn app.main:app --reload --port 8000
```

The API will be available at `http://127.0.0.1:8000` (docs at `/docs`). On first start it creates the local SQLite DB and seeds demo content.

### 2) Frontend

```powershell
cd frontend
npm install
npm run dev
```

The web app will be available at `http://localhost:5173`. The Vite dev server proxies `/api` to `http://127.0.0.1:8000`.

## Environment

Copy `.env.example` values into a backend `.env` file (or set environment variables). Key settings:

- `DATABASE_URL` — defaults to `sqlite:///./medoffice.db`
- `SECRET_KEY` — change for any non-local deployment
- `FRONTEND_ORIGIN` — CORS origin for the frontend

## State/local customization

The profile includes **State** and **County/Locality** (default example: NC / Wake County). Local guidance/resources are configured in:

- `backend/app/content/jurisdictions.json`

To adapt for another state/county, add a new state/locality entry in that JSON file (a template is included). This is for educational guidance/resources only and does **not** constitute legal or regulatory compliance certification.

## Notes / next steps

This is a working MVP foundation, not a production-complete release. See `plan.md` for the full roadmap. Recommended next steps:

- Replace seed demo content with reviewed, source-backed curriculum content
- Verify NHA CMAA alignment against the current official blueprint before making exam claims
- Add Alembic migrations (schema is currently created on startup for local dev)
- Add admin/content-review workflow, role management, and audit logging
- Add account export/delete flows, email verification, and password reset
- Add automated tests (pytest + Playwright) and CI
- Harden security (rate limiting, CSRF strategy for cookie auth if used, secrets management, backups)
- Add AI tutor only after reviewed-content RAG safeguards are in place

## License

MIT (see `LICENSE`). Educational content should be original/properly licensed and reviewed before publication.

## License / content

Code in this repository is provided as project scaffolding. Educational content must be original or properly licensed and reviewed before publication.
