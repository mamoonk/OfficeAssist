# MedOffice Academy — Product Requirements & Implementation Plan

**Document status:** Draft for implementation  
**Product type:** Free, web-first Medical Office Assistant (MOA) learning platform  
**Primary audiences:** Beginners and certification candidates  
**Initial exam pathway:** NHA Certified Medical Administrative Assistant (CMAA), after verification against the current official exam blueprint  
**Future platform:** Responsive web application first; mobile applications after the web MVP is validated  
**Business model:** Completely free; no subscriptions, paid tiers, advertising, or paywalled study features in the planned product

---

## 1. Executive Summary

MedOffice Academy will help learners develop medical-office administrative knowledge, practice realistic office workflows, prepare for relevant certification exams, and build confidence for entry-level employment.

The product takes inspiration from the overall feature organization of PA Pathway: a dashboard, structured study materials, question banks, quizzes, flashcards, progress tracking, an AI tutor, profile settings, and practical career resources. It will have its own branding, user experience, data model, and original MOA content. It must not copy PA Pathway branding or proprietary content.

The first release is a responsive web app. It should work well on desktop, tablet, and mobile browsers. A dedicated mobile app can follow after validating the core learning experience.

### Product principles

1. **Free access:** All planned learning content and core study tools are free.
2. **Learning-first:** Make it easy to know what to study next.
3. **Original and reviewed content:** Questions and lessons are written for MOA learners and reviewed before publication.
4. **Practical relevance:** Include realistic administrative scenarios using fictional patient information.
5. **Evidence-aware:** Keep references and review dates for regulatory, billing, coding, and exam-plan content.
6. **Safe AI:** The tutor supports education, not diagnosis, treatment, or official certification decisions.
7. **Accessible design:** Aim for WCAG 2.2 AA accessibility.
8. **Privacy by design:** Do not collect real patient information for exercises.

## 2. Goals and Non-Goals

### Goals

- Offer a clear learning path for beginners.
- Support certification candidates with topic quizzes and timed practice exams.
- Provide detailed answer explanations and a way to revisit missed questions.
- Track course completion, quiz history, and flashcard reviews.
- Recommend the next lesson or review activity based on learning evidence.
- Teach common administrative workflows through simulations.
- Offer career-readiness resources.
- Provide an AI tutor grounded in reviewed learning material.
- Make the product usable without payment or subscription.

### Non-goals for the initial MVP

- Granting a degree, license, accreditation, or certification.
- Claiming to be an official exam provider or reproducing protected exam questions.
- Replacing formal clinical training or supervising real clinical practice.
- Providing patient-specific medical advice.
- Storing real patient records or protected health information (PHI).
- Building a full employer hiring marketplace.
- Launching native iOS and Android apps before the web product is validated.
- Building an elaborate adaptive-learning engine before basic progress tracking works.

## 3. Target Users and User Stories

### Persona A — Beginner

A learner with little or no healthcare-office experience needs plain-language explanations and a structured path.

**User stories**
- As a beginner, I can start with a recommended first lesson.
- I can define unfamiliar medical terminology.
- I can take a short quiz after each lesson.
- I can see what I have completed and what to do next.
- I can practice office scenarios without risking real patient information.

### Persona B — Certification candidate

A learner preparing for an administrative healthcare certification needs targeted review and exam-style practice.

**User stories**
- I can select the relevant certification pathway.
- I can take a diagnostic assessment.
- I can practice by exam domain.
- I can take a timed mock exam with clear rules.
- I can review missed questions and explanations.
- I can track performance over time without being promised a passing result.

### Persona C — Career changer

A learner seeking an entry-level role needs workplace confidence and career preparation.

**User stories**
- I can practice telephone, scheduling, registration, and billing scenarios.
- I can review a skills checklist.
- I can prepare résumé content and interview answers.
- I can find relevant training and career resources.

## 4. Product Scope and Release Strategy

### MVP — Web

Must include:
- Responsive landing and onboarding.
- Optional account creation; a guest exploration mode may be provided.
- Learner profile and goal selection.
- Dashboard and course catalog.
- Lesson reader and lesson completion.
- Original question bank and quiz engine.
- Answer explanations and quiz history.
- Flashcards with review scheduling.
- Progress analytics and weak-topic recommendations.
- Basic practical simulations.
- Reviewed content administration tools.
- Privacy, accessibility, and security foundations.

### Post-MVP — Web

- AI tutor with retrieval-augmented generation (RAG).
- Expanded scenario simulations.
- Résumé and interview practice tools.
- Notifications and study reminders, opt-in only.
- Downloadable study summaries where licensing permits.
- Additional verified certification pathways.
- Optional offline reading/PWA support.

### Later mobile phase

- Reuse the same backend and learning content.
- Implement native or cross-platform iOS/Android clients after web analytics and usability testing.
- Support cross-device progress synchronization.
- Do not duplicate curriculum logic independently in each client.

## 5. Curriculum Plan

This is a proposed original curriculum. Qualified educators and relevant healthcare professionals must review content before publication. The initial certification mapping must be checked against the current official exam blueprint before the app makes claims about alignment.

### Module 1 — Healthcare Foundations
- Healthcare settings and care teams.
- Medical office roles and responsibilities.
- Introduction to body systems for administrative learners.
- Medical terminology: roots, prefixes, suffixes.
- Common abbreviations and safe terminology use.
- Professional boundaries and role limitations.

### Module 2 — Communication and Professionalism
- Telephone etiquette and message taking.
- Patient-centered communication.
- Written communication and correspondence.
- Customer service and complaint handling.
- De-escalation and teamwork.
- Cultural sensitivity and respectful communication.

### Module 3 — Law, Ethics, Privacy, and Compliance
- HIPAA privacy and security fundamentals.
- Confidentiality and minimum-necessary concepts where applicable.
- Authorization and disclosure scenarios.
- Patient rights and office policies.
- Consent concepts and documentation boundaries.
- Ethical conduct, incident reporting, and escalation.
- Distinguishing general educational information from legal advice.

### Module 4 — Scheduling and Coordination
- Appointment types and scheduling systems.
- New and returning patient workflows.
- Cancellations, rescheduling, reminders, and no-shows.
- Referral and follow-up coordination.
- Calendar management and prioritization.
- Handling urgent requests according to office protocol without independently triaging beyond role.

### Module 5 — Patient Encounters and Records
- Registration and demographic information.
- Intake paperwork and forms.
- Electronic health record (EHR) and electronic medical record (EMR) fundamentals.
- Document scanning, routing, and record maintenance.
- Identity verification and data quality.
- Administrative handoffs and record requests.
- Use fictional data in all practice exercises.

### Module 6 — Insurance, Billing, and Revenue Cycle
- Common insurance terms.
- Eligibility and benefits verification.
- Copayments, deductibles, coinsurance, and out-of-pocket maximums.
- Claims, remittance advice, and explanations of benefits.
- Denials and follow-up workflows.
- Patient statements and payment collection.
- Basic coding awareness, with current references and clear scope limits.
- Avoid presenting outdated reimbursement rules as current.

### Module 7 — Medical Office Operations
- Office equipment and supplies.
- Correspondence and document workflows.
- Records retention and secure disposal concepts.
- Inventory and ordering.
- Payment handling and administrative controls.
- Prioritization and daily workflow.
- Workplace safety and escalation procedures.

### Module 8 — Certification Review and Workplace Readiness
- Domain-by-domain review.
- Mixed-topic practice.
- Timed mock exams.
- Common workplace scenarios.
- Résumé and interview preparation.
- Skills checklist and next-step plan.

### Content record requirements

Every published lesson and question should include:
- Stable content ID and version.
- Title, module, topic, and learning objective.
- Author or content owner.
- Reviewer and review date, when applicable.
- Source references and licensing notes.
- Publication status: draft, review, published, retired.
- Last-updated timestamp.
- For regulated or time-sensitive material, a next-review date.

## 6. Screen-by-Screen Specifications

### 6.1 Public landing page

**Purpose:** Explain the product and let visitors start learning.

**Components**
- Product name and concise value proposition.
- Primary CTA: “Start learning free.”
- Secondary CTA: “Explore courses.”
- Feature highlights: lessons, quizzes, flashcards, progress, simulations.
- Curriculum overview.
- Clear educational disclaimer.
- Privacy, accessibility, about, and contact links.

**Acceptance criteria**
- Responsive at mobile, tablet, and desktop breakpoints.
- No misleading certification, employment, or pass-rate promises.
- Main CTA works with keyboard and screen reader.

### 6.2 Onboarding and goal selection

**Purpose:** Recommend a useful learning path without excessive setup.

**Fields**
- Learning goal: fundamentals, certification preparation, career readiness.
- Experience level: beginner, some coursework, working experience.
- Certification pathway: optional.
- Target date: optional.
- Daily study target: optional.
- Notification preference: opt-in.

**Behavior**
- Permit skipping optional fields.
- Save preferences to profile if signed in.
- Create a default learning plan.
- Offer a short diagnostic quiz, which can be skipped.

### 6.3 Registration and login

**Features**
- Email and password registration.
- Login and logout.
- Password reset using a secure, expiring token.
- Email verification if required by the selected auth design.
- Session expiry and revocation.
- Rate limiting and abuse protection.
- Account deletion and export workflow.

**Acceptance criteria**
- Passwords are never stored in plaintext.
- Authentication errors do not disclose whether an email exists unnecessarily.
- Protected API endpoints validate user permissions.

### 6.4 Home dashboard

**Components**
- Welcome and current learning goal.
- “Continue learning” card.
- Daily plan.
- Course progress.
- Recent quiz accuracy and attempt count.
- Flashcards due.
- Study streak (optional and clearly defined).
- Domain performance.
- Recommended next action.
- Shortcuts to Learn, Practice, Flashcards, Simulations, and AI Tutor when enabled.

**Behavior**
- Data is derived from persisted activity.
- Empty state offers a clear first step.
- Demo data is explicitly labeled.
- Readiness indicator describes learning performance, not guaranteed exam success.

### 6.5 Course catalog

**Features**
- Course cards with title, summary, level, estimated duration, and progress.
- Search and filter by subject or learning goal.
- Display course prerequisites, if any.
- Display published/updated status internally; learner-facing last-reviewed date for time-sensitive material.
- Save/bookmark a course.

### 6.6 Module overview

**Components**
- Module summary.
- Learning objectives.
- Ordered lesson list.
- Completion states.
- Quiz entry point.
- Estimated time.
- Related flashcard deck.

**Behavior**
- Learners may revisit completed lessons.
- Progress should not be lost when navigating away.
- Completion rules are explicit and consistent.

### 6.7 Lesson reader

**Content blocks**
- Headings and formatted text.
- Key-term callouts.
- Tables and illustrations.
- Examples and fictional scenarios.
- Source links and references.
- Knowledge checks.
- “Ask the tutor about this” action when AI is enabled.
- Bookmark and personal notes.

**Acceptance criteria**
- Keyboard navigable.
- Images have appropriate alternative text.
- Video, if added, has captions/transcript.
- The app distinguishes educational guidance from legal, clinical, or official exam advice.

### 6.8 Question bank

**Filters**
- Module/domain.
- Topic.
- Difficulty.
- Unanswered.
- Incorrect previously.
- Bookmarked.

**Question view**
- Question stem.
- Answer options.
- Submit/check action.
- Feedback and explanation in practice mode.
- Reference/learning objective where relevant.
- Bookmark and report-question actions.

**Data model**
- Keep correct answer and rationales server-side when exam mode requires deferred feedback.
- Randomize options only when option semantics permit it.
- Do not expose answer keys through client payloads before submission in exam mode.

### 6.9 Quiz setup and quiz player

**Setup**
- Quiz mode.
- Domains and topic filters.
- Question count.
- Time limit if applicable.
- Shuffle options.
- Instructions and whether feedback is immediate or deferred.

**Player**
- Question navigation.
- Answer selection.
- Mark for review.
- Timer for timed assessments.
- Progress indicator.
- Confirm before final submission.
- Handle network interruptions and expired sessions.

**Result screen**
- Score and number answered.
- Domain/topic breakdown.
- Missed-question review.
- Explanations.
- Suggested lessons and flashcards.
- Attempt history.

**Exam validity rule**
- Mock-exam length, timing, and domain weights must be configurable and checked against current official candidate documentation. Clearly label all practice exams unofficial.

### 6.10 Flashcard library and review session

**Library**
- Deck list by module.
- Due-card count.
- New, learning, and review counts.
- Search and bookmark filters.

**Review**
- Front/back interaction.
- Reveal answer.
- Self-rating options.
- Schedule next review using SM-2 or a tested comparable algorithm.
- Show progress and session completion.

**Acceptance criteria**
- Reviews are persisted.
- Algorithm inputs and next-due date are testable.
- Learners can reset a card or flag poor content.

### 6.11 Progress and analytics

**Metrics**
- Lesson completion.
- Quiz accuracy and attempt history.
- Performance by domain.
- Flashcards due and reviewed.
- Time spent only when measured reliably and disclosed.
- Recommended weak-topic reviews.

**Rules**
- Explain how each metric is calculated.
- Do not treat repeated exposure to the same questions as equivalent to mastery.
- Do not label a learner “certification-ready” based only on one score.
- Any readiness estimate must be described as an internal study indicator.

### 6.12 Practical simulations

Initial simulations:
1. Appointment scheduling and rescheduling.
2. Patient registration with fictional data.
3. Telephone message routing.
4. Privacy and authorization decision scenarios.
5. Insurance eligibility and basic billing workflow.
6. Office task prioritization.
7. Handling a complaint professionally.

**Requirements**
- Use fictional names, dates, and records.
- Provide feedback tied to a rubric.
- Explain why a decision is appropriate.
- Avoid clinical diagnosis/treatment tasks.
- Allow restart and practice without penalty.

### 6.13 AI Tutor (post-MVP unless safely ready earlier)

**Capabilities**
- Explain approved course topics.
- Simplify explanations for beginners.
- Explain missed questions.
- Link to related lessons and sources.
- Generate supplemental practice as clearly labeled AI-generated material.

**Safeguards**
- Use RAG over approved, versioned content.
- Cite or link the relevant course source where possible.
- Say when the knowledge base does not support an answer.
- Do not provide diagnosis or patient-specific treatment advice.
- Do not process PHI.
- Keep API keys on the server.
- Add rate limits, cost controls, prompt-injection defenses, and abuse monitoring.
- Do not silently publish generated questions or lessons without human review.

### 6.14 Career Center

**Features**
- Entry-level role overview.
- Workplace skill checklist.
- Résumé builder with editable templates.
- Interview question library and practice prompts.
- Job-search checklist.
- Training and funding resource directory.
- External resource links with verification dates.

**Limitations**
- Do not guarantee employment.
- Do not represent the app as an accredited school or credentialing authority.
- Keep career resources separate from certification exam claims.

### 6.15 Profile and settings

**Features**
- Personal learning goals.
- Experience level and exam pathway.
- Study reminder preferences.
- Accessibility settings where supported.
- Export progress.
- Delete account.
- Privacy policy, terms, educational disclaimer.
- Support and content issue reporting.

### 6.16 Content administration

**Roles**
- Admin.
- Content author.
- Reviewer.
- Support role with least-privilege access.

**Features**
- Create/edit lessons, questions, flashcards, and simulations.
- Preview learner experience.
- Review/approve/publish workflow.
- Version history and rollback.
- Reference and licensing fields.
- Content review dates and retirement.
- Reported-content queue.
- Bulk import/export with validation.
- Audit log for important changes.

**Acceptance criteria**
- Draft content is not visible to learners.
- Publication requires appropriate review status.
- Published changes are versioned.
- No answer keys or private author notes leak into public responses.

## 7. User Flows

### New learner
Landing page → goal selection → optional account → suggested learning path → first lesson → knowledge check → dashboard.

### Certification candidate
Dashboard → choose certification path → diagnostic assessment → domain breakdown → recommended lessons → topic quizzes → flashcards → timed mock exam → result review.

### Returning learner
Login → dashboard → due flashcards → continue lesson → quiz → updated recommendations.

### Content publishing
Author drafts content → reviewer checks accuracy and sources → authorized publisher approves → content becomes visible → scheduled review date is tracked.

## 8. UI and Design System

### Visual direction
- Modern, calm healthcare-education identity.
- Deep navy for navigation and primary text.
- Teal for learning progress and positive actions.
- Soft blue and neutral backgrounds.
- White cards, subtle borders, restrained shadows, generous spacing.
- Clear typography and consistent iconography.
- Avoid excessive medical stock imagery or a hospital-EHR look that feels intimidating.

### Design requirements
- Responsive layout with mobile-first breakpoints.
- Consistent components for cards, progress bars, badges, forms, quiz options, alerts, and empty states.
- Dark mode can be added after the core accessibility review.
- Support WCAG 2.2 AA targets: keyboard access, visible focus, contrast, labels, status announcements, zoom/reflow, and reduced motion.
- Do not use color as the only way to convey correctness or status.
- Include loading, empty, error, offline, and success states.

## 9. Technical Architecture

### Recommended stack

**Frontend**
- React + TypeScript.
- Vite or an equivalent maintained web build system.
- React Router.
- TanStack Query for server state.
- A consistent accessible component system.
- Playwright for end-to-end testing.
- Vitest and React Testing Library for unit/component tests.

**Backend**
- Python 3.12+.
- FastAPI.
- Pydantic.
- SQLAlchemy 2.x.
- Alembic migrations.
- Pytest.
- OpenAPI-generated API documentation.

**Database**
- PostgreSQL for production.
- SQLite may be used for local development only if migrations and tests cover PostgreSQL behavior.
- Redis is optional and should only be added if a real caching, queue, or rate-limit need exists.

**AI**
- Optional provider-backed LLM service behind a backend interface.
- RAG over reviewed content.
- AI functionality must degrade gracefully if unavailable; core learning should continue to work.

**Deployment**
- Containerized backend.
- Static frontend hosting/CDN.
- Managed PostgreSQL.
- Environment-based configuration and secrets management.
- CI checks, automated tests, backups, health checks, and error monitoring.

### Architecture diagram

```text
Browser (React + TypeScript)
        |
        | HTTPS / JSON API
        v
FastAPI application
  |-- Authentication and profiles
  |-- Courses and content
  |-- Quiz and question bank
  |-- Attempts and progress
  |-- Flashcard scheduling
  |-- Simulations and career tools
  |-- Optional AI tutor / RAG
  |-- Admin and audit
        |
        v
PostgreSQL database
        |
        +--> Approved lesson/question corpus for tutor retrieval
```

### Engineering rules
- Keep business logic out of React components.
- Validate all input at the API boundary.
- Enforce authorization on the server, not only in the UI.
- Use migrations for schema changes.
- Store secrets in environment/secret management, never source control.
- Keep logs free of passwords, tokens, and PHI.
- Use stable content IDs and versioning.
- Use UTC timestamps in storage and localize in the UI.

## 10. Database Schema

Use UUID primary keys where practical, `created_at` and `updated_at` timestamps for mutable records, foreign keys, indexes, and explicit status fields. The following is a logical schema; exact column types and constraints should be finalized during implementation.

### 10.1 `users`
- `id` UUID PK
- `email` CITEXT or normalized unique text
- `password_hash` text, nullable only if external auth is supported
- `display_name` text
- `role` enum: `learner`, `admin`, `author`, `reviewer`, `support`
- `email_verified_at` timestamp nullable
- `is_active` boolean
- `created_at`, `updated_at`, `last_login_at`

Indexes/constraints:
- Unique normalized email.
- Never store plaintext passwords.
- Restrict privileged role assignment to authorized administrators.

### 10.2 `learner_profiles`
- `user_id` UUID PK/FK → `users.id`
- `goal` enum: `fundamentals`, `certification`, `career`, `mixed`
- `experience_level` enum: `beginner`, `some_coursework`, `working_experience`
- `certification_pathway` text nullable
- `target_date` date nullable
- `daily_goal_minutes` integer nullable
- `timezone` text nullable
- `created_at`, `updated_at`

### 10.3 `courses`
- `id` UUID PK
- `slug` text unique
- `title` text
- `summary` text
- `level` text
- `estimated_minutes` integer
- `status` enum: `draft`, `in_review`, `published`, `retired`
- `content_version` integer
- `author_id` UUID FK → `users.id`
- `reviewer_id` UUID FK → `users.id`, nullable
- `reviewed_at` timestamp nullable
- `next_review_at` timestamp nullable
- `created_at`, `updated_at`, `published_at` nullable

### 10.4 `modules`
- `id` UUID PK
- `course_id` UUID FK → `courses.id`
- `title` text
- `summary` text
- `sort_order` integer
- `status` content status
- Unique (`course_id`, `sort_order`)

### 10.5 `lessons`
- `id` UUID PK
- `module_id` UUID FK → `modules.id`
- `slug` text
- `title` text
- `summary` text
- `body_json` JSONB for validated content blocks
- `learning_objectives` JSONB
- `estimated_minutes` integer
- `sort_order` integer
- `status` content status
- `content_version` integer
- `author_id`, `reviewer_id` UUID FKs to users
- `reviewed_at`, `next_review_at` timestamps nullable
- `created_at`, `updated_at`, `published_at` nullable
- Unique (`module_id`, `slug`)

### 10.6 `content_references`
- `id` UUID PK
- `lesson_id` UUID FK nullable
- `question_id` UUID FK nullable
- `title` text
- `publisher` text nullable
- `url` text nullable
- `citation_text` text nullable
- `license_notes` text nullable
- `verified_at` timestamp nullable
- `created_at`

Constraint: each reference must attach to at least one supported content object. A join table can be used instead if references need many-to-many relationships.

### 10.7 `questions`
- `id` UUID PK
- `module_id` UUID FK → `modules.id`
- `lesson_id` UUID FK → `lessons.id`, nullable
- `topic` text
- `difficulty` enum: `introductory`, `intermediate`, `advanced`
- `stem` text
- `question_type` enum initially `single_choice`
- `correct_answer_key` text or protected structured field
- `explanation` text
- `distractor_rationales` JSONB
- `learning_objective` text
- `status` content status
- `content_version` integer
- `author_id`, `reviewer_id` UUID FKs
- `reviewed_at`, `next_review_at` timestamps nullable
- `created_at`, `updated_at`, `published_at` nullable

**Important:** Keep correct answers and private rationales out of exam-mode question payloads until permitted by the exam flow.

### 10.8 `question_options`
- `id` UUID PK
- `question_id` UUID FK → `questions.id`
- `option_key` text
- `option_text` text
- `sort_order` integer
- Unique (`question_id`, `option_key`)

If answer correctness is stored in a separate answer table, protect that table through server-only queries and permissions.

### 10.9 `quiz_definitions`
- `id` UUID PK
- `title` text
- `mode` enum: `diagnostic`, `practice`, `lesson_check`, `mock_exam`, `weak_area`, `daily`
- `config_json` JSONB: domains, question count, timing, shuffle, feedback policy
- `status` content status
- `created_at`, `updated_at`

### 10.10 `quiz_definition_questions`
- `quiz_definition_id` UUID FK → `quiz_definitions.id`
- `question_id` UUID FK → `questions.id`
- `weight` numeric default 1
- `sort_order` integer nullable
- Composite PK (`quiz_definition_id`, `question_id`)

For randomized or adaptive sessions, the runtime session should snapshot selected question IDs and relevant content versions.

### 10.11 `quiz_attempts`
- `id` UUID PK
- `user_id` UUID FK → `users.id`
- `quiz_definition_id` UUID FK nullable
- `mode` text
- `status` enum: `in_progress`, `submitted`, `expired`, `abandoned`
- `started_at`, `submitted_at` timestamps nullable
- `time_limit_seconds` integer nullable
- `score_percent` numeric nullable
- `correct_count` integer nullable
- `question_count` integer
- `domain_summary` JSONB nullable
- `content_snapshot` JSONB nullable
- `created_at`, `updated_at`

Indexes: (`user_id`, `started_at`), (`user_id`, `status`).

### 10.12 `quiz_responses`
- `id` UUID PK
- `attempt_id` UUID FK → `quiz_attempts.id`
- `question_id` UUID FK → `questions.id`
- `selected_option_key` text nullable
- `is_correct` boolean nullable until grading
- `marked_for_review` boolean
- `response_seconds` integer nullable
- `answered_at` timestamp nullable
- `question_version` integer
- Unique (`attempt_id`, `question_id`)

### 10.13 `lesson_progress`
- `id` UUID PK
- `user_id` UUID FK → `users.id`
- `lesson_id` UUID FK → `lessons.id`
- `status` enum: `not_started`, `in_progress`, `completed`
- `completion_percent` numeric
- `last_position_json` JSONB nullable
- `started_at`, `completed_at`, `last_accessed_at` timestamps nullable
- Unique (`user_id`, `lesson_id`)

### 10.14 `flashcard_decks`
- `id` UUID PK
- `title` text
- `description` text
- `module_id` UUID FK nullable
- `status` content status
- `created_at`, `updated_at`

### 10.15 `flashcards`
- `id` UUID PK
- `deck_id` UUID FK → `flashcard_decks.id`
- `front_text` text
- `back_text` text
- `source_lesson_id` UUID FK nullable
- `status` content status
- `content_version` integer
- `created_at`, `updated_at`

### 10.16 `flashcard_reviews`
- `id` UUID PK
- `user_id` UUID FK → `users.id`
- `flashcard_id` UUID FK → `flashcards.id`
- `rating` smallint constrained to documented rating scale
- `reviewed_at` timestamp
- `next_due_at` timestamp
- `interval_days` numeric
- `ease_factor` numeric nullable
- `repetition_count` integer
- `algorithm_version` text
- Index (`user_id`, `next_due_at`)

### 10.17 `bookmarks`
- `id` UUID PK
- `user_id` UUID FK → `users.id`
- `target_type` enum: `course`, `lesson`, `question`, `flashcard`, `resource`
- `target_id` UUID
- `created_at`
- Unique (`user_id`, `target_type`, `target_id`)

If strict referential integrity is required, use separate bookmark join tables per entity instead of polymorphic IDs.

### 10.18 `simulations`
- `id` UUID PK
- `title` text
- `category` text
- `description` text
- `scenario_json` JSONB
- `rubric_json` JSONB
- `status` content status
- `content_version` integer
- `reviewed_at` timestamp nullable
- `created_at`, `updated_at`

### 10.19 `simulation_attempts`
- `id` UUID PK
- `user_id` UUID FK → `users.id`
- `simulation_id` UUID FK → `simulations.id`
- `responses_json` JSONB
- `score` numeric nullable
- `feedback_json` JSONB nullable
- `started_at`, `completed_at` timestamps nullable
- `created_at`

### 10.20 `career_resources`
- `id` UUID PK
- `title` text
- `category` text
- `description` text
- `url` text nullable
- `source_name` text nullable
- `verified_at` timestamp nullable
- `status` content status
- `created_at`, `updated_at`

### 10.21 `tutor_conversations` and `tutor_messages` (post-MVP)
`tutor_conversations`
- `id` UUID PK
- `user_id` UUID FK → `users.id`
- `title` text nullable
- `created_at`, `updated_at`

`tutor_messages`
- `id` UUID PK
- `conversation_id` UUID FK → `tutor_conversations.id`
- `role` enum: `user`, `assistant`, `system_summary`
- `message_text` text
- `retrieved_sources_json` JSONB nullable
- `model_name` text nullable
- `safety_flags_json` JSONB nullable
- `created_at`

Do not store unnecessary sensitive data. Set retention rules and provide a clear deletion mechanism.

### 10.22 `content_reports`
- `id` UUID PK
- `reporter_user_id` UUID FK nullable
- `target_type` text
- `target_id` UUID
- `reason` text
- `details` text nullable
- `status` enum: `open`, `triaged`, `resolved`, `dismissed`
- `assigned_to` UUID FK → `users.id`, nullable
- `created_at`, `resolved_at` nullable

### 10.23 `audit_events`
- `id` UUID PK
- `actor_user_id` UUID FK nullable
- `event_type` text
- `target_type` text nullable
- `target_id` UUID nullable
- `metadata_json` JSONB with sensitive fields excluded
- `created_at`

Use for privileged content publication, role changes, and relevant account/security events. Never log passwords, tokens, or PHI.

## 11. API Plan

Prefix all routes with `/api/v1`. Use JSON, consistent error formats, pagination for collections, validation, and documented OpenAPI schemas.

### Authentication
- `POST /auth/register` — create account.
- `POST /auth/login` — authenticate.
- `POST /auth/logout` — revoke session/refresh token as applicable.
- `POST /auth/forgot-password` — request reset.
- `POST /auth/reset-password` — consume secure reset token.
- `GET /auth/me` — current user and profile summary.
- `DELETE /account` — initiate account deletion.
- `GET /account/export` — request/download personal learning data.

### Profile
- `GET /profile`
- `PATCH /profile`
- `PATCH /profile/preferences`

### Courses and lessons
- `GET /courses?search=&level=&goal=&page=&page_size=`
- `GET /courses/{course_id}`
- `GET /courses/{course_id}/modules`
- `GET /modules/{module_id}`
- `GET /lessons/{lesson_id}`
- `PUT /lessons/{lesson_id}/progress`
- `GET /lessons/{lesson_id}/related-content`

Only published content is available through learner endpoints.

### Question bank and quizzes
- `GET /questions?module_id=&topic=&difficulty=&bookmarked=&page=`
- `POST /quizzes/diagnostic/start`
- `POST /quizzes/start`
- `GET /quizzes/attempts/{attempt_id}`
- `PUT /quizzes/attempts/{attempt_id}/responses/{question_id}`
- `POST /quizzes/attempts/{attempt_id}/submit`
- `GET /quizzes/attempts/{attempt_id}/results`
- `GET /quizzes/history`
- `GET /progress/domains`

Server must verify ownership of every attempt. In timed mode, enforce expiration on the server. Do not reveal correct answers before the configured feedback stage.

### Flashcards
- `GET /flashcards/decks`
- `GET /flashcards/due?deck_id=&limit=`
- `POST /flashcards/{flashcard_id}/review`
- `GET /flashcards/stats`
- `POST /flashcards/{flashcard_id}/bookmark` or use the generic bookmark API.

### Dashboard and progress
- `GET /dashboard`
- `GET /progress/summary`
- `GET /progress/lessons`
- `GET /progress/assessments`
- `GET /progress/recommendations`

Recommendations should be explainable and based on documented rules, such as missed objectives or low recent domain performance.

### Simulations
- `GET /simulations`
- `GET /simulations/{simulation_id}`
- `POST /simulations/{simulation_id}/attempts`
- `POST /simulations/attempts/{attempt_id}/submit`
- `GET /simulations/attempts/{attempt_id}/results`

### Career resources
- `GET /career/resources?category=&page=`
- `GET /career/skills-checklist`
- `PUT /career/skills-checklist`

### AI tutor (post-MVP)
- `POST /tutor/conversations`
- `GET /tutor/conversations`
- `GET /tutor/conversations/{conversation_id}`
- `POST /tutor/conversations/{conversation_id}/messages`
- `DELETE /tutor/conversations/{conversation_id}`

Apply quotas and safety checks even though the product is free. Avoid PHI collection and make the tutor's limits visible.

### Content administration
- `POST /admin/courses`
- `PATCH /admin/courses/{course_id}`
- `POST /admin/modules`
- `POST /admin/lessons`
- `PATCH /admin/lessons/{lesson_id}`
- `POST /admin/questions`
- `PATCH /admin/questions/{question_id}`
- `POST /admin/flashcards`
- `POST /admin/simulations`
- `POST /admin/content/{content_id}/submit-for-review`
- `POST /admin/content/{content_id}/approve`
- `POST /admin/content/{content_id}/publish`
- `POST /admin/content/{content_id}/retire`
- `GET /admin/content-reports`
- `PATCH /admin/content-reports/{report_id}`
- `GET /admin/audit-events`

All admin endpoints require role-based authorization and audit logging.

### API conventions
- Use HTTP status codes consistently.
- Use a stable error shape, e.g. `{"error":{"code":"VALIDATION_ERROR","message":"...","request_id":"..."}}`.
- Use cursor or page-based pagination consistently.
- Validate UUIDs, enum values, lengths, and payload sizes.
- Add request IDs and structured logs.
- Apply rate limits to authentication, reporting, and tutor endpoints.
- Use idempotency where retries could create duplicate attempts or actions.

## 12. Security, Privacy, and Compliance

- HTTPS in all deployed environments.
- Strong password hashing such as Argon2id or bcrypt with appropriate parameters.
- Secure, HttpOnly, SameSite cookies for browser sessions where suitable; protect against CSRF when cookie authentication is used.
- Short-lived access tokens and safe refresh-token rotation if JWTs are chosen.
- Role-based access control enforced by the backend.
- Input validation and output encoding.
- SQLAlchemy parameterized queries; no string-concatenated SQL.
- Content Security Policy and secure headers.
- Dependency scanning and routine updates.
- Secrets management and separate development/staging/production configuration.
- Database backups and restore testing.
- Data export and account deletion.
- Privacy notice explaining what data is collected and why.
- No real patient data in lessons, logs, analytics, support tickets, or tutor prompts.
- Use synthetic patient data in all examples.
- Have qualified counsel/compliance professionals review applicable legal obligations before launch; do not claim HIPAA compliance solely because technical safeguards exist.

## 13. Accessibility and Quality Requirements

Target WCAG 2.2 AA.

- Complete keyboard navigation.
- Visible focus indicators.
- Semantic headings and landmarks.
- Accessible form labels and error messages.
- Sufficient contrast and non-color status cues.
- Screen-reader announcements for quiz feedback and dynamic updates.
- Responsive reflow and browser zoom support.
- Alt text for informative images.
- Captions/transcripts for media.
- Reduced-motion support.
- Avoid time limits except where relevant to the selected practice mode; allow accessible accommodations where appropriate.

### Performance targets
Set and validate targets during implementation:
- Main learning pages feel responsive on ordinary broadband and modern mobile browsers.
- Use pagination for question/resource collections.
- Avoid loading the entire question bank at once.
- Optimize images and code splitting.
- Track Core Web Vitals and API latency.
- Provide useful loading, empty, error, and retry states.

## 14. Content Governance

### Publishing workflow
1. Author drafts content.
2. Reviewer checks factual accuracy, clarity, source support, role boundaries, and licensing.
3. Automated validation checks required fields, references, answer keys, and formatting.
4. Authorized publisher approves and publishes.
5. System stores version and review date.
6. Reported or outdated content is triaged and corrected or retired.

### Content quality rules
- Questions should test one clear learning objective.
- Distractors should be plausible but unambiguous.
- Explanations should teach, not merely restate the answer.
- Avoid trick wording unless a learning objective requires careful interpretation.
- Keep a reference for claims about law, regulations, exam formats, billing, or coding.
- Do not claim official exam questions unless lawfully licensed and explicitly authorized.
- Review certification blueprints and time-sensitive guidance before each major release.

## 15. Testing Plan

### Unit tests
- Quiz scoring and answer evaluation.
- Flashcard scheduling calculations.
- Progress calculations.
- Permission and role checks.
- Content publication state transitions.
- Recommendation rules.
- Input validation.

### API integration tests
- Authentication and session behavior.
- Ownership of attempts and user data.
- Timed quiz expiration.
- No answer leakage before submission.
- Lesson progress persistence.
- Flashcard review persistence.
- Admin review/publish workflow.
- Data export and deletion.

### Frontend tests
- Onboarding and navigation.
- Lesson completion.
- Quiz selection, marking, submission, and results.
- Flashcard review.
- Responsive layout and accessible forms.
- Loading, error, empty, and offline states.

### End-to-end tests
- New learner completes a lesson and quiz.
- Certification candidate takes a mock exam and reviews results.
- Returning learner reviews due flashcards.
- Content author submits a question and reviewer publishes it.
- User exports or deletes account data.

### Release gates
- No critical/high unresolved security issue.
- Core user journeys pass automated end-to-end tests.
- Accessibility audit has no known blocking issue.
- Content has been reviewed and references verified.
- Backup restoration has been tested.
- Privacy notice and terms are published.
- Monitoring and rollback procedures are ready.

## 16. Phased Implementation Checklist

### Phase 0 — Discovery and specification
- [ ] Confirm product name and brand identity.
- [ ] Confirm initial certification pathway and verify official exam blueprint.
- [ ] Approve curriculum outline and learning objectives.
- [ ] Define content review responsibilities.
- [ ] Produce wireframes and design tokens.
- [ ] Finalize database migrations and API contract.
- [ ] Define privacy, data retention, and deletion policies.
- [ ] Select hosting and deployment environments.

**Exit criteria:** Approved scope, wireframes, curriculum map, schema draft, and API contract.

### Phase 1 — Project foundation
- [ ] Initialize frontend and backend repositories.
- [ ] Configure TypeScript, linting, formatting, and tests.
- [ ] Configure FastAPI, SQLAlchemy, Alembic, and PostgreSQL.
- [ ] Create development, staging, and production configuration.
- [ ] Add CI for tests, lint, type checks, and dependency scanning.
- [ ] Implement health checks, structured logs, and request IDs.
- [ ] Build the base design system and responsive app shell.
- [ ] Add authentication and role-based access control.

**Exit criteria:** App can be deployed, users can sign in, migrations run reliably, and CI passes.

### Phase 2 — Curriculum and content administration
- [ ] Implement courses, modules, lessons, and references.
- [ ] Implement draft/review/publish/retire workflow.
- [ ] Add author, reviewer, and publisher roles.
- [ ] Build lesson editor and learner preview.
- [ ] Add content validation and version history.
- [ ] Create initial original lessons for all core modules.
- [ ] Review initial content and verify references.
- [ ] Add content reporting and triage queue.

**Exit criteria:** Authorized staff can safely publish reviewed lessons and learners can browse published content.

### Phase 3 — Learner web experience
- [ ] Build landing page and onboarding.
- [ ] Build course catalog and module pages.
- [ ] Build accessible lesson reader.
- [ ] Persist lesson progress and bookmarks.
- [ ] Build dashboard and continue-learning flow.
- [ ] Implement profile and learning goals.
- [ ] Add empty, loading, error, and success states.
- [ ] Test responsive layouts.

**Exit criteria:** A learner can register, select a goal, complete a lesson, and see progress after logging back in.

### Phase 4 — Question bank and assessment engine
- [ ] Implement question and option management.
- [ ] Build question filters and topic practice.
- [ ] Build quiz setup and player.
- [ ] Implement server-side scoring.
- [ ] Implement timed exam enforcement.
- [ ] Add marking for review and safe interruption handling.
- [ ] Build result review with explanations.
- [ ] Add attempt history and domain analytics.
- [ ] Create and review the initial question bank.
- [ ] Verify mock-exam settings against current official documentation.

**Exit criteria:** Practice and mock-exam flows work end-to-end, answer keys are not leaked prematurely, and scoring tests pass.

### Phase 5 — Flashcards and recommendations
- [ ] Build deck library and review UI.
- [ ] Implement and test spaced repetition.
- [ ] Persist review history and due dates.
- [ ] Build progress summary and domain breakdown.
- [ ] Implement explainable weak-area recommendations.
- [ ] Add due-card and continue-learning dashboard cards.
- [ ] Test algorithm edge cases and timezone handling.

**Exit criteria:** Learners can review cards, receive valid due dates, and see accurate progress recommendations.

### Phase 6 — Practical simulations and career tools
- [ ] Implement simulation framework and scoring rubrics.
- [ ] Add fictional patient registration scenario.
- [ ] Add appointment scheduling scenario.
- [ ] Add telephone and message-routing scenario.
- [ ] Add privacy/authorization scenario.
- [ ] Add basic billing workflow scenario.
- [ ] Build career resources directory with verification dates.
- [ ] Add skills checklist and interview practice.
- [ ] Add résumé builder if within available scope.

**Exit criteria:** Simulations are usable, educationally reviewed, and do not require real patient data.

### Phase 7 — AI tutor (optional post-MVP)
- [ ] Select AI provider and define a backend abstraction.
- [ ] Build ingestion for approved content only.
- [ ] Implement retrieval and source references.
- [ ] Add prompt-injection and unsafe-request defenses.
- [ ] Add refusal/fallback behavior when evidence is insufficient.
- [ ] Add usage quotas, rate limits, and monitoring.
- [ ] Add conversation deletion and retention controls.
- [ ] Test hallucination and source-grounding cases.
- [ ] Make it explicit that tutor output is educational and may be imperfect.

**Exit criteria:** Tutor answers are grounded where possible, uncertainty is handled, no PHI is requested, and core learning works when AI is unavailable.

### Phase 8 — Hardening and launch
- [ ] Conduct security review and dependency scan.
- [ ] Complete accessibility audit.
- [ ] Complete responsive/browser compatibility tests.
- [ ] Run end-to-end and load tests.
- [ ] Verify database backup and restore.
- [ ] Verify account export/deletion.
- [ ] Publish privacy policy, terms, and disclaimers.
- [ ] Verify references and content review dates.
- [ ] Set up uptime/error monitoring and alerting.
- [ ] Prepare deployment rollback plan.
- [ ] Run pilot with beginner and exam-candidate testers.
- [ ] Fix launch-blocking feedback and publish MVP.

**Exit criteria:** Core journeys pass, no critical/high known security issues remain, reviewed content is available, and operational recovery has been tested.

### Phase 9 — Mobile follow-up
- [ ] Review web analytics and learner feedback.
- [ ] Confirm which mobile features require native capabilities.
- [ ] Choose React Native/Expo or a PWA-first strategy.
- [ ] Reuse API contracts and backend business rules.
- [ ] Implement sign-in and cross-device progress sync.
- [ ] Add mobile accessibility and device testing.
- [ ] Publish only after parity and privacy reviews.

## 17. Definition of Done for MVP

The MVP is complete when:
- A learner can use the app in a modern desktop or mobile browser.
- Registration, login, and account recovery work securely.
- The learner can browse the curriculum and complete lessons.
- Quiz attempts and results persist across sessions.
- Timed mock exams enforce settings on the server.
- Explanations are available at the appropriate stage.
- Flashcard reviews and due dates persist.
- The dashboard shows accurate, understandable progress.
- Admins can manage content through a controlled review workflow.
- Initial lessons and questions have been reviewed.
- The app uses fictional data only in simulations.
- Accessibility and responsive checks have been performed.
- Privacy, terms, data export/deletion, monitoring, and backups are in place.
- The product is clearly described as an educational resource, not an official certification authority.

## 18. Risks and Mitigations

| Risk | Mitigation |
|---|---|
| Outdated exam plan or regulatory information | Keep source references and review dates; verify official documentation before releases. |
| Incorrect or ambiguous questions | Require human review, reporting, and versioned corrections. |
| AI-generated misinformation | RAG grounding, uncertainty responses, no auto-publishing, and content review. |
| Scope creep | Keep native apps and advanced AI out of the critical MVP path. |
| Privacy exposure | Synthetic data only, least privilege, careful logs, retention controls, and security testing. |
| Misleading readiness claims | Explain metric definitions and avoid pass guarantees. |
| Content licensing problems | Write original material and document licenses for all third-party content/media. |
| Free service hosting costs | Choose cost-conscious infrastructure, monitor usage, cache appropriately, and keep core app usable without AI. |

## 19. Initial Content Targets

These are planning targets, not existing content counts:
- 8 curriculum modules.
- At least 40 structured lessons, expanded as reviewed content becomes available.
- At least 500 original practice questions over the first content releases.
- At least 200 reviewed flashcards.
- At least 7 domain/module assessments.
- At least 3 mock-exam configurations, only after exam-plan verification.
- At least 5 practical simulations.
- A reviewed set of career resources.

Do not publish placeholder questions as if they are complete educational content. Label drafts and demo content clearly.

## 20. Reference and Research Checklist

Use PA Pathway as inspiration for feature organization and the broad mobile/backend architecture, not as a source of MOA educational content.

Before release, verify:
- Current official NHA CMAA exam blueprint and candidate handbook, if CMAA remains the chosen pathway.
- Current official HIPAA guidance from appropriate government sources.
- Current coding/billing guidance from relevant authoritative sources.
- Licensing terms for images, illustrations, and external materials.
- Applicable privacy, accessibility, and consumer-protection requirements.

Record each source, its verification date, and the content items it supports.

## 21. Suggested Repository Structure

```text
medoffice-academy/
├── frontend/
│   ├── src/
│   │   ├── app/
│   │   ├── api/
│   │   ├── components/
│   │   ├── features/
│   │   │   ├── auth/
│   │   │   ├── dashboard/
│   │   │   ├── courses/
│   │   │   ├── lessons/
│   │   │   ├── quizzes/
│   │   │   ├── flashcards/
│   │   │   ├── progress/
│   │   │   ├── simulations/
│   │   │   ├── career/
│   │   │   └── tutor/
│   │   ├── routes/
│   │   ├── styles/
│   │   └── main.tsx
│   ├── tests/
│   └── package.json
├── backend/
│   ├── app/
│   │   ├── api/
│   │   ├── core/
│   │   ├── models/
│   │   ├── schemas/
│   │   ├── services/
│   │   ├── repositories/
│   │   ├── content/
│   │   └── main.py
│   ├── migrations/
│   ├── tests/
│   └── pyproject.toml
├── content/
│   ├── curriculum-map.md
│   ├── lessons/
│   ├── questions/
│   ├── flashcards/
│   └── source-register.md
├── docs/
│   ├── architecture.md
│   ├── api.md
│   ├── security-and-privacy.md
│   └── content-review-process.md
├── infra/
├── .env.example
├── docker-compose.yml
├── README.md
└── plan.md
```

## 22. Final Implementation Recommendation

Build in this order:

1. Product foundation and secure authentication.
2. Content model and editorial workflow.
3. Responsive course and lesson experience.
4. Question bank and reliable quiz engine.
5. Flashcards and progress tracking.
6. Practical simulations and career tools.
7. AI tutor after the reviewed content corpus is strong enough.
8. Security, accessibility, content, and operational hardening.
9. Native mobile app after the web MVP has been tested with learners.

This sequence prioritizes a useful, genuinely free learning product over a feature-heavy demo. The initial release should be excellent at teaching, testing, explaining, and tracking progress before expanding into more advanced features.
