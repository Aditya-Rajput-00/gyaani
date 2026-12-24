# Project Context: Gyaani (ज्ञानी)

**Tagline:** *Learn Smarter. Remember Better.*
**Last Updated:** 2026-12-24
**Current Phase:** Phase 3 — Project Foundation & Frontend (**In Progress**: Task 3.1 **Completed** (`766b194`); **Task 3.2 Not Started**)
**Current Status:** **Phase 1 (Tasks 1.1–1.10) is Completed** (`10/10`, `daa3ea8`, closure `1d27d42`). **Phase 2 (Tasks 2.1–2.11) is Completed** (`11/11`, `0739a00`/`9db06eb` through `43aab9a`/`e4988e7`, and `4b4dfad`, closure `b10b8eb`). **Phase 3** breakdown (`e0cf677`), dev guardrails (`32ef893`), and **Task 3.1** (`766b194`, `16 files changed, 3059 insertions(+)`) are pushed to `origin/master` (`1/8 Completed`). **Task 3.2** is **Not Started**.

This document is the central living reference for the **Gyaani** project, synthesized from the approved Phase 1 planning specifications and logical database schema:
- [PRD.md](file:///d:/Project/gyaani/PRD.md) (`v0.2.0`)
- [TARGET_USERS_AND_PROBLEMS.md](file:///d:/Project/gyaani/TARGET_USERS_AND_PROBLEMS.md) (Initial approved version)
- [MVP_SCOPE.md](file:///d:/Project/gyaani/MVP_SCOPE.md) (`v0.1.4`)
- [SYSTEM_ARCHITECTURE.md](file:///d:/Project/gyaani/SYSTEM_ARCHITECTURE.md) (`v0.1.2`)
- [FRONTEND_BACKEND_AI_COMMUNICATION.md](file:///d:/Project/gyaani/FRONTEND_BACKEND_AI_COMMUNICATION.md) (`v0.1.1`)
- [DATABASE_SCHEMA_AND_RELATIONSHIPS.md](file:///d:/Project/gyaani/DATABASE_SCHEMA_AND_RELATIONSHIPS.md) (`v0.1.2`, committed `b6d715a`)
- [SECURITY_PRIVACY_AND_THREAT_MODEL.md](file:///d:/Project/gyaani/SECURITY_PRIVACY_AND_THREAT_MODEL.md) (`v0.1.0`, committed `b83939f`)
- [TECH_STACK_AND_PACKAGES.md](file:///d:/Project/gyaani/TECH_STACK_AND_PACKAGES.md) (`v0.1.0`, committed `f0f1c8f`)
- [AI_MODEL_AND_INFERENCE_STRATEGY.md](file:///d:/Project/gyaani/AI_MODEL_AND_INFERENCE_STRATEGY.md) (`v0.1.0`, committed `ffd051a`)
- [PHASE_1_TECHNICAL_DECISIONS_AND_APPROVAL.md](file:///d:/Project/gyaani/PHASE_1_TECHNICAL_DECISIONS_AND_APPROVAL.md) (`v0.1.0`, approved `2026-12-21`, committed `daa3ea8`)
- [BRAND_GUIDELINES_AND_VISUAL_DIRECTION.md](file:///d:/Project/gyaani/BRAND_GUIDELINES_AND_VISUAL_DIRECTION.md) (`v0.1.0`, approved `2026-12-22`, committed `0739a00`)
- [DESIGN_SYSTEM_TOKENS_AND_RULES.md](file:///d:/Project/gyaani/DESIGN_SYSTEM_TOKENS_AND_RULES.md) (`v0.1.0`, approved `2026-12-22`, committed `731fc46`)
- [UI_COMPONENTS_AND_INTERACTION_PATTERNS.md](file:///d:/Project/gyaani/UI_COMPONENTS_AND_INTERACTION_PATTERNS.md) (`v0.1.0`, approved `2026-12-22`, committed `49c31e7`)
- [LANDING_PAGE_DESIGN.md](file:///d:/Project/gyaani/LANDING_PAGE_DESIGN.md) (`v0.1.0`, approved `2026-12-23`, committed `72c17f0`)
- [AUTH_AND_ONBOARDING_DESIGN.md](file:///d:/Project/gyaani/AUTH_AND_ONBOARDING_DESIGN.md) (`v0.1.0`, approved `2026-12-23`, committed `1f1d580`)
- [DASHBOARD_AND_NAVIGATION_DESIGN.md](file:///d:/Project/gyaani/DASHBOARD_AND_NAVIGATION_DESIGN.md) (`v0.1.0`, approved `2026-12-23`, committed `3392a98`)
- [WORKSPACE_AND_MATERIAL_LIBRARY_DESIGN.md](file:///d:/Project/gyaani/WORKSPACE_AND_MATERIAL_LIBRARY_DESIGN.md) (`v0.1.0`, approved `2026-12-23`, committed `c25d5b0`)
- [QUIZ_FLASHCARD_AND_ASK_AI_DESIGN.md](file:///d:/Project/gyaani/QUIZ_FLASHCARD_AND_ASK_AI_DESIGN.md) (`v0.1.0`, approved `2026-12-23`, committed `879ecca`)
- [ANALYTICS_GOALS_AND_REVISION_DESIGN.md](file:///d:/Project/gyaani/ANALYTICS_GOALS_AND_REVISION_DESIGN.md) (`v0.1.0`, approved `2026-12-23`, committed `340f60b`)
- [RESPONSIVE_TABLET_AND_MOBILE_LAYOUTS.md](file:///d:/Project/gyaani/RESPONSIVE_TABLET_AND_MOBILE_LAYOUTS.md) (`v0.1.0`, approved `2026-12-23`, committed `43aab9a`)
- [PHASE_2_UI_UX_REVIEW_AND_APPROVAL.md](file:///d:/Project/gyaani/PHASE_2_UI_UX_REVIEW_AND_APPROVAL.md) (`v0.1.0`, approved `2026-12-23`, committed `4b4dfad`)

---

## 1. Vision and Purpose

- **Product Name:** Gyaani (ज्ञानी)
- **Approved Product Vision:** Help students understand learning materials, prepare more effectively, and remember what they learn through AI-powered learning resources and personalized revision.
- **Purpose & Differentiation:** Deliver an accurate, personalized, end-to-end browser-based learning journey grounded in the student's own study materials—moving from raw content ingestion to structured notes, active recall, wrong-answer remediation, spaced repetition, and deterministic readiness tracking.
- **Business Model:** 100% free for students with no subscriptions or paid feature walls, protected by transparent fair-use limits. Optional donations or sponsorships may be considered post-launch without gating core features.

---

## 2. Target Users

Gyaani is built for three confirmed student categories (behavioral specifics remain unvalidated hypotheses pending user research):
1. **School Students (Classes 6–12):** Textbook chapters, board/school exam prep, foundational definitions/formulas, and bilingual clarity (`EN`/`HI`).
2. **College Students (UG/PG):** Lecture decks, technical PDFs, handouts, seminar readings, semester courses, and grounded Q&A.
3. **Competitive Exam Aspirants:** Preparation across **government, engineering, medical, management, and other entrance examinations** (including JEE/NEET, UPSC, GATE, CAT), requiring long-term retention, speed/accuracy tracking, and exam simulation.

---

## 3. Core Problems Being Solved

1. **Understanding:** Condensing lengthy, complex, or cross-language materials into structured explanations, notes, visual aids, and grounded doubt resolution.
2. **Revision:** Eliminating hours of manual note-making and guiding what to revise next via manual selection, AI recommendations, and adaptive planning.
3. **Memory Retention:** Overcoming passive re-reading through active recall (quizzes, flashcards), spaced repetition, and targeted wrong-answer drills.
4. **Exam Preparation:** Providing deterministic readiness tracking, weak-concept diagnostics, syllabus mapping, study timing, question banks, and mock exam simulation without claiming exam-result guarantees.

---

## 4. Core Product Features & Approved MVP Scope

- **Launch Philosophy:** **All-in Production-Ready Day-One Gate.** Development across the 14-phase roadmap may occur incrementally, but public launch waits until all finalized Day-One requirements (`MVP-001`–`MVP-053`, `MEM-001`–`MEM-005`) are implemented, tested, secured, and verified.
- **Supported Day-One Inputs:**
  - Multi-document batch uploads: `.pdf`, `.pptx`, `.docx`, pasted text/personal notes.
  - Day-One **OCR** (scanned PDFs/images) and **handwriting recognition** (Hindi & English, including mixed Hindi-English where supported).
  - Formula & diagram extraction where technically supported.
  - **One YouTube video link per chat** when accessible transcripts (or another legitimate method) are available—combinable with multiple uploaded documents in the same workspace, without promising universal transcript availability.
- **Core Learning Outputs:** Topic-wise summaries, structured notes, important definitions, key formulas, flashcards, practice quizzes, visual learning across **9 finalized formats** (flowcharts, concept maps, mind maps, educational diagrams, timelines, process illustrations, step-by-step visual explanations, charts/graphs, labeled diagrams), and downloadable bilingual/math **PDF revision packs**.
- **Editable Content & Traceability:** Verifiable source references (`chunk_id`/page/slide/timestamp), direct user editing of AI-generated materials, and version history with restore.
- **Language Support (Finalized):** **English and Hindi** with independent input/output selection (`EN->EN`, `HI->HI`, `EN->HI`, `HI->EN`), preserving canonical technical terms, mathematical notation, and Devanagari rendering.
- **Explicit Post-Launch Exclusions:**
  - Audio features, voice interaction, and text-to-speech (TTS), including audio/video file uploads.
  - Downloadable native mobile apps (iOS/Android) and installable PWA packaging *(browser caching and service workers remain permitted for Day-One offline access)*.

---

## 5. Main User Workflows

1. **Onboarding & Authentication:** Google OAuth (PKCE + `state` + `nonce`) or Email/Password login -> theme/language/profile setup -> Dashboard.
2. **Workspace & Material Ingestion:** Create Personal or Shared workspaces (by subject, semester, course, exam) with nested folders -> upload multi-document batches + optional 1 YouTube link/chat -> choose original-file retention -> async `202` job extraction/OCR/HWR/generation -> view/edit study kit with citations & version history.
3. **Grounded Ask AI & Multimodal Doubt Solver:** Select one of the 5 teaching modes -> ask grounded questions (Individual or Group AI) or submit typed/image/handwritten/equation/diagram doubts -> review verified citations or uncertainty notices.
4. **Practice, Exam Simulation & Remediation:** Filter Question Bank -> take practice quizzes or timed full-length mock exams/PYQs -> review 5-part wrong-answer feedback -> trigger targeted additional practice.
5. **Revision, Goals, Timer & Calendar Sync:** Review due spaced-repetition flashcards -> configure multiple simultaneous goals & approve/edit AI-suggested adaptive planner updates -> run Pomodoro (`25/5`) or custom study timer -> sync study sessions/revisions/exams/deadlines two-way with Google Calendar.
6. **Offline Study & Reconnect Sync:** Read cached saved materials/flashcards offline across reloads -> queue flashcard reviews and timer logs via `client_event_id` -> safely reconcile on reconnect.

---

## 6. AI Capabilities and Teaching Modes

- **Five Finalized Teaching Modes:** (1) **Explain Mode**, (2) **Deep Learning Mode**, (3) **Socratic Mode**, (4) **Exam Mode**, (5) **Quick Revision Mode**.
- **10 Logical Backend AI Services:** Content Understanding & Summarization, Grounded Ask AI, Multimodal AI Doubt Solver, Quiz & Question Generation (+ rubric-backed short-answer grading), Flashcard Generation, Teaching Mode Controller, Personalized Recommendation Service, Adaptive Revision & Spaced-Repetition Service, Deterministic Performance Analysis Service, and Visual Learning Generation Service.
- **Grounding & Safety Rules:** AI providers are never called from the frontend; retrieved chunks use untrusted-data delimiters against prompt injection; backend validates every returned `chunk_id` before displaying citations; insufficient context or low OCR confidence triggers explicit uncertainty notices rather than hallucinations.

---

## 7. Workspace and Collaboration Features

- **Workspace Organization & Search:** Multiple workspaces, nested folders/subfolders, permission-checked rename/move/delete, and permission-filtered global search (by workspace, subject, content type, date).
- **Roles & Permissions:**
  - **Owner:** Full control (invite/remove members, manage roles & `can_comment`, upload/edit/delete, generate shared materials/quizzes, start Group AI, delete workspace).
  - **Editor:** Upload, edit, restore versions, organize folders/materials, generate shared study kits/flashcards/visuals/quizzes, start & prompt Group AI.
  - **Viewer:** Read/study, download permitted exports, search, view Group AI, use private Individual AI, and take quizzes/flashcards privately. Cannot edit, upload, start Group AI, or generate shared artifacts.
  - **`can_comment` (Separate Flag):** Enables threaded comments, replies, `@mentions`, and notifications; never a workspace role and never grants edit/generation permissions.
- **Real-Time Collaboration:** Authenticated WebSockets (with REST delta polling fallback) supporting live co-editing, presence, workspace chat, threaded comments, and job progress updates.
- **Individual vs. Group AI:** Individual AI is private per student and can use personal preference memory; Group AI is shared within the workspace and **strictly excludes** all members' private preference memory and personal analytics.

---

## 8. Personalization and Revision System

- **Personalization Axes:** Difficulty-based (`Easy`, `Medium`, `Hard`), performance-based, and goal-based.
- **Automatic Preference Memory:** Persists learning preferences across conversations and personal workspaces, with full student controls to **review, edit, reset, or disable** saved preferences—and strict isolation from other workspace members.
- **Revision & Analytics:** Combines manual selection, 4-signal AI recommendations, and spaced repetition. **Preparation Score** is computed **deterministically** from recorded assessment results, remains hidden behind a neutral insufficient-data state until minimum data exists, and never claims guaranteed exam success.
- **Goals, Adaptive Planner, Timer & Gamification:** Multiple simultaneous goals (target date, milestones, schedule/progress, insights) across Flexible/Balanced/Intensive styles; conflict detection with mandatory student approval/editing of AI-proposed adjustments; Pomodoro (`25/5`) + custom timer with completed vs. interrupted tracking, reports, and manual corrections; streaks, XP, badges, daily/weekly challenges, milestones, and optional hideable individual/group leaderboards rewarding meaningful learning.

---

## 9. Exam Preparation System

- **Question Bank & Provenance:** Strictly separates **verified previous-year questions (PYQs)**, **AI-generated questions**, and **student-created questions** (AI questions must never be labeled as official PYQs), filterable by exam, board/university, subject, chapter, topic/subtopic, difficulty, format, and year.
- **Mock Exams & Exam Simulation:** Full-length mock exams, timed exams, negative marking where applicable, pattern-dependent formats (School, College, JEE/NEET, UPSC, GATE, CAT), confirmation prompts if patterns are uncertain/outdated, bookmarking, custom sets, retrying incorrect questions, answer review, saved test history/comparison, and section-based simulation with navigation, mark-for-review, and manual/auto-submission.
- **5-Part Wrong-Answer Remediation:** (1) Correct answer, (2) Explanation, (3) Relevant source material reference, (4) Weak-concept identification, and (5) Additional practice.

---

## 10. Privacy and Security Requirements

- **Data Categories & Granular Deletion:** Covers original files, extracted text, generated materials & version history, embeddings/indexes, preference memory, workspace chat/comments, processing metadata, operational logs, and backups. Deleting an individual generated material **never** auto-deletes separately retained originals, shared source text used by other materials, or unrelated workspace content.
- **Consent & Provider Terms:** Private uploads are never used for model training without explicit opt-in consent; third-party AI provider data-retention policies are evaluated separately from no-training terms (no unverified zero-data-retention promises).
- **Security Controls:** TLS 1.2+, encryption at rest, magic-byte MIME validation, short-lived signed file URLs, CSRF protection on cookie endpoints, refresh-token rotation with reuse detection, and age-appropriate younger-student privacy hooks (`TU-OQ-06` unresolved).

---

## 11. Design and Branding Guidelines

- **Official Palette:** Warm Ivory (`#F3EDDA`), Black (`#171717`), Orange (`#F25623`), Dark Gray (`#4D4D4D`).
- **Aesthetic Direction:** Minimal and retro-modern; warm, approachable, professional; strong typography and generous whitespace; zero generic coaching-institute clutter.
- **Themes & Accessibility:** Explicit **Light Mode** and **Dark Mode** (manual or follow device, persisted) plus **High-Contrast Mode**, adjustable text size, keyboard navigation/focus visibility, screen-reader compatibility, captions/transcripts for supported video sources, and WCAG 2.1 Level AA compliance.
- **Dashboards:** Switchable **School, College, and Competitive Exam** profiles with rearrange/show/hide widgets.

---

## 12. Architecture & Communication Principles (Approved vs. Proposed)

- **Approved Architectural Requirements & Communication Contracts:**
  - *Topology & Boundaries:* Browser-first **Modular Monolith + Asynchronous Worker Pool** (per approved `SYSTEM_ARCHITECTURE.md` `v0.1.2`, Task 1.4), avoiding unnecessary microservices and using swappable backend adapter interfaces for AI, OCR/HWR, Auth, Storage, Calendar, and Email (AI providers are never called directly from the frontend).
  - *API & Real-Time Contracts:* `/api/v1/` HTTPS REST/JSON using `snake_case` canonical `{ data, meta }` / `{ error }` envelopes, `X-Request-ID`, `Idempotency-Key`, `202 Accepted` async jobs (`queued`, `processing`, `completed`, `failed`, `cancelled`), and authenticated WebSockets (single-use ticket) with mandatory REST delta polling fallback.
  - *Integrations & Offline Boundary:* Two-way Google Calendar sync (study sessions, revision schedules, exam dates, deadlines) with `(calendar_connection_id, idempotency_key)` uniqueness, `etag`/`local_version` conflict detection, and user-controlled conflict resolution; offline access to saved materials/flashcards via browser caching/service workers without PWA installation, plus `client_event_id` idempotent reconnect sync.
  - *Hardware & Source Code Constraints:* Compatible with Windows 11, 8 GB RAM, 512 GB SSD dev laptops (no heavy local LLMs); **partially open-source** separating public UI/utilities/docs from proprietary AI orchestration, personalization, and secrets.
- **Proposed Architecture Patterns (Awaiting Final Engineering Sign-Off in Task 1.8):**
  - Hybrid Vector + Full-Text RAG retrieval, CRDT/OT real-time co-editing implementation with periodic version snapshots, optional Ask AI SSE token streaming (`stream: true`), and concrete IndexedDB + optional non-installable Service Worker offline caching implementation (with all database, queue/broker, framework, vendor, and library choices deferred to Task 1.8).

---

## 13. Technical Decisions: Finalized vs. Pending

- **Finalized (Requirements, Approved Architecture Direction, Protocol Contracts & Logical Schema):** **Modular Monolith + Asynchronous Worker Pool** topology (`SYSTEM_ARCHITECTURE.md` `v0.1.2`); `/api/v1/` `snake_case` envelopes & `202` async job lifecycle; OAuth PKCE/`state`/`nonce`/CSRF/refresh reuse detection; `Owner`/`Editor`/`Viewer` + `can_comment` backend enforcement; `POST /api/v1/pdf-exports` + `/api/v1/jobs/{job_id}` workflow; workspace-scoped `/api/v1/workspaces/{workspace_id}/doubt-solver/solve`; server-validated `chunk_id` citations; `client_event_id` offline sync; calendar `(calendar_connection_id, idempotency_key)` uniqueness; no direct frontend AI calls; no unnecessary microservices. The technology-neutral logical schema (`DATABASE_SCHEMA_AND_RELATIONSHIPS.md` `v0.1.2`) is approved and **Completed** (`b6d715a`, pushed to `origin/master`): shared content is workspace-owned and isolated through membership/roles; account deletion uses `ON DELETE SET NULL` for shared attributions displayed as **“Deleted User”**, with a sole-owner transfer-or-delete pre-gate, and physically deletes the `USER` row after the approved purge workflow. Canonical-topic mastery is private to the user across workspaces, and lightweight flashcard revisions preserve stable card IDs and revision schedules.
- **Security, Privacy & Threat Model Design (Task 1.7 — Completed):** [SECURITY_PRIVACY_AND_THREAT_MODEL.md](file:///d:/Project/gyaani/SECURITY_PRIVACY_AND_THREAT_MODEL.md) (`v0.1.0`) is approved and **Completed** (`b83939f`, pushed to `origin/master`, `2026-12-21`) as a technology-neutral **design and requirements document** (not proof of implementation or security certification). It covers 9 threat areas (61 threat IDs), 21 asset groups (`AST-01`–`AST-21`), 9 trust boundaries (`TB-01`–`TB-09`), the approved 8-step account-deletion purge sequence, 10 downstream verification gates (`GATE-AUTH-01`–`GATE-LOG-01`), and open questions (`SEC-OQ-01`–`SEC-OQ-06` plus carried-forward upstream items).
- **Technology Stack & Package Strategy (Task 1.8 — Completed):** [TECH_STACK_AND_PACKAGES.md](file:///d:/Project/gyaani/TECH_STACK_AND_PACKAGES.md) (`v0.1.0`) is approved and **Completed** (`f0f1c8f`, pushed to `origin/master`, `2026-12-21`) as a **proposed planning and package-strategy document** (not installed/tested code or live-verified pricing). Proposed engineering stack picks cover React/TypeScript/Vite frontend, FastAPI/SQLAlchemy/Alembic backend, PostgreSQL + `pgvector` + native FTS, `argon2-cffi`/`Authlib`/`PyJWT`/`cryptography`, `TipTap`/`Yjs`, S3-compatible private storage, `structlog`, and CI tooling, with versions marked `Pending Installation Verification (Phases 3–4)`, 5 spikes (`SPK-01`–`SPK-05`), and 7 verification gates (`GATE-STACK-01`–`07`).
- **Free-First AI Model & Inference Strategy (Task 1.9 — Completed):** [AI_MODEL_AND_INFERENCE_STRATEGY.md](file:///d:/Project/gyaani/AI_MODEL_AND_INFERENCE_STRATEGY.md) (`v0.1.0`) is approved and **Completed** (`ffd051a`, pushed to `origin/master`, `2026-12-21`) as a **planning and evaluation strategy document** (not benchmarked results, live-verified pricing, or guaranteed free-tier quotas). Covers 11 Day-One AI workloads (`WL-01`–`WL-11`), all 5 teaching modes, Windows 11 / 8 GB RAM compatibility (`PyTorch`/heavy local weights excluded from base runtime), 4-tier routing with 5 swappable backend adapters + `MockAIAdapter`, separate Gate A (no-training) vs. Gate B (data-retention) privacy evaluation (`PDR-009`), 8 benchmark datasets (`DS-01`–`DS-08`), 8 Phase 7 exit gates (`GATE-AI-EVAL-01`–`08`), and open questions (`AI-OQ-01`–`AI-OQ-05`).
- **Phase 1 Final Approval Package (Task 1.10 — Completed):** [PHASE_1_TECHNICAL_DECISIONS_AND_APPROVAL.md](file:///d:/Project/gyaani/PHASE_1_TECHNICAL_DECISIONS_AND_APPROVAL.md) (`v0.1.0`) is approved and **Completed** (`daa3ea8`, tracking closure `1d27d42`), consolidating Tasks 1.1–1.9 across all 14 project documents, auditing cross-document alignment, preserving every open/deferred item verbatim, and recording formal Phase 1 sign-off by **Aditya Kumar Singh** (`2026-12-21`).
- **Brand Guidelines & Visual Direction (Phase 2, Task 2.1 — Completed):** [BRAND_GUIDELINES_AND_VISUAL_DIRECTION.md](file:///d:/Project/gyaani/BRAND_GUIDELINES_AND_VISUAL_DIRECTION.md) (`v0.1.0`) is approved and **Completed** (`0739a00`, tracking closure `9db06eb`), establishing visual identity, calm retro-modern tone, verified WCAG 2.1 contrast guardrails, Light/Dark/High-Contrast mode direction, bilingual `Gyaani` / `ज्ञानी` wordmark & iconography direction (no SVGs yet), academic hierarchy across the 5 teaching modes & 9 visual formats, and calm opt-in/hideable gamification.
- **Design System Tokens & Rules (Phase 2, Task 2.2 — Completed):** [DESIGN_SYSTEM_TOKENS_AND_RULES.md](file:///d:/Project/gyaani/DESIGN_SYSTEM_TOKENS_AND_RULES.md) (`v0.1.0`) is approved and **Completed** (`731fc46`, tracking closure `41013ad`), specifying proposed open-source Latin/Devanagari/mono/math typography (`Inter`/`Noto Sans` + `Noto Sans Devanagari` + `JetBrains Mono` + KaTeX), `display`–`code` type scale & `0.90×`–`1.30×` text scaling, `4px`/`8px` spacing & 4/8/12-col grid, verified WCAG 2.1 tokens across Light, Dark, Light HC & Dark HC (`#AD320B`, `#C8C1AE`, `#FF7E52`, AAA-targeted HC pairs; `MVP-UNR-14` baseline), responsive breakpoints (`bp.xs`–`bp.2xl`), `44×44px` touch targets, reduced motion, focus visibility, and Light-safe PDF parity.
- **UI Components & Interaction Patterns (Phase 2, Task 2.3 — Completed):** [UI_COMPONENTS_AND_INTERACTION_PATTERNS.md](file:///d:/Project/gyaani/UI_COMPONENTS_AND_INTERACTION_PATTERNS.md) (`v0.1.0`) is approved and **Completed** (`49c31e7`, tracking closure `a896b1b`, pushed to `origin/master`, `2026-12-22`), specifying reusable controls, max 2-level Study Card, overlays & Global App Shell primitives, provenance & Private/Shared AI badges, validated `chunk_id` citation chips, 5-mode selector, 9-format visual container, canonical job tracker, Low-Confidence/Insufficient-Context Banner, quiz/flashcard/timer/prep-score/calm-gamification patterns, and keyboard/ARIA/4-theme/reflow rules using Task 2.2 tokens only.
- **Landing Page Design (Phase 2, Task 2.4 — Completed):** [LANDING_PAGE_DESIGN.md](file:///d:/Project/gyaani/LANDING_PAGE_DESIGN.md) (`v0.1.0`) is approved and **Completed** (`72c17f0`, tracking closure `8def64a`, pushed to `origin/master`, `2026-12-23`), defining documentation-only desktop & mobile ASCII wireframes for all 6 sections (Sticky Top Nav Bar, Hero, Problem → Solution & How It Works, Core Feature Highlights, Trust/Privacy/Free-First/Accessibility band, FAQ Accordion & Footer), honest anti-hype positioning guardrails (100% free with fair-use limits, no panic countdowns, no exam rank/cutoff guarantees, no fake testimonials/user counts, accurate upload/YouTube/audio-video exclusions), semantic token & Task 2.3 component mapping, `320px`/`400%` zoom reflow, `44×44px` minimum touch floor, 4-theme parity, and preserved open items (`TU-OQ-07`, `TU-OQ-09`, `OQ-10`/`MVP-UNR-08`, `OQ-06`/`MVP-UNR-13`, `TU-OQ-06`, `TU-OQ-10`).
- **Authentication & Onboarding Design (Phase 2, Task 2.5 — Completed):** [AUTH_AND_ONBOARDING_DESIGN.md](file:///d:/Project/gyaani/AUTH_AND_ONBOARDING_DESIGN.md) (`v0.1.0`) is approved and **Completed** (`1f1d580`, tracking closure `06111e0`, pushed to `origin/master`, `2026-12-23`), defining the shared calm Auth Shell, provider-neutral Google OAuth (PKCE/`state`/`nonce`/CSRF) + Email/Password flows, desktop & mobile ASCII wireframes for all 5 screens (`/signup`, `/login`, `/verify-email`, `/forgot-password` + `/reset-password`, skippable 3-step `/onboarding`), security-UX guardrails (non-enumerating errors, rate-limit cooldowns, expandable `request_id`, password toggles, unchecked consent defaults `ai_training_opt_in = false` / `leaderboard_opt_in = false`, no fake urgency, offline honesty), `WCAG 3.3.8` paste-friendly inputs, `320px`/`400%` reflow, `44×44px` touch floor, 4-theme parity, and preserved open items (`OQ-02`, `SEC-OQ-03`, `TU-OQ-06`, `OQ-10`/`MVP-UNR-08`, `TU-OQ-09`, `TU-OQ-10`).
- **Dashboard & Navigation Shell Design (Phase 2, Task 2.6 — Completed):** [DASHBOARD_AND_NAVIGATION_DESIGN.md](file:///d:/Project/gyaani/DASHBOARD_AND_NAVIGATION_DESIGN.md) (`v0.1.0`) is approved and **Completed** (`3392a98`, tracking closure `2d5b2dd`, pushed to `origin/master`, `2026-12-23`), defining the persistent Global App Navigation Shell (collapsible desktop sidebar/rail, top header w/ search/offline/bell/utilities, focus-trapped mobile drawer), desktop 12-col & mobile `/dashboard` wireframes, all 8 widgets `(a)`–`(h)` incl. keyboard-accessible Customize mode, neutral `"Not enough data yet"` Preparation Score (+ no-exam-guarantee disclaimer), hideable `25/5` Study Timer, calm opt-in/hideable Streak/Goal/Leaderboard (`leaderboard_opt_in = false` default, zero panic copy), 3 cohort profiles (`MVP-042`, `TU-OQ-10` assumptions), 4 key states (Empty, Skeleton, Offline, Error `request_id`), `320px`/`400%` reflow, `44×44px` touch floor, 4-theme parity, and preserved open items (`TU-OQ-07`, `TU-OQ-09`, `OQ-10`/`MVP-UNR-08`, `TU-OQ-03`/`OQ-07`/`MVP-UNR-09`, `TU-OQ-10`, `OQ-09`/`MVP-UNR-15`).
- **Workspace & Material Library Design (Phase 2, Task 2.7 — Completed):** [WORKSPACE_AND_MATERIAL_LIBRARY_DESIGN.md](file:///d:/Project/gyaani/WORKSPACE_AND_MATERIAL_LIBRARY_DESIGN.md) (`v0.1.0`) is approved and **Completed** (`c25d5b0`, tracking closure `f97240a`, pushed to `origin/master`, `2026-12-23`), specifying `/workspaces` (Personal vs. Shared Group, nested folders `MVP-050`, search/filter/sort, `Grid | List`, explicit pagination, RBAC + separate `can_comment`, `"Deleted User"`, `MVP-041` non-cascade delete), Upload & Ingestion Modal (`.pdf`/`.pptx`/`.docx`/notes/OCR/HWR, max 1 YT/chat, audio/video rejection `MVP-008`, mandatory retain-vs-delete radio `PDR-002`), Split-Pane Material Reader & Editable Study-Kit View (mobile `Study Kit | Source` toggle, 5 teaching modes, 9 visual formats, validated `chunk_id` citations, dashed OCR caution banner, Version History drawer, Private vs. Shared AI pill `MEM-004`), 4 key states (Empty, canonical Job Tracker, Offline, Error `request_id`), `320px`/`400%` reflow, `44×44px` touch floor, 4-theme parity, and preserved open items (`TU-OQ-07`, `TU-OQ-09`, `OQ-10`/`MVP-UNR-08`, `OQ-13`/`MVP-UNR-04`, `AI-OQ-02`, `MVP-UNR-05`, `OQ-06`/`MVP-UNR-13`, `TU-OQ-10`).
- **Quiz, Flashcard & Ask AI Interface Design (Phase 2, Task 2.8 — Completed):** [QUIZ_FLASHCARD_AND_ASK_AI_DESIGN.md](file:///d:/Project/gyaani/QUIZ_FLASHCARD_AND_ASK_AI_DESIGN.md) (`v0.1.0`) is approved and **Completed** (`879ecca`, tracking closure `f42ee22`, pushed to `origin/master`, `2026-12-23`), specifying `/practice` (generator/picker, Question Bank filters `MVP-034`, strict `Verified PYQ` vs. `AI-Generated` vs. `Student-Created` separation `MVP-052`, active quiz + Question Palette, 5-part wrong-answer feedback `MVP-033`, calm distraction-free Exam Simulation `MVP-053`), `/revision` (deck browser w/ `Manual` vs. `AI-Recommended` `MVP-023` & offline badge, reduced-motion Flip-Card w/ LaTeX/Devanagari/`chunk_id`/`"Deleted User"`, `44–48px` recall rating bar w/ `OQ-08` open), Ask AI & Doubt Solver (desktop side drawer / mobile sheet, `MEM-004` Private vs. Shared Group AI pill, 5 teaching modes + `EN`/`HI`, validated `chunk_id` citations, honest `"Not enough information in your materials"` fallback `AI-OQ-03`, max 1 YT/chat, image/HWR Doubt Solver strip w/ `AI-OQ-02`), 4 key states (Empty, canonical Job Tracker, Offline/Cached `client_event_id`, Error `request_id`), `320px`/`400%` reflow, `44×44px` touch floor, input-safe keyboard shortcuts, 4-theme parity, and preserved open items (`TU-OQ-03`, `TU-OQ-04`, `TU-OQ-05`, `TU-OQ-07`, `TU-OQ-09`, `TU-OQ-10`, `OQ-07`, `OQ-08`, `OQ-10`, `MVP-UNR-08`, `MVP-UNR-09`, `AI-OQ-02`, `AI-OQ-03`, `AI-OQ-04`).
- **Analytics, Goals & Revision Design (Phase 2, Task 2.9 — Completed):** [ANALYTICS_GOALS_AND_REVISION_DESIGN.md](file:///d:/Project/gyaani/ANALYTICS_GOALS_AND_REVISION_DESIGN.md) (`v0.1.0`) is approved and **Completed** (`340f60b`, tracking closure `1f6e045`, pushed to `origin/master`, `2026-12-23`), specifying `/analytics` (strictly private `Self` Preparation Score w/ neutral `"Not enough data yet"`, no-guarantee disclaimer `APR-002`, `"How calculated?"`, private cross-workspace `CANONICAL_TOPIC_MASTERY`, quiz history provenance filters `MVP-052`, study-time trends w/ `TU-OQ-02` open, color-blind-safe charts + accessible data-table fallback), `/planner` (multi-goal tracking `MVP-026` w/ `TU-OQ-08` open, Conflict Detection & User Approval `MVP-043` w/ `Reject / Keep Mine` default focus, two-way Google Calendar sync panel w/ `(calendar_connection_id, idempotency_key)`, `Disconnect` `Cancel`-default confirm, offline honesty), `/revision` queue overview & calm gamification (due-today/upcoming/overdue queue linking to Task 2.8 Flip-Card player, `Manual` vs. `AI-Recommended` `MVP-023` + *"Why recommended"*, reminder prefs w/ `OQ-08` open, opt-in/hideable Streak/Goal/Leaderboard `leaderboard_opt_in = false` default, zero panic copy, `MVP-UNR-09` open), 4 key states (Empty, Skeleton, Offline/Pending Sync `client_event_id`, Error `request_id`), `320px`/`400%` reflow, `44×44px` touch floor, 4-theme parity, and preserved open items (`TU-OQ-02`, `TU-OQ-03`, `TU-OQ-07`, `TU-OQ-08`, `TU-OQ-09`, `TU-OQ-10`, `OQ-07`, `OQ-08`, `OQ-10`, `OQ-14`, `MVP-UNR-08`, `MVP-UNR-09`).
- **Responsive Tablet & Mobile Layouts (Phase 2, Task 2.10 — Completed):** [RESPONSIVE_TABLET_AND_MOBILE_LAYOUTS.md](file:///d:/Project/gyaani/RESPONSIVE_TABLET_AND_MOBILE_LAYOUTS.md) (`v0.1.0`) is approved and **Completed** (`43aab9a`, tracking closure `e4988e7`, pushed to `origin/master`, `2026-12-23`), consolidating the unified `bp.xs`–`bp.2xl` breakpoint & Task 2.6 shell matrix (mobile focus-trapped Drawer, tablet collapsible Icon Rail `64px–72px`, desktop expanded Sidebar `240px–264px`, Exam Sim exception `MVP-053`), Cross-Screen Responsive Matrix across Tasks 2.4–2.9, 4 high-complexity ASCII transition wireframes (Split-Pane Reader `Study Kit | Source`, Ask AI `max 92vh` sheet → `420px` drawer → docked panel, Quiz Palette Bottom Sheet / inline strip, Analytics `Chart | Table` & Planner `Goals | Schedule | Sync` mobile tabs w/ contained scroll wrappers), `44×44px` touch floor, `320px`/`400%` reflow (`WCAG 1.4.10`), `16px` min mobile input font, Devanagari + LaTeX `1.65–1.75` LH & ~25–40% expansion tolerance, slim mobile offline sub-banner (`client_event_id`), `prefers-reduced-motion: reduce`, 4-theme parity via Task 2.2 tokens only, and preserved open items (`TU-OQ-02`–`10`, `OQ-07`, `OQ-08`, `OQ-10`, `OQ-14`, `MVP-UNR-08`, `MVP-UNR-09`, `AI-OQ-02`–`04`).
- **Phase 2 Exit Gate & Approval Package (Phase 2, Task 2.11 — Completed):** [PHASE_2_UI_UX_REVIEW_AND_APPROVAL.md](file:///d:/Project/gyaani/PHASE_2_UI_UX_REVIEW_AND_APPROVAL.md) (`v0.1.0`) is approved and **Completed** (`4b4dfad`, tracking closure `b10b8eb`, pushed to `origin/master`), closing **Phase 2 (`11/11`)**. It consolidates Tasks 2.1–2.10 with a full Key Screens Cross-Audit Matrix, flags the **Phase 3 `accent.onBg` Dark-mode ink fix** (`#171717` on `#F25623`, `5.23:1` AA vs. failing `dark.text.primary` `#F3EDDA` at `2.93:1`), records minor harmonization & secondary-route notes (`/settings`, `/history`, collab chrome, `/timer`), and preserves all open/deferred items.
- **Phase 3 Progress (`1/8 Completed` — Task 3.2 Next / Not Started):** Breakdown recorded in `e0cf677` (`2026-12-24`). **Task 3.1 (`Frontend Scaffolding & Tooling`)** is **Completed** (`766b194`, `16 files changed, 3059 insertions(+)`, pushed to `origin/master`): lightweight React + Vite + TypeScript app in `frontend/` with ESLint, Prettier, `.gitignore`, and `.env.example`. Dev-time workspace `ponytail` skills and [AGENTS.md](file:///d:/Project/gyaani/AGENTS.md) guardrails added in `32ef893` (not part of app dependencies). **Task 3.2 (`Design Tokens, Fonts & 4-Theme CSS`, incl. dedicated `accent.onBg`)** is **Not Started**; Tasks 3.3–3.8 remain **Not Started**.
- **Deferred to Phase 7 & Open Validation:** Actual LLM/multimodal/rubric-grading/embedding/OCR/HWR model & provider selection, live pricing/quotas, runtime benchmarking, and Gate A/B contract verification remain **Deferred to Phase 7** (`OQ-01`, `MVP-UNR-02`–`03`). Remaining open items include embedding vector dimension, `OQ-02`, `PyMuPDF` AGPLv3 vs. BSD `pypdf`, `OQ-04`, `OQ-06`/`MVP-UNR-13`, `OQ-09`/`OQ-12`/`MVP-UNR-15`, `MVP-UNR-04`–`06`/`08`/`09`/`11`, `MVP-UNR-14` *(baseline 4-theme tokens approved in Task 2.2; live browser/forced-colors QA deferred to Phases 3–12)*, `SEC-OQ-01`–`06`, `AI-OQ-01`–`05`, `TU-OQ-06`–`10`, and prod KMS.
