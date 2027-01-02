# Current Task: Gyaani (ज्ञानी)

**Last Updated:** 2027-01-02
**Current Phase:** Phase 5 — Authentication & User Management (Tasks 5.1–5.2 Completed; Task 5.3 TBD Not Started)

---

## Active / Next Task (Not Started)

**Phase 5 — Task 5.3 *(next auth/user-management task, TBD unless explicitly confirmed)***

**Status:** **Not Started** *(do not start Task 5.3 implementation until instructed)*.

- **Prerequisite Status:** **Phase 4 — Tasks 4.1–4.9** (`9a0642b`, closure `cc3b9c8`; `b7608de`, closure `6c6f42d`; `d0f7f1c`, closure `7c00e40`; `e1ed080`, closure `174be48`; `d43f130`, closure `a53aee4`; `2a6d53a`, closure `6037a90`; `45c73c1`, closure `6392748`; `af0593c`, closure `207d1f6`; `1be92f1`, closure `eeff15e`) and **Phase 5 — Tasks 5.1–5.2** (`b870c58`, closure `3df1a01`; `adb43ba`, `2027-01-02`) are **Completed** and pushed to `origin/master` *(formal Phase 4 closure pending)*. Next Phase 5 task scope awaits explicit confirmation.
- **Task 5.2, Task 5.1 & Phase 4 Carry-Forward Notes:** All 6 `/api/v1/auth/*` endpoints remain `501 NOT_IMPLEMENTED` stubs (no real token signing, CSRF/Origin enforcement, `token_family_id` persistence, rate limiting, or password-hash storage yet); calling stub routes without `get_db` override or `DATABASE_URL` raises `RuntimeError`; `_asgi_request` is duplicated locally in `backend/tests/test_auth_foundation.py` (no shared `conftest.py` yet); no live DB, Alembic `upgrade`/`downgrade`, TCP loopback (`http://127.0.0.1:8019/health` hit `WinError 10061` in sandbox), or HTTP `422` ASGI check run; `pytest-9.2.0` remains in `backend/.venv/` only (not yet listed in `backend/requirements.txt` or a `requirements-dev.txt`); stdlib `hashlib.scrypt` is a provisional placeholder pending **`OQ-02`** (**`Open Question`**); password length bounds (`8..128`) are provisional pending **`SEC-OQ-03`** (**`Open Question`**); Google OAuth start/callback and password-reset endpoints/schemas remain deferred pending `OQ-02` / `SEC-OQ-03`. Prior Phase 4 carry-forwards remain: `validate_youtube_url` checks `http`/`https` scheme and YouTube host allowlist only (not video ID path/query structure or transcript availability, pending `OQ-04`); `QuestionCreate` checks option count only (not `correct_answer` membership); update/delete routes are not mounted yet (schemas only); FastAPI `0.168.5` mounted sub-routers make a naive `app.routes` loop report `0` (use `app.openapi()["paths"]`); regex email validation without `email-validator`; no ORM `from_attributes` round-trip run yet (`alembic upgrade head` skipped w/ `DATABASE_URL` unset; **`OQ-03`** remains **`Open Question`**; PostgreSQL + `pgvector` + FTS remains **`Proposed`** w/ no locked `pgvector` dimension); **`OQ-08`** remains **`Open Question`**; offline `downgrade --sql` not executed; `uq_learning_events_user_client_id` / `uq_attempt_responses_attempt_question` allow multiple `NULL` keys; Phase 4–5/8/9 service-layer guards pending; `backend/requirements.txt` unpinned; `get_settings()` reads process env vars directly (no `.env` loader yet).
- **Deferred / Pending Manual Verification (from Phase 3):** Live browser checks (`320px`/`768px`/`1024px`/`400%` zoom, 4 themes rendered live, screen reader, `Drawer`/`BottomSheet`/`ConfirmDialog` focus handling), unit/component tests, bundled fonts (`Inter`/`Noto Sans`/`Noto Sans Devanagari`/`JetBrains Mono`), OS `prefers-color-scheme` auto-sync, mock-only screen state (only `theme`/`textScale` persist), and open placeholders (`OQ-10`/`MVP-UNR-08`, `TU-OQ-06`, `SEC-OQ-03`, `OQ-02`). `PreferencesContext.tsx` retains its standard React Fast Refresh `eslint-disable` comment.
- **Dev Guardrails Active (`32ef893`):** Workspace `ponytail` skills (`.agents/skills/`) + [AGENTS.md](file:///d:/Project/gyaani/AGENTS.md) (`full` default, surgical changes, Gyaani requirements/WCAG/security override shortcuts).

---

## Closed Task (Task 5.2)

**Phase 5 — Task 5.2: Update Phase 4 smoke test counts and add auth foundation unit/ASGI tests** is **Completed**.

- **Delivered scope:** Updated `backend/tests/test_api_and_schemas.py` (`18` → `24` `/api/v1` paths, `19` → `25` total OpenAPI paths, `44` → `48` `app.schemas.__all__` exports) and added `backend/tests/test_auth_foundation.py` (unit + in-process ASGI tests covering `security.py` hashing/verification & 10 malformed/non-canonical/oversized-memory hash rejections, Bearer/CSRF/refresh-cookie/session-header extraction, `SessionTokens` masked `__repr__` & `TokenClaims` defaults, `auth.py` schema validation & `False` consent defaults, and all 6 `/api/v1/auth/*` routes returning `501 NOT_IMPLEMENTED` w/ echoed/generated `X-Request-ID` via `get_db` override). Verified **`39 passed in 8.94s`**.
- **Verified Git Details:**
  - **Branch:** `master`
  - **Remote:** `origin/master` (Push successful)
  - **Commit:** `adb43ba` (`adb43ba88bc5b64b744514909747db53fdd73016`, `2027-01-02`)
  - **Commit Message:** `test(backend): sync OpenAPI/schema counts and add auth foundation tests (Task 5.2)`
  - **Committed Scope:** 2 files changed, 285 insertions(+), 3 deletions(-)

---

## Closed Task (Task 5.1)

**Phase 5 — Task 5.1: Authentication & User Management foundation** is **Completed**.

- **Delivered scope:** Created/updated 6 files inside `backend/app/` without locking a vendor SDK or requiring a live DB: `backend/app/core/security.py` (stdlib `hashlib.scrypt` placeholder, token/session dataclasses with masked `__repr__`, Bearer/CSRF/refresh-cookie extraction helpers), `backend/app/schemas/auth.py` (`CurrentUserProfile`, `AuthRegisterRequest`, `AuthLoginRequest`, `AuthSessionResponse` preserving `ai_training_opt_in=False` and `leaderboard_opt_in=False` defaults and exact passwords), `backend/app/schemas/__init__.py` (`44` → `48` exports), `backend/app/services/auth_service.py` (6 stubs wired to `Session` / `SessionHeaderContext`), `backend/app/api/v1/auth.py` (`6` routes returning `501 NOT_IMPLEMENTED` via `error_response()` / `X-Request-ID`; `18` → `24` `/api/v1` paths, `25` total), and `backend/app/api/v1/router.py` (mounted `auth.router`). Verified `GET /health` `200` `{"status":"ok"}` and `SELF_CHECK: OK` via in-process ASGI; `backend/tests/test_api_and_schemas.py` showed `2 failed, 7 passed in 5.21s` (the 2 expected exact-count assertions pending test updates).
- **Verified Git Details:**
  - **Branch:** `master`
  - **Remote:** `origin/master` (Push successful)
  - **Commit:** `b870c58` (`b870c5811da00725d8ec0dbfa3f57b0e6b0871c4`, `2027-01-02`; tracking closure `3df1a01`)
  - **Commit Message:** `feat(backend): add auth and user management foundation (Task 5.1)`
  - **Committed Scope:** 6 files changed, 399 insertions(+), 1 deletion(-)

---

## Closed Task (Task 4.9)

**Phase 4 — Task 4.9: Backend contract hardening, payload-shape validation, path-vs-body ID guards, and minimal `pytest` smoke tests** is **Completed**.

- **Delivered scope:** Hardened schemas (`DeleteResponse`, `WorkspaceUpdate`, `MaterialUpdate`, `QuizUpdate`, `FlashcardDeckUpdate`, `FlashcardUpdate` — `44` exports in `app.schemas.__all__`; `validate_youtube_url` and `validate_options_for_type`), added `error_response()` / `id_mismatch_response()` (`400`, `PATH_BODY_ID_MISMATCH`, `X-Request-ID`) wired into `quizzes.py` (`quiz_id`, `attempt_id`) and `study.py` (`deck_id`), installed `pytest-9.2.0` in gitignored `backend/.venv/`, and added `backend/tests/test_api_and_schemas.py` (`9 passed in 4.51s` via in-process ASGI + `get_db` override).
- **Verified Git Details:**
  - **Branch:** `master`
  - **Remote:** `origin/master` (Push successful)
  - **Commit:** `1be92f1` (`1be92f17b2e06f1c37a4de096cb8362dc00ca959`, `2027-01-01`; tracking closure `eeff15e`)
  - **Commit Message:** `feat(backend): harden schemas, path-body ID guards, and smoke tests (Task 4.9)`
  - **Committed Scope:** 10 files changed, 466 insertions(+), 9 deletions(-)

---

## Closed Task (Task 4.8)

**Phase 4 — Task 4.8: Initial FastAPI `/api/v1/` router skeletons and service-layer stubs** is **Completed**.

- **Delivered scope:** Created/updated 13 files across `backend/app/api/v1/` (`__init__.py`, `router.py`, `workspaces.py`, `materials.py`, `quizzes.py`, `study.py`), `backend/app/services/` (`__init__.py`, `workspace_service.py`, `material_service.py`, `quiz_service.py`, `study_service.py`), `backend/app/api/__init__.py`, and `backend/app/main.py` — wired to `get_db()` and Task 4.7 schemas (`app.schemas`). Verified `19` OpenAPI paths (`18` `/api/v1/*` paths / `19` operations + `GET /health`), `GET /health` `200` `{"status":"ok"}`, and canonical `501 NOT_IMPLEMENTED` stub response w/ echoed `X-Request-ID` via in-process ASGI; `alembic upgrade head` skipped (`DATABASE_URL` unset).
- **Verified Git Details:**
  - **Branch:** `master`
  - **Remote:** `origin/master` (Push successful)
  - **Commit:** `af0593c` (`af0593cac71c67dc72264eb9507a84cd4c36d12e`, `2027-01-01`; tracking closure `207d1f6`)
  - **Commit Message:** `feat(backend): add /api/v1 router skeletons and service stubs (Task 4.8)`
  - **Committed Scope:** 13 files changed, 554 insertions(+)

---

## Closed Task (Task 4.7)

**Phase 4 — Task 4.7: Pydantic v2 data models and validation schemas** is **Completed**.

- **Delivered scope:** Created 6 Pydantic v2 schema modules under `backend/app/schemas/` (`__init__.py`, `common.py`, `auth_workspace.py`, `material_job.py`, `quiz.py`, `study.py`) exporting `38` symbols aligned with `/api/v1/` `snake_case` contracts and Tasks 4.4–4.6 ORM models (`SchemaBase` w/ `from_attributes=True`, canonical `ApiSuccessResponse[T]`/`ApiErrorResponse` envelopes w/ `request_id`, unchecked consent defaults `ai_training_opt_in=False` & `leaderboard_opt_in=False`, owner `can_comment=True`, PYQ provenance verification, `correct_count <= total_questions`, provisional `OQ-08` SR defaults; `16`-model ORM alignment check with `0` mismatches; `8` negative validation checks passed; `GET /health` verified `200` `{"status":"ok"}` via in-process ASGI).
- **Verified Git Details:**
  - **Branch:** `master`
  - **Remote:** `origin/master` (Push successful)
  - **Commit:** `45c73c1` (`45c73c1762d47f0553d75d69a4f8de1293bdc2cd`, `2027-01-01`; tracking closure `6392748`)
  - **Commit Message:** `feat(backend): add Pydantic v2 validation and serialization schemas (Task 4.7)`
  - **Committed Scope:** 6 files changed, 571 insertions(+)

---

## Closed Task (Task 4.6)

**Phase 4 — Task 4.6: Flashcards, revision schedules and learning events tables** is **Completed**.

- **Delivered scope:** Created `FlashcardDeck`, `Flashcard`, `FlashcardRevision`, `RevisionSchedule`, and `LearningEvent` in `backend/app/db/models/study.py`, exported via `backend/app/db/models/__init__.py`, and added Alembic revision `backend/migrations/versions/20261231_0003_task_4_6_flashcard_schedule_event_tables.py` chaining off `20261230_0002` (`ON DELETE SET NULL` shared creator attribution, `ON DELETE CASCADE` private schedules/events, lightweight per-card edit history preserving stable `flashcard_id`; `16` tables on `Base.metadata`; `alembic heads` -> `20261231_0003 (head)`; full offline PostgreSQL upgrade SQL rendered; `GET /health` verified `200` `{"status":"ok"}` via in-process ASGI).
- **Verified Git Details:**
  - **Branch:** `master`
  - **Remote:** `origin/master` (Push successful)
  - **Commit:** `2a6d53a` (`2a6d53a1071b16e84b27914adc39c68a46da892e`, `2026-12-31`; tracking closure `6037a90`)
  - **Commit Message:** `feat(backend): add flashcard, revision schedule, and learning event models (Task 4.6)`
  - **Committed Scope:** 3 files changed, 495 insertions(+)

---

## Closed Task (Task 4.5)

**Phase 4 — Task 4.5: Quizzes, questions, attempts and answer tables** is **Completed**.

- **Delivered scope:** Created `Quiz`, `Question`, `QuizAttempt`, and `AttemptResponse` in `backend/app/db/models/quiz.py`, exported via `backend/app/db/models/__init__.py`, and added Alembic revision `backend/migrations/versions/20261230_0002_task_4_5_quiz_tables.py` chaining off `20261230_0001`. Enforces provenance check blocking `ai_generated`/`student_created` from `is_official_pyq_verified = true`, `ON DELETE SET NULL` for `"Deleted User"` attribution, and immutable attempt-time snapshot fields (`11` tables on `Base.metadata`; `alembic heads` -> `20261230_0002 (head)`; full offline PostgreSQL upgrade SQL rendered; `GET /health` verified `200` `{"status":"ok"}` via in-process ASGI).
- **Verified Git Details:**
  - **Branch:** `master`
  - **Remote:** `origin/master` (Push successful)
  - **Commit:** `d43f130` (`d43f1302e9d7d2b3d7d3aaf481ec3902957496c7`, `2026-12-31`; tracking closure `a53aee4`)
  - **Commit Message:** `feat(backend): add quiz, question, attempt, and response models (Task 4.5)`
  - **Committed Scope:** 3 files changed, 450 insertions(+)

---

## Closed Task (Task 4.4)

**Phase 4 — Task 4.4: Users, materials, processing jobs and source-reference tables** is **Completed**.

- **Delivered scope:** Created 7 SQLAlchemy 2.x models across `backend/app/db/models/{user,workspace,material,job,__init__}.py` (`users`, `workspaces`, `workspace_members`, `materials`, `material_source_assets`, `source_references`, `processing_jobs`), exported via `app.db.models` and `Base`, wired `migrations/env.py`, and added initial Alembic revision `backend/migrations/versions/20261230_0001_task_4_4_core_tables.py` (`alembic heads` -> `20261230_0001 (head)`, offline PostgreSQL SQL rendered, `GET /health` verified `200` `{"status":"ok"}` via in-process ASGI). No `pgvector` dimension locked; no live DB connection run (`OQ-03` open).
- **Verified Git Details:**
  - **Branch:** `master`
  - **Remote:** `origin/master` (Push successful)
  - **Commit:** `e1ed080` (`e1ed080bb7b8f452d593b65a25ddf9a8fc7fe6e9`, `2026-12-30`; tracking closure `174be48`)
  - **Commit Message:** `feat(backend): add core users, workspace, material, and job models (Task 4.4)`
  - **Committed Scope:** 8 files changed, 712 insertions(+), 1 deletion(-)

---

## Closed Task (Task 4.3)

**Phase 4 — Task 4.3: Configure database and migration workflow** is **Completed**.

- **Delivered scope:** Created `backend/app/db/base.py` (`Base`), `backend/app/db/session.py` (lazy `get_engine()`, `get_session_factory()`, `get_db()` raising safe `RuntimeError` when `DATABASE_URL` is unset), exported `Base` in `backend/app/db/__init__.py`, added `backend/alembic.ini`, `backend/migrations/env.py` (wired to `Base.metadata` and `get_settings().database_url`), `script.py.mako`, `versions/.gitkeep`, and updated `backend/requirements.txt` (`sqlalchemy 2.1.10`, `alembic 1.20.1`, `psycopg[binary] 3.3.11`). Verified imports, `GET /health` (`200`, `{"status":"ok"}`) via in-process ASGI, and `alembic heads` (`0`). No live DB connection or migrations run yet (`OQ-03` open).
- **Verified Git Details:**
  - **Branch:** `master`
  - **Remote:** `origin/master` (Push successful)
  - **Commit:** `d0f7f1c` (`d0f7f1cb71abd5c5954ffa282bf94de1b537b3be`, `2026-12-30`; tracking closure `7c00e40`)
  - **Commit Message:** `feat(backend): configure SQLAlchemy engine and Alembic migrations (Task 4.3)`
  - **Committed Scope:** 8 files changed, 199 insertions(+)

---

## Closed Task (Task 4.2)

**Phase 4 — Task 4.2: Backend modules and configuration structure** is **Completed**.

- **Delivered scope:** Created subpackage markers (`backend/app/api/__init__.py`, `core/__init__.py`, `db/__init__.py`, `services/__init__.py`), frozen `Settings` dataclass & `get_settings()` in `backend/app/core/config.py`, wired `Settings` (`title`, `version`) into `backend/app/main.py`, and added non-secret `backend/.env.example` (zero new external dependencies). Verified imports and `GET /health` (`200`, `{"status":"ok"}`) via in-process ASGI check.
- **Verified Git Details:**
  - **Branch:** `master`
  - **Remote:** `origin/master` (Push successful)
  - **Commit:** `b7608de` (`b7608de0797fa002baec4b4a69a73c759f338305`, `2026-12-27`; tracking closure `6c6f42d`)
  - **Commit Message:** `feat(backend): add module layout and env config (Task 4.2)`
  - **Committed Scope:** 7 files changed, 42 insertions(+), 1 deletion(-)

---

## Closed Task (Task 4.1)

**Phase 4 — Task 4.1: Python virtual environment and FastAPI service** is **Completed**.

- **Delivered scope:** Created root `.gitignore` (`backend/.venv/`, `__pycache__/`, `*.pyc`, `.env`), `backend/requirements.txt` (`fastapi`, `uvicorn`), `backend/app/__init__.py`, and `backend/app/main.py` (`GET /health` -> `{"status": "ok"}`). Created gitignored `backend/.venv/` with Python `3.13.5`, `fastapi 0.168.5`, `uvicorn 0.58.0`. Verified `GET /health` (`200`, `{"status":"ok"}`) via in-process ASGI check; live loopback probe hit `WinError 10061` inside the sandbox and remains pending local re-verification.
- **Verified Git Details:**
  - **Branch:** `master`
  - **Remote:** `origin/master` (Push successful)
  - **Commit:** `9a0642b` (`9a0642bdb8bc3ed3b65afa1183d9d2202fc18c23`, `2026-12-27`; tracking closure `cc3b9c8`)
  - **Commit Message:** `feat(backend): scaffold Python venv and FastAPI service (Task 4.1)`
  - **Committed Scope:** 4 files changed, 22 insertions(+)

---

## Closed Task (Task 3.8 — Phase 3 Exit Gate)

**Phase 3 — Task 3.8: Phase 3 Build Check, Responsive QA & Exit Gate** (and **Phase 3 overall, `8/8`**) is **Completed** *(live browser QA deferred/pending manual verification)*.

- **Delivered scope:** Read-only build check & code audit (`0` raw hexes outside `tokens.css`; `dark-hc` `#ff8760` hover verified `8.89:1` AAA) plus 4 low-risk cleanup fixes: deleted unused `frontend/src/index.css`, moved `.gy-standalone-main` from `layouts.css` into `base.css`, replaced `filter: brightness(0.96)` on `.gy-btn--destructive:hover` with semantic error-color inversion (`6.67:1`–`11.02:1`), and added unmount focus-restore cleanup (`openerRef.current?.isConnected`) to `Modal`, `ConfirmDialog`, `Drawer`, and `BottomSheet` (zero new npm packages; `prettier --check`, `eslint`, and `tsc -b && vite build` passed).
- **Verified Git Details:**
  - **Branch:** `master`
  - **Remote:** `origin/master` (Push successful)
  - **Commit:** `eb09adc` (`2026-12-26`; tracking closure `a57393c`)
  - **Commit Message:** `fix(frontend): complete Task 3.8 low-risk cleanup fixes`
  - **Committed Scope:** 6 files changed, 56 insertions(+), 61 deletions(-)

---

## Closed Task (Task 3.7)

**Phase 3 — Task 3.7: Core App Screens w/ Mock Data** is **Completed**.

- **Delivered scope:** Created `frontend/src/data/mockAppData.ts` and core app screens (`DashboardPage.tsx`, `WorkspacesPage.tsx`, `PracticePage.tsx`, `RevisionPage.tsx`, `InsightsPages.tsx`, `SettingsPage.tsx`), appended semantic `gy-app-*`/`gy-ws-*` rules to `pages.css`, and wired all 8 authenticated routes in `AppRoutes.tsx` inside `<AppShell>` using typed mock data only (zero new npm packages; zero raw hexes; `prettier --check`, `eslint`, and `tsc -b && vite build` passed).
- **Verified Git Details:**
  - **Branch:** `master`
  - **Remote:** `origin/master` (Push successful)
  - **Commit:** `86e97ae` (`2026-12-25`; tracking closure `6825421`)
  - **Commit Message:** `feat(frontend): add core app screens with mock data (Task 3.7)`
  - **Committed Scope:** 10 files changed, 2178 insertions(+), 85 deletions(-)

---

## Closed Task (Task 3.6)

**Phase 3 — Task 3.6: Landing, Auth & Onboarding Screens** is **Completed**.

- **Delivered scope:** Created `frontend/src/pages/` (`pages.css`, `LandingPage.tsx`, `AuthPages.tsx`, `OnboardingPage.tsx`, `index.ts`) and wired `/`, `/login`, `/signup`, `/verify-email`, `/forgot-password`, `/reset-password`, and `/onboarding` in `AppRoutes.tsx` with unchecked consent defaults (**`ai_training_opt_in = false`**, **`leaderboard_opt_in = false`**), `WCAG 3.3.8` paste-friendly inputs, non-enumerating errors/confirmations, 45s resend cooldown stub, and live theme/text-scale onboarding preview (zero new npm packages; zero raw hexes in `pages/`; `prettier --check`, `eslint`, and `tsc -b && vite build` passed).
- **Verified Git Details:**
  - **Branch:** `master`
  - **Remote:** `origin/master` (Push successful)
  - **Commit:** `011b533` (`2026-12-25`; tracking closure `c1998db`)
  - **Commit Message:** `feat(frontend): add landing, auth, and onboarding screens (Task 3.6)`
  - **Committed Scope:** 6 files changed, 3051 insertions(+), 33 deletions(-)

---

## Closed Task (Task 3.5)

**Phase 3 — Task 3.5: App Shell & Responsive Navigation** is **Completed**.

- **Delivered scope:** Created `frontend/src/layouts/AppShell.tsx` & `layouts.css` (skip-to-main link, sticky header w/ `44×44px` hit targets, search modal stub, Theme/Text-Size controls, conditional offline sub-banner, `bp.md` `64px` Icon Rail, `bp.lg+` `240px` collapsible Sidebar, focus-trapped mobile `Drawer`, and distraction-free `variant="exam"` per `MVP-053`); removed temporary global `main` rule in `base.css`; wired authenticated routes in `AppRoutes.tsx` (zero new npm packages). `prettier --check`, `eslint`, and `tsc -b && vite build` passed.
- **Verified Git Details:**
  - **Branch:** `master`
  - **Remote:** `origin/master` (Push successful)
  - **Commit:** `9fd80a5` (`2026-12-24`; tracking closure `05b5776`)
  - **Commit Message:** `feat(frontend): add app shell and responsive navigation (Task 3.5)`
  - **Committed Scope:** 4 files changed, 773 insertions(+), 33 deletions(-)

---

## Closed Task (Task 3.4)

**Phase 3 — Task 3.4: Reusable UI Components** is **Completed**.

- **Delivered scope:** Created 12 modular files under `frontend/src/components/` (`Button`, `Input`/`TextArea`, `StudyCard`, `Modal`/`ConfirmDialog` w/ `Cancel` default focus, `Drawer`/`BottomSheet` w/ `85vh`/`92vh` caps, `ProvenanceBadge`, `AiContextPill`, `CitationChip`, `JobTracker`, `LowConfidenceBanner`, `components.css`, `index.ts`) using Task 3.2 semantic tokens only (incl. `--accent-on-bg`; zero new npm packages). `prettier --check`, `eslint`, and `tsc -b && vite build` passed.
- **Verified Git Details:**
  - **Branch:** `master`
  - **Remote:** `origin/master` (Push successful)
  - **Commit:** `50caf9c` (`2026-12-24`; tracking closure `9bd37d3`)
  - **Commit Message:** `feat(frontend): add reusable UI component library (Task 3.4)`
  - **Committed Scope:** 12 files changed, 1364 insertions(+)

---

## Closed Task (Task 3.3)

**Phase 3 — Task 3.3: Routing, Placeholder API Client & App State** is **Completed**.

- **Delivered scope:** Installed `react-router-dom` (`^7.18.8`, `0` vulnerabilities); added `PreferencesContext.tsx`, `useOnlineStatus.ts`, `api/types.ts`, `api/client.ts` (`request_id` error normalization), and `routes/AppRoutes.tsx` (15 approved routes + `*` fallback); updated `main.tsx` and `App.tsx`. `prettier --check`, `eslint`, and `tsc -b && vite build` passed.
- **Verified Git Details:**
  - **Branch:** `master`
  - **Remote:** `origin/master` (Push successful)
  - **Commit:** `8259b86` (`2026-12-24`; tracking closure `14799f4`)
  - **Commit Message:** `feat(frontend): add routing, mock API client, and app state (Task 3.3)`
  - **Committed Scope:** 9 files changed, 401 insertions(+), 11 deletions(-)

---

## Closed Task (Task 3.2)

**Phase 3 — Task 3.2: Design Tokens, Fonts & 4-Theme CSS** is **Completed**.

- **Delivered scope:** Created `frontend/src/styles/tokens.css` (core palette, type/spacing/radius/motion/bp scales, `0.90×`–`1.30×` text scaling, 4 themes incl. `--accent-on-bg`) and `frontend/src/styles/base.css` (`100dvh`, safe-area, `16px+` mobile inputs, `:lang(hi)`, `:focus-visible`, `prefers-reduced-motion`); updated `frontend/src/main.tsx`. `prettier --check`, `eslint`, and `tsc -b && vite build` passed.
- **Verified Git Details:**
  - **Branch:** `master`
  - **Remote:** `origin/master` (Push successful)
  - **Commit:** `728f7d0` (`2026-12-24`; tracking closure `d8ae040`)
  - **Commit Message:** `feat(frontend): add design tokens, fonts, and 4-theme CSS (Task 3.2)`
  - **Committed Scope:** 3 files changed, 508 insertions(+), 1 deletion(-)

---

## Closed Task (Task 3.1)

**Phase 3 — Task 3.1: Frontend Scaffolding & Tooling** is **Completed**.

- **Delivered scope:** Lightweight React (`^19.3.1`) + Vite (`^8.4.6`) + TypeScript (`^6.0.3`) app in `frontend/` with ESLint (`^10.17.0`), Prettier (`^3.10.3`), `frontend/.gitignore`, `frontend/.env.example`, and minimal `Gyaani (ज्ञानी)` `<main>` view (`eslint`, `prettier --check`, `tsc -b && vite build` passed; `0` vulnerabilities).
- **Verified Git Details:**
  - **Branch:** `master`
  - **Remote:** `origin/master` (Push successful)
  - **Commit:** `766b194` (`2026-12-24`; tracking closure `e821ec6`)
  - **Commit Message:** `feat(frontend): scaffold React, Vite, and TypeScript tooling (Task 3.1)`
  - **Committed Scope:** 16 files changed, 3059 insertions(+)

---

## Closed Task (Task 2.11 — Phase 2 Exit Gate)

**Phase 2 — Task 2.11: Review and approve key screens** is **Completed**. **Phase 2 (`Tasks 2.1–2.11`)** is now **Completed**.

- **Approved deliverable:** [PHASE_2_UI_UX_REVIEW_AND_APPROVAL.md](file:///d:/Project/gyaani/PHASE_2_UI_UX_REVIEW_AND_APPROVAL.md) (`v0.1.0`), reviewed and formally approved by **Aditya Kumar Singh** on **`2026-12-23`** (`P2-EXIT-01`–`12` passed).
- **Approved coverage:** Consolidates **Tasks 2.1–2.10** (`0739a00`/`9db06eb` through `43aab9a`/closure `e4988e7`), Key Screens Cross-Audit Matrix across all core screens, 8 verified cross-document findings (incl. required Phase 3 **`accent.onBg`** Dark-mode button ink `#171717` on `#F25623`, `5.23:1` AA vs. failing `text.primary` `#F3EDDA` at `2.93:1`), 4 non-blocking secondary-route refinement notes (`/settings`, `/history`, collab chrome, `/timer`), and preserved open/deferred items.
- **Verified Git Details:**
  - **Branch:** `master`
  - **Remote:** `origin/master` (Push successful)
  - **Commit:** `4b4dfad` (`2026-12-23`; tracking closure `b10b8eb`, `2026-12-24`)
  - **Commit Message:** `docs: approve Task 2.11 Phase 2 UI/UX review and sign-off`
  - **Committed Scope:** 6 files changed, 284 insertions, 21 deletions

---

## Closed Task (Task 2.10)

**Phase 2 — Task 2.10: Responsive tablet and mobile layouts** is **Completed**.

- **Approved deliverable:** [RESPONSIVE_TABLET_AND_MOBILE_LAYOUTS.md](file:///d:/Project/gyaani/RESPONSIVE_TABLET_AND_MOBILE_LAYOUTS.md) (`v0.1.0`), reviewed and approved by **Aditya Kumar Singh** on **`2026-12-23`** (`RM-AC-01`–`08` passed).
- **Approved coverage:** Unified Master Breakpoint & Persistent Shell Matrix (`bp.xs`–`bp.2xl`, mobile focus-trapped Drawer, tablet collapsible Icon Rail `64px–72px`, desktop expanded Sidebar `240px–264px`, sticky header `44×44px` hit targets, Exam Sim exception `MVP-053`), Cross-Screen Responsive Matrix across Tasks 2.4–2.9, 4 high-complexity ASCII transition wireframes (Split-Pane Reader `Study Kit | Source`, Ask AI `max 92vh` sheet → `420px` drawer → docked panel, Quiz Palette Bottom Sheet / inline strip, Analytics `Chart | Table` & Planner `Goals | Schedule | Sync` mobile tabs w/ contained scroll wrappers), touch/zoom/orientation/virtual-keyboard/bilingual reflow rules (`44×44px`, `320px`/`400%` reflow `WCAG 1.4.10`, `16px` mobile input font, `1.65–1.75` Devanagari + LaTeX LH), slim mobile offline sub-banner (`client_event_id`), `prefers-reduced-motion: reduce`, 4-theme parity via Task 2.2 tokens only, and preserved open items (`TU-OQ-02`–`10`, `OQ-07`, `OQ-08`, `OQ-10`, `OQ-14`, `MVP-UNR-08`, `MVP-UNR-09`, `AI-OQ-02`–`04`).
- **Verified Git Details:**
  - **Branch:** `master`
  - **Remote:** `origin/master` (Push successful)
  - **Commit:** `43aab9a` (`2026-12-23`; tracking closure `e4988e7`)
  - **Commit Message:** `docs: approve Task 2.10 responsive tablet and mobile layouts`
  - **Committed Scope:** 6 files changed, 375 insertions, 20 deletions

---

## Closed Task (Task 2.9)

**Phase 2 — Task 2.9: Analytics, goals and revision screens** is **Completed**.

- **Approved deliverable:** [ANALYTICS_GOALS_AND_REVISION_DESIGN.md](file:///d:/Project/gyaani/ANALYTICS_GOALS_AND_REVISION_DESIGN.md) (`v0.1.0`), reviewed and approved by **Aditya Kumar Singh** on **`2026-12-23`** (`AG-AC-01`–`08` passed).
- **Approved coverage:** `/analytics` (strictly private `Self` Preparation Score w/ neutral `"Not enough data yet"`, no-guarantee disclaimer `APR-002`, `"How calculated?"`, private cross-workspace `CANONICAL_TOPIC_MASTERY`, quiz history provenance filters `MVP-052`, study-time trends w/ `TU-OQ-02` open, color-blind-safe charts + accessible data-table fallback), `/planner` (multi-goal tracking `MVP-026` w/ `TU-OQ-08` open, Conflict Detection & User Approval `MVP-043` w/ `Reject / Keep Mine` default focus, two-way Google Calendar sync panel w/ `(calendar_connection_id, idempotency_key)`, `Disconnect` `Cancel`-default confirm, offline honesty), `/revision` queue overview & calm gamification (due-today/upcoming/overdue queue linking to Task 2.8 Flip-Card player, `Manual` vs. `AI-Recommended` `MVP-023` + *"Why recommended"*, reminder prefs w/ `OQ-08` open, opt-in/hideable Streak/Goal/Leaderboard `leaderboard_opt_in = false` default, zero panic copy, `MVP-UNR-09` open), 4 key states (Empty, Skeleton, Offline/Pending Sync `client_event_id`, Error `request_id`), Task 2.2 tokens & Task 2.3 components, `320px`/`400%` reflow, `44×44px` touch floor, 4-theme parity, and preserved open items (`TU-OQ-02`, `TU-OQ-03`, `TU-OQ-07`, `TU-OQ-08`, `TU-OQ-09`, `TU-OQ-10`, `OQ-07`, `OQ-08`, `OQ-10`, `OQ-14`, `MVP-UNR-08`, `MVP-UNR-09`).
- **Verified Git Details:**
  - **Branch:** `master`
  - **Remote:** `origin/master` (Push successful)
  - **Commit:** `340f60b` (`2026-12-23`; tracking closure `1f6e045`)
  - **Commit Message:** `docs: approve Task 2.9 analytics, goals and revision design`
  - **Committed Scope:** 6 files changed, 490 insertions, 21 deletions

---

## Closed Task (Task 2.8)

**Phase 2 — Task 2.8: Quiz, flashcard and Ask AI interfaces** is **Completed**.

- **Approved deliverable:** [QUIZ_FLASHCARD_AND_ASK_AI_DESIGN.md](file:///d:/Project/gyaani/QUIZ_FLASHCARD_AND_ASK_AI_DESIGN.md) (`v0.1.0`), reviewed and approved by **Aditya Kumar Singh** on **`2026-12-23`** (`QF-AC-01`–`08` passed).
- **Approved coverage:** `/practice` (generator/picker, Question Bank filters `MVP-034`, strict `Verified PYQ` / `AI-Generated` / `Student-Created` separation `MVP-052`, active quiz + Question Palette, 5-part wrong-answer feedback `MVP-033`, calm Exam Simulation `MVP-053`), `/revision` (deck browser w/ `Manual` vs. `AI-Recommended` `MVP-023` & offline badge, reduced-motion Flip-Card w/ LaTeX/Devanagari/`chunk_id`/`"Deleted User"`, `44–48px` recall rating bar w/ `OQ-08` open), Ask AI & Doubt Solver (desktop side drawer / mobile sheet, `MEM-004` Private vs. Shared Group AI pill, 5 teaching modes + `EN`/`HI`, validated `chunk_id` citations, honest `"Not enough information in your materials"` fallback `AI-OQ-03`, max 1 YT/chat, image/HWR Doubt Solver strip w/ `AI-OQ-02`), 4 key states (Empty, Job Tracker, Offline/Cached `client_event_id`, Error `request_id`), Task 2.2 tokens & Task 2.3 components, `320px`/`400%` reflow, `44×44px` touch floor, input-safe keyboard shortcuts, 4-theme parity, and preserved open items (`TU-OQ-03`, `TU-OQ-04`, `TU-OQ-05`, `TU-OQ-07`, `TU-OQ-09`, `TU-OQ-10`, `OQ-07`, `OQ-08`, `OQ-10`, `MVP-UNR-08`, `MVP-UNR-09`, `AI-OQ-02`, `AI-OQ-03`, `AI-OQ-04`).
- **Verified Git Details:**
  - **Branch:** `master`
  - **Remote:** `origin/master` (Push successful)
  - **Commit:** `879ecca` (`2026-12-23`; tracking closure `f42ee22`)
  - **Commit Message:** `docs: approve Task 2.8 quiz, flashcard and Ask AI design`
  - **Committed Scope:** 6 files changed, 554 insertions, 21 deletions

---

## Closed Task (Task 2.7)

**Phase 2 — Task 2.7: Learning workspace and material library** is **Completed**.

- **Approved deliverable:** [WORKSPACE_AND_MATERIAL_LIBRARY_DESIGN.md](file:///d:/Project/gyaani/WORKSPACE_AND_MATERIAL_LIBRARY_DESIGN.md) (`v0.1.0`), reviewed and approved by **Aditya Kumar Singh** on **`2026-12-23`** (`WL-AC-01`–`08` passed).
- **Approved coverage:** `/workspaces` library (Personal vs. Shared Group, nested folders `MVP-050`, search/filter/sort, `Grid | List`, explicit pagination, RBAC + separate `can_comment`, `"Deleted User"`, `MVP-041` non-cascade delete), Upload & Ingestion Modal (`.pdf`/`.pptx`/`.docx`/notes/OCR/HWR, max 1 YT/chat, audio/video rejection `MVP-008`, mandatory retain-vs-delete radio `PDR-002`), Split-Pane Material Reader & Editable Study-Kit View (5 modes, 9 visuals, `chunk_id` citations, OCR caution banner, Version History drawer, Private vs. Shared AI `MEM-004`), 4 key states (Empty, Job Tracker, Offline, Error `request_id`), Task 2.2 tokens & Task 2.3 components, `320px`/`400%` reflow, `44×44px` touch floor, 4-theme parity, and preserved open items (`TU-OQ-07`, `TU-OQ-09`, `OQ-10`/`MVP-UNR-08`, `OQ-13`/`MVP-UNR-04`, `AI-OQ-02`, `MVP-UNR-05`, `OQ-06`/`MVP-UNR-13`, `TU-OQ-10`).
- **Verified Git Details:**
  - **Branch:** `master`
  - **Remote:** `origin/master` (Push successful)
  - **Commit:** `c25d5b0` (`2026-12-23`; tracking closure `f97240a`)
  - **Commit Message:** `docs: approve Task 2.7 workspace and material library design`
  - **Committed Scope:** 6 files changed, 490 insertions, 21 deletions

---

## Closed Task (Task 2.6)

**Phase 2 — Task 2.6: Dashboard & Navigation Shell** is **Completed**.

- **Approved deliverable:** [DASHBOARD_AND_NAVIGATION_DESIGN.md](file:///d:/Project/gyaani/DASHBOARD_AND_NAVIGATION_DESIGN.md) (`v0.1.0`), reviewed and approved by **Aditya Kumar Singh** on **`2026-12-23`** (`DB-AC-01`–`08` passed).
- **Approved coverage:** Global App Navigation Shell (collapsible desktop sidebar/rail, top header, focus-trapped mobile drawer), desktop 12-col & mobile `/dashboard` wireframes, all 8 widgets `(a)`–`(h)` incl. keyboard Customize mode, neutral `"Not enough data yet"` Preparation Score, hideable `25/5` Study Timer, calm opt-in/hideable Streak/Goal/Leaderboard (`leaderboard_opt_in = false` default), 3 cohort profiles (`MVP-042`, `TU-OQ-10` assumptions), 4 key states (Empty, Skeleton, Offline, Error `request_id`), Task 2.2 semantic token & Task 2.3 component mapping, `320px`/`400%` reflow, `44×44px` touch floor, 4-theme parity, and preserved open items (`TU-OQ-07`, `TU-OQ-09`, `OQ-10`/`MVP-UNR-08`, `TU-OQ-03`/`OQ-07`/`MVP-UNR-09`, `TU-OQ-10`, `OQ-09`/`MVP-UNR-15`).
- **Verified Git Details:**
  - **Branch:** `master`
  - **Remote:** `origin/master` (Push successful)
  - **Commit:** `3392a98` (`2026-12-23`; tracking closure `2d5b2dd`)
  - **Commit Message:** `docs: approve Task 2.6 dashboard and navigation design`
  - **Committed Scope:** 6 files changed, 519 insertions, 21 deletions

---

## Closed Task (Task 2.5)

**Phase 2 — Task 2.5: Authentication & Onboarding screens** is **Completed**.

- **Approved deliverable:** [AUTH_AND_ONBOARDING_DESIGN.md](file:///d:/Project/gyaani/AUTH_AND_ONBOARDING_DESIGN.md) (`v0.1.0`), reviewed and approved by **Aditya Kumar Singh** on **`2026-12-23`** (`AO-AC-01`–`08` passed).
- **Approved coverage:** Shared calm Auth Shell, provider-neutral Google OAuth + Email/Password flows, desktop & mobile ASCII wireframes for all 5 screens (`/signup`, `/login`, `/verify-email`, `/forgot-password` + `/reset-password`, skippable 3-step `/onboarding`), non-enumerating errors, unchecked consent defaults (`ai_training_opt_in = false`, `leaderboard_opt_in = false`), Task 2.2 semantic token & Task 2.3 component mapping, `320px`/`400%` zoom reflow, `44×44px` minimum touch floor, `WCAG 3.3.8` paste-friendly inputs, 4-theme parity, and preserved open items (`OQ-02`, `SEC-OQ-03`, `TU-OQ-06`, `OQ-10`/`MVP-UNR-08`, `TU-OQ-09`, `TU-OQ-10`).
- **Verified Git Details:**
  - **Branch:** `master`
  - **Remote:** `origin/master` (Push successful)
  - **Commit:** `1f1d580` (`2026-12-23`; tracking closure `06111e0`)
  - **Commit Message:** `docs: approve Task 2.5 auth and onboarding design`
  - **Committed Scope:** 6 files changed, 632 insertions, 21 deletions

---

## Closed Task (Task 2.4)

**Phase 2 — Task 2.4: Design landing page** is **Completed**.

- **Approved deliverable:** [LANDING_PAGE_DESIGN.md](file:///d:/Project/gyaani/LANDING_PAGE_DESIGN.md) (`v0.1.0`), reviewed and approved by **Aditya Kumar Singh** on **`2026-12-23`** (`LP-AC-01`–`08` passed).
- **Approved coverage:** Documentation-only desktop & mobile ASCII wireframes and content specs for all 6 sections (Sticky Top Nav Bar, Hero, Problem → Solution & How It Works, Core Feature Highlights, Trust/Privacy/Free-First/Accessibility band, FAQ Accordion & Footer), honest anti-hype positioning guardrails, Task 2.2 semantic token & Task 2.3 reusable component mapping, `320px`/`400%` zoom reflow, `44×44px` minimum touch floor, 4-theme parity, and preserved open items (`TU-OQ-07`, `TU-OQ-09`, `OQ-10`/`MVP-UNR-08`, `OQ-06`/`MVP-UNR-13`, `TU-OQ-06`, `TU-OQ-10`).
- **Verified Git Details:**
  - **Branch:** `master`
  - **Remote:** `origin/master` (Push successful)
  - **Commit:** `72c17f0` (`2026-12-23`; tracking closure `8def64a`)
  - **Commit Message:** `docs: approve Task 2.4 landing page design`
  - **Committed Scope:** 6 files changed, 721 insertions, 25 deletions

---

## Closed Task (Task 2.3)

**Phase 2 — Task 2.3: Design reusable UI components and interaction patterns** is **Completed**.

- **Approved deliverable:** [UI_COMPONENTS_AND_INTERACTION_PATTERNS.md](file:///d:/Project/gyaani/UI_COMPONENTS_AND_INTERACTION_PATTERNS.md) (`v0.1.0`), reviewed and approved by **Aditya Kumar Singh** on **`2026-12-22`** (`UC-AC-01`–`08` passed).
- **Approved coverage:** Core form/action controls, max 2-level Study Card, overlays & Global App Shell primitives, provenance & Private/Shared AI badges, `chunk_id` citation chips, 5-mode selector, 9-format visual container, canonical job tracker, Low-Confidence/Insufficient-Context Banner, quiz/flashcard/timer/prep-score/calm-gamification patterns, and keyboard/ARIA/4-theme/reflow rules (referencing Task 2.2 semantic tokens only).
- **Verified Git Details:**
  - **Branch:** `master`
  - **Remote:** `origin/master` (Push successful)
  - **Commit:** `49c31e7` (`2026-12-22`; tracking closure `a896b1b`)
  - **Commit Message:** `docs: approve Task 2.3 UI components and interaction patterns`
  - **Committed Scope:** 6 files changed, 364 insertions, 21 deletions

---

## Closed Task (Task 2.2)

**Phase 2 — Task 2.2: Define typography, spacing, color and responsive rules** is **Completed**.

- **Approved deliverable:** [DESIGN_SYSTEM_TOKENS_AND_RULES.md](file:///d:/Project/gyaani/DESIGN_SYSTEM_TOKENS_AND_RULES.md) (`v0.1.0`), reviewed and approved by **Aditya Kumar Singh** on **`2026-12-22`** (`DS-AC-01`–`08` passed).
- **Approved coverage:** Typography (`Inter`/`Noto Sans` + `Noto Sans Devanagari` + `JetBrains Mono` + KaTeX math fonts, `display`–`code` scale, Devanagari/LaTeX line heights, `0.90×`–`1.30×` text scaling), `4px`/`8px` spacing & 4/8/12-col grid, verified WCAG 2.1 tokens across Light/Dark/Light HC/Dark HC (`#AD320B`, `#C8C1AE`, `#FF7E52`, AAA-targeted HC pairs; `MVP-UNR-14` baseline), breakpoints (`bp.xs`–`bp.2xl`), `44×44px` touch targets, density tiers, calm reduced motion, focus visibility, and Light-safe PDF parity.
- **Verified Git Details:**
  - **Branch:** `master`
  - **Remote:** `origin/master` (Push successful)
  - **Commit:** `731fc46` (`2026-12-22`; tracking closure `41013ad`)
  - **Commit Message:** `docs: approve Task 2.2 design system tokens and rules`
  - **Committed Scope:** 6 files changed, 442 insertions, 21 deletions

---

## Closed Task (Task 2.1)

**Phase 2 — Task 2.1: Finalize Gyaani brand guidelines and visual direction** is **Completed**.

- **Approved deliverable:** [BRAND_GUIDELINES_AND_VISUAL_DIRECTION.md](file:///d:/Project/gyaani/BRAND_GUIDELINES_AND_VISUAL_DIRECTION.md) (`v0.1.0`), reviewed and approved by **Aditya Kumar Singh** on **`2026-12-22`** (`BG-AC-01`–`09` passed).
- **Approved coverage:** Core palette (`#F3EDDA`, `#171717`, `#F25623`, `#4D4D4D`), verified WCAG 2.1 contrast guardrails (`#F25623` on `#F3EDDA` = `2.93:1`, `#FFFFFF` on `#F25623` = `3.43:1`, `#171717` on `#F25623` = `5.23:1`, `#4D4D4D` on `#171717` = `2.12:1`), Light/Dark/High-Contrast directions, bilingual `Gyaani` / `ज्ञानी` wordmark & iconography direction (no SVG assets yet), all 5 teaching modes, all 9 visual formats, calm opt-in/hideable gamification, and preserved open items (`TU-OQ-07`, `TU-OQ-09`, `OQ-10`, `MVP-UNR-08`, `MVP-UNR-14`).
- **Verified Git Details:**
  - **Branch:** `master`
  - **Remote:** `origin/master` (Push successful)
  - **Commit:** `0739a00` (`2026-12-22`; tracking closure `9db06eb`)
  - **Commit Message:** `docs: approve Task 2.1 brand guidelines and visual direction`
  - **Committed Scope:** 6 files changed, 390 insertions, 26 deletions

---

## Closed Task (Task 1.10 — Phase 1 Completed)

**Task 1.10 — Phase 1 Technical Decisions & Approval Package** is **Completed**. **Phase 1 (Tasks 1.1–1.10)** is now **Completed**.

- **Approved deliverable:** [PHASE_1_TECHNICAL_DECISIONS_AND_APPROVAL.md](file:///d:/Project/gyaani/PHASE_1_TECHNICAL_DECISIONS_AND_APPROVAL.md) (`v0.1.0`), formally approved by **Aditya Kumar Singh** on **`2026-12-21`** as the Phase 1 exit gate (*Approved Product and Technical Blueprint*).
- **Approved coverage:** Consolidates **Tasks 1.1–1.9** across all **14 Phase 1 documents**, preserves every `Proposed`, `Open Question`, `Deferred`, and `Assumption` item intact, documents the cross-document consistency audit, and passes `P1-EXIT-01`–`12` (`P1-EXIT-12`: **Pass — Approved 2026-12-21**).
- **Phase 2 authorization:** Entry to **Phase 2: UI/UX & Design System** is authorized. All carried-forward open questions and spikes continue into Phases 2–13.
- **Verified Git Details:**
  - **Branch:** `master`
  - **Remote:** `origin/master` (Push successful)
  - **Commit:** `daa3ea8` (`2026-12-21`; tracking closure `1d27d42`)
  - **Commit Message:** `docs: approve Task 1.10 Phase 1 decisions and sign-off package`
  - **Committed Scope:** 6 files changed, 359 insertions, 24 deletions

---

## Closed Task (Task 1.9)

**Task 1.9 — Free-First AI Model & Inference Strategy** is **Completed**.

- **Approved deliverable:** [AI_MODEL_AND_INFERENCE_STRATEGY.md](file:///d:/Project/gyaani/AI_MODEL_AND_INFERENCE_STRATEGY.md) (`v0.1.0`), reviewed and approved as a **planning and evaluation strategy document** (not benchmarked results, verified live pricing, or guaranteed free-tier quotas).
- **Approved coverage:** **11 Day-One AI workloads** (`WL-01`–`WL-11`), all **5 finalized teaching modes**, API vs. local inference reconciled with **Windows 11 / 8 GB RAM / 512 GB SSD** (`NFR-008`), **4-tier routing** with **5 swappable backend adapters** + `MockAIAdapter`, separate **Gate A (no-training)** vs. **Gate B (data-retention)** privacy evaluation (`PDR-009`), **8 Phase 7 benchmark datasets** (`DS-01`–`DS-08`), **8 Phase 7 exit gates** (`GATE-AI-EVAL-01`–`08`), and new open questions (`AI-OQ-01`–`AI-OQ-05`).
- **Deferred boundary:** Actual LLM, multimodal Doubt Solver, grading, embedding, OCR, and HWR model/provider choices, live pricing/quota verification, runtime benchmarking, and Gate A/B contract verification remain **Deferred to Phase 7**; heavy local neural models remain deferred post-launch.
- **Verified Git Details:**
  - **Branch:** `master`
  - **Remote:** `origin/master` (Push successful)
  - **Commit:** `ffd051a` (`2026-12-21`; tracking closure `0d27646`)
  - **Commit Message:** `docs: approve Task 1.9 AI model and inference strategy and update tracking`
  - **Committed Scope:** 6 files changed, 403 insertions, 25 deletions

---

## Closed Task (Task 1.8)

**Task 1.8 — Technology Stack & Package Strategy** is **Completed**.

- **Approved deliverable:** [TECH_STACK_AND_PACKAGES.md](file:///d:/Project/gyaani/TECH_STACK_AND_PACKAGES.md) (`v0.1.0`), reviewed and approved as a **proposed planning and package-strategy document** (not installed/tested code or live-verified pricing).
- **Approved coverage:** Core engineering stack candidates across areas **`(a)`–`(h)`**, Windows 11 / 8 GB RAM / 512 GB SSD dev constraints, free-first cost realism, lockfile/pinning policy (`Pending Installation Verification (Phases 3–4)`), **5 pre-implementation spikes** (`SPK-01`–`SPK-05`), **7 Phase 3–4 verification gates** (`GATE-STACK-01`–`07`), `PyMuPDF` AGPLv3 vs. BSD `pypdf` license review flag, and `OQ-02` auth adapter options.
- **Deferred boundary:** Free-first LLM, multimodal, grading, embedding, OCR, and HWR model choices, vector dimension, API vs. local inference routing (`PyTorch`/`Hugging Face`), and provider data-retention vs. no-training evaluation (`OQ-01`, `MVP-UNR-02`–`03`) were carried into Task 1.9 / Phase 7.
- **Verified Git Details:**
  - **Branch:** `master`
  - **Remote:** `origin/master` (Push successful)
  - **Commit:** `f0f1c8f` (`2026-12-21`; tracking closure `71d6c47`)
  - **Commit Message:** `docs: approve Task 1.8 tech stack and package strategy and update tracking`
  - **Committed Scope:** 6 files changed, 426 insertions, 26 deletions

---

## Closed Task (Task 1.7)

**Task 1.7 — Security, Privacy & Threat Model Design** is **Completed**.

- **Approved deliverable:** [SECURITY_PRIVACY_AND_THREAT_MODEL.md](file:///d:/Project/gyaani/SECURITY_PRIVACY_AND_THREAT_MODEL.md) (`v0.1.0`), reviewed and approved as a security/privacy **design and requirements document** (not proof of implementation or security certification).
- **Approved coverage:** 9 threat categories (**61 threat IDs**), **21 asset groups** (`AST-01`–`AST-21`), **9 trust boundaries** (`TB-01`–`TB-09`), the approved **8-step account-deletion purge sequence**, **10 downstream verification gates** (`GATE-AUTH-01`–`GATE-LOG-01`), and new open questions (`SEC-OQ-01`–`SEC-OQ-06`) alongside carried-forward upstream open questions.
- **Technology boundary:** Task 1.7 remains technology-neutral. Concrete database, vector/search, auth, AI/OCR/HWR, queue/broker, KMS, logging, CRDT/OT, and PDF/diagram choices were carried into Task 1.8 / Task 1.9.
- **Verified Git Details:**
  - **Branch:** `master`
  - **Remote:** `origin/master` (Push successful)
  - **Commit:** `b83939f` (`2026-12-21`; tracking closure `c96aa12`)
  - **Commit Message:** `docs: approve Task 1.7 security, privacy and threat model and update tracking`
  - **Committed Scope:** 6 files changed, 643 insertions, 29 deletions

---

## Closed Task (Task 1.6)

**Task 1.6 — Database Schema and Relationships** is **Completed**.

- **Approved deliverable:** [DATABASE_SCHEMA_AND_RELATIONSHIPS.md](file:///d:/Project/gyaani/DATABASE_SCHEMA_AND_RELATIONSHIPS.md) (`v0.1.2`), independently reviewed and approved.
- **Approved policies:** Shared workspace contributions remain with the workspace; account-deletion attribution FKs use `ON DELETE SET NULL` and render as **“Deleted User”**; a sole-owner shared workspace must have ownership transferred or be deleted before account deletion. Account deletion follows the approved purge workflow and physically deletes the `USER` row. Approved logical refinements include canonical topic identity, strictly user-private canonical-topic mastery across workspaces, and lightweight flashcard revision history that preserves card IDs and revision schedules.
- **Technology boundary:** Task 1.6 remains technology-neutral. Database-engine/vendor and storage choices remain deferred to Task 1.8.
- **Verified Git Details:**
  - **Branch:** `master`
  - **Remote:** `origin/master` (Push successful)
  - **Commit:** `b6d715a` (`2026-12-20`; tracking closure `a3fc300`)
  - **Commit Message:** `docs: approve Task 1.6 logical database schema and update tracking`
  - **Committed Scope:** 6 files changed, 2,279 insertions, 23 deletions

---

## Closed Task (Task 1.5)

**Task 1.5 — Frontend, Backend & AI Communication Documentation** is **Completed**.

- **Deliverables:** [FRONTEND_BACKEND_AI_COMMUNICATION.md](file:///d:/Project/gyaani/FRONTEND_BACKEND_AI_COMMUNICATION.md) (`v0.1.1`) and consolidated root project tracking documents ([PROJECT_ROADMAP.md](file:///d:/Project/gyaani/PROJECT_ROADMAP.md), [PROJECT_CONTEXT.md](file:///d:/Project/gyaani/PROJECT_CONTEXT.md), [CURRENT_TASK.md](file:///d:/Project/gyaani/CURRENT_TASK.md), [CHANGELOG.md](file:///d:/Project/gyaani/CHANGELOG.md), [DECISIONS.md](file:///d:/Project/gyaani/DECISIONS.md)).
- **Verified Git Details:**
  - **Branch:** `master`
  - **Remote:** `origin` (Push successful)
  - **Commit:** `a7dbeff`
  - **Commit Message:** `docs: finalize Phase 1 communication contracts and tracking docs`
  - **Committed Scope:** 6 files committed, 1,690 insertions

---

## Git History Summary (`origin/master`)

- `adb43ba` — Phase 5, Task 5.2 (synced `test_api_and_schemas.py` counts to `24`/`25`/`48` + added `test_auth_foundation.py`; `39 passed in 8.94s`)
- `b870c58` — Phase 5, Task 5.1 (auth foundation: `core/security.py`, `schemas/auth.py` + `48` exports, `services/auth_service.py`, `6` `/api/v1/auth/*` `501` stubs, `24` `/api/v1` / `25` total paths, `GET /health` `200`, `SELF_CHECK: OK`)
- `1be92f1` — Phase 4, Task 4.9 (contract hardening, `44` schema exports, `validate_youtube_url`/`validate_options_for_type`, `PATH_BODY_ID_MISMATCH` `400` guards, `pytest-9.2.0` smoke suite `9 passed`)
- `af0593c` — Phase 4, Task 4.8 (`/api/v1/` router skeletons & service stubs wired to `get_db()` and `app.schemas`, `19` OpenAPI paths, `501 NOT_IMPLEMENTED`)
- `45c73c1` — Phase 4, Task 4.7 (`backend/app/schemas/` Pydantic v2 validation & serialization schemas, `38` symbols, `16`-model ORM alignment `0` mismatches)
- `2a6d53a` — Phase 4, Task 4.6 (`FlashcardDeck`, `Flashcard`, `FlashcardRevision`, `RevisionSchedule`, `LearningEvent` + Alembic `20261231_0003`)
- `d43f130` — Phase 4, Task 4.5 (`Quiz`, `Question`, `QuizAttempt`, `AttemptResponse` + Alembic `20261230_0002_task_4_5_quiz_tables.py`)
- `e1ed080` — Phase 4, Task 4.4 (7 SQLAlchemy 2.x core models + Alembic `20261230_0001_task_4_4_core_tables.py`)
- `d0f7f1c` — Phase 4, Task 4.3 (SQLAlchemy `2.1.10`, Alembic `1.20.1`, `psycopg[binary]` `3.3.11`, `db/base.py`, `db/session.py`, `migrations/env.py`)
- `b7608de` — Phase 4, Task 4.2 (`backend/app/` subpackages, `core/config.py`, wired `main.py`, `.env.example`, zero new deps)
- `9a0642b` — Phase 4, Task 4.1 (`backend/.venv` setup notes, `requirements.txt`, `app/main.py` `/health`, root `.gitignore`)
- `eb09adc` — Phase 3, Task 3.8 cleanup & Exit Gate (deleted `index.css`, moved `.gy-standalone-main`, destructive hover inversion, overlay unmount focus restore; Phase 3 `8/8` Completed)
- `86e97ae` — Phase 3, Task 3.7 (`mockAppData.ts` + 8 core app screens + `AppRoutes.tsx`, zero new packages)
- `011b533` — Phase 3, Task 3.6 (`frontend/src/pages/` Landing, Auth & Onboarding + wired `AppRoutes.tsx`, zero new packages)
- `9fd80a5` — Phase 3, Task 3.5 (`AppShell.tsx`, `layouts.css`, scoped `base.css`, wired `AppRoutes.tsx`)
- `50caf9c` — Phase 3, Task 3.4 (`frontend/src/components/` — reusable UI component library, zero new packages)
- `8259b86` — Phase 3, Task 3.3 (`react-router-dom ^7.18.8`, routes, mock API client w/ `request_id`, offline hook, `PreferencesContext`)
- `728f7d0` — Phase 3, Task 3.2 (`tokens.css`, `base.css`, `main.tsx` — 4-theme CSS & `accent.onBg`)
- `766b194` — Phase 3, Task 3.1 (`frontend/` React + Vite + TypeScript scaffold, ESLint, Prettier, `.gitignore`, `.env.example`)
- `32ef893` — Dev guardrails (workspace `ponytail` skills + `AGENTS.md`)
- `e0cf677` — Phase 3 approved 8-task breakdown (`Tasks 3.1–3.8`)
- `4b4dfad` — Phase 2, Task 2.11 (`PHASE_2_UI_UX_REVIEW_AND_APPROVAL.md` `v0.1.0` + project tracking updates; Phase 2 Completed)
- `43aab9a` — Phase 2, Task 2.10 (`RESPONSIVE_TABLET_AND_MOBILE_LAYOUTS.md` `v0.1.0` + project tracking updates)
- `340f60b` — Phase 2, Task 2.9 (`ANALYTICS_GOALS_AND_REVISION_DESIGN.md` `v0.1.0` + project tracking updates)
- `879ecca` — Phase 2, Task 2.8 (`QUIZ_FLASHCARD_AND_ASK_AI_DESIGN.md` `v0.1.0` + project tracking updates)
- `c25d5b0` — Phase 2, Task 2.7 (`WORKSPACE_AND_MATERIAL_LIBRARY_DESIGN.md` `v0.1.0` + project tracking updates)
- `3392a98` — Phase 2, Task 2.6 (`DASHBOARD_AND_NAVIGATION_DESIGN.md` `v0.1.0` + project tracking updates)
- `1f1d580` — Phase 2, Task 2.5 (`AUTH_AND_ONBOARDING_DESIGN.md` `v0.1.0` + project tracking updates)
- `72c17f0` — Phase 2, Task 2.4 (`LANDING_PAGE_DESIGN.md` `v0.1.0` + project tracking updates)
- `49c31e7` — Phase 2, Task 2.3 (`UI_COMPONENTS_AND_INTERACTION_PATTERNS.md` `v0.1.0` + project tracking updates)
- `731fc46` — Phase 2, Task 2.2 (`DESIGN_SYSTEM_TOKENS_AND_RULES.md` `v0.1.0` + project tracking updates)
- `0739a00` — Phase 2, Task 2.1 (`BRAND_GUIDELINES_AND_VISUAL_DIRECTION.md` `v0.1.0` + project tracking updates)
- `daa3ea8` — Task 1.10 (`PHASE_1_TECHNICAL_DECISIONS_AND_APPROVAL.md` `v0.1.0` + project tracking updates; Phase 1 Completed)
- `ffd051a` — Task 1.9 (`AI_MODEL_AND_INFERENCE_STRATEGY.md` `v0.1.0` + project tracking updates)
- `f0f1c8f` — Task 1.8 (`TECH_STACK_AND_PACKAGES.md` `v0.1.0` + project tracking updates)
- `b83939f` — Task 1.7 (`SECURITY_PRIVACY_AND_THREAT_MODEL.md` `v0.1.0` + project tracking updates)
- `b6d715a` — Task 1.6 (`DATABASE_SCHEMA_AND_RELATIONSHIPS.md` `v0.1.2` + project tracking updates)
- `a7dbeff` — Task 1.5 (`FRONTEND_BACKEND_AI_COMMUNICATION.md` `v0.1.1` + project tracking docs)
- `75be863` — Task 1.4 (`SYSTEM_ARCHITECTURE.md` `v0.1.2`)
- `03a3857` — Task 1.3 (`MVP_SCOPE.md` `v0.1.4`)
- `f04407b` — Task 1.2 (`TARGET_USERS_AND_PROBLEMS.md`, initial approved version)
- `d3fa05d` — Task 1.1 (`PRD.md` `v0.2.0`)
