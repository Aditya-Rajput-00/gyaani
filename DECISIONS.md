# Project Decisions Register: Gyaani (ज्ञानी)

**Last Updated:** 2027-01-02
**Source Basis:** `PRD.md` (`v0.2.0`), `TARGET_USERS_AND_PROBLEMS.md`, `MVP_SCOPE.md` (`v0.1.4`), `SYSTEM_ARCHITECTURE.md` (`v0.1.2`), `FRONTEND_BACKEND_AI_COMMUNICATION.md` (`v0.1.1`), approved `DATABASE_SCHEMA_AND_RELATIONSHIPS.md` (`v0.1.2`, committed in `b6d715a`), approved `SECURITY_PRIVACY_AND_THREAT_MODEL.md` (`v0.1.0`, committed in `b83939f`), approved `TECH_STACK_AND_PACKAGES.md` (`v0.1.0`, committed in `f0f1c8f`), approved `AI_MODEL_AND_INFERENCE_STRATEGY.md` (`v0.1.0`, committed in `ffd051a`), approved `PHASE_1_TECHNICAL_DECISIONS_AND_APPROVAL.md` (`v0.1.0`, signed off `2026-12-21`, committed in `daa3ea8`), approved `BRAND_GUIDELINES_AND_VISUAL_DIRECTION.md` (`v0.1.0`, approved `2026-12-22`, committed in `0739a00`), approved `DESIGN_SYSTEM_TOKENS_AND_RULES.md` (`v0.1.0`, approved `2026-12-22`, committed in `731fc46`), approved `UI_COMPONENTS_AND_INTERACTION_PATTERNS.md` (`v0.1.0`, approved `2026-12-22`, committed in `49c31e7`), approved `LANDING_PAGE_DESIGN.md` (`v0.1.0`, approved `2026-12-23`, committed in `72c17f0`), approved `AUTH_AND_ONBOARDING_DESIGN.md` (`v0.1.0`, approved `2026-12-23`, committed in `1f1d580`), approved `DASHBOARD_AND_NAVIGATION_DESIGN.md` (`v0.1.0`, approved `2026-12-23`, committed in `3392a98`), approved `WORKSPACE_AND_MATERIAL_LIBRARY_DESIGN.md` (`v0.1.0`, approved `2026-12-23`, committed in `c25d5b0`), approved `QUIZ_FLASHCARD_AND_ASK_AI_DESIGN.md` (`v0.1.0`, approved `2026-12-23`, committed in `879ecca`), approved `ANALYTICS_GOALS_AND_REVISION_DESIGN.md` (`v0.1.0`, approved `2026-12-23`, committed in `340f60b`), approved `RESPONSIVE_TABLET_AND_MOBILE_LAYOUTS.md` (`v0.1.0`, approved `2026-12-23`, committed in `43aab9a`), and approved `PHASE_2_UI_UX_REVIEW_AND_APPROVAL.md` (`v0.1.0`, approved `2026-12-23`, committed in `4b4dfad`).

> [!NOTE]
> **Classification Rule:** **Approved** entries reflect decisions explicitly finalized in approved project documents. Candidate technologies, proposed frameworks, and unresolved items remain strictly under **Pending** until formally evaluated and approved (such as in Task 1.8 or dedicated design/research tasks).

---

## 1. Product Decisions

### Approved
- **Product Identity:** Named **Gyaani (ज्ञानी)** with tagline *"Learn Smarter. Remember Better."* and vision to help students understand learning materials, prepare more effectively, and remember what they learn through AI-powered learning resources and personalized revision.
- **Target Audience:** School students (Classes 6–12), college students (UG/PG), and competitive exam aspirants across government, engineering, medical, management, and other entrance examinations.
- **Core Learning Problems:** Understanding, revision, memory retention, and exam preparation.
- **Free Access & Fair Use:** 100% free for students with no subscriptions or paid feature walls, governed by transparent fair-use limits. Optional donations/sponsorships may be considered post-launch.
- **Differentiation:** Accurate, personalized, end-to-end learning journey grounded in student-provided materials.
- **No Exam Guarantees:** Readiness indicators and Preparation Scores reflect recorded practice performance only and must never guarantee exam success.
- **Source Code Strategy:** Partially open-source (selected UI components, basic document utilities, and docs potentially public; core AI orchestration, personalization/memory logic, proprietary business logic, internal datasets, and secrets kept private).

### Pending
- **Persona & Problem Validation (`TU-OQ-10`):** Empirical user interviews, cohort recruitment across Classes 6–12, UG/PG, and competitive exams, and V1–V4 validation gates (all current segment profiles are unvalidated hypotheses).
- **Exact Numerical Fair-Use Quotas (`MVP-UNR-15` / `OQ-09`):** Exact caps on file sizes, OCR/HWR pages, daily AI generations, Doubt Solver queries, and Group AI limits.
- **Future Sustainability Mechanism:** Whether and how optional post-launch donations or sponsorships are structured.

---

## 2. MVP Scope Decisions

### Approved
- **Day-One Launch Gate:** All finalized MVP requirements (`MVP-001`–`MVP-053`, `MEM-001`–`MEM-005`) must be implemented, tested, secured, and verified before public launch; internal development proceeds incrementally.
- **Initial Inputs:** Multi-document batch uploads (`.pdf`, `.pptx`, `.docx`), pasted text/personal notes, Day-One OCR, Day-One Hindi/English handwriting recognition, and **one YouTube video link per chat** (combinable with uploaded documents when accessible transcripts exist, with no universal transcript guarantee).
- **Study Outputs & Traceability:** Topic-wise summaries, notes, definitions, formulas, flashcards, quizzes, **9 finalized visual learning formats** (flowcharts, concept maps, mind maps, educational diagrams, timelines, process illustrations, step-by-step visual explanations, charts/graphs, labeled diagrams), editable AI content with version history, verifiable source references, and downloadable PDF revision packs.
- **Workspaces & Collaboration:** Personal and shared workspaces (by subject, semester, course, exam), nested folders, global permission-scoped search, **Owner / Editor / Viewer** roles, separate `can_comment` permissions (threaded comments, replies, `@mentions`), real-time collaborative editing, workspace chat, and Individual vs. Group AI modes.
- **Study Continuity & Integrations:** Multiple simultaneous learning goals with Flexible/Balanced/Intensive adaptive planner (student must approve/edit AI proposals; conflict detection included), default `25/5` Pomodoro + custom timer (completed vs. interrupted tracking, reports, manual corrections), notifications (read/unread, prefs, muting, optional in-app/email, daily/weekly/custom recurring reminders + pause/disable), two-way Google Calendar sync (study sessions, revision schedules, exam dates, deadlines), browser offline access to saved materials/flashcards + safe reconnect sync, and gamification (streaks, XP, badges, daily/weekly challenges, milestones, optional hideable individual/group leaderboards rewarding meaningful learning).
- **Explicit Post-Launch Exclusions:** Audio features, voice interaction, text-to-speech (TTS), audio/video file uploads, downloadable native mobile apps (iOS/Android), and PWA installation packaging *(browser caching and service workers remain permitted for Day-One offline access)*.

### Pending
- **Legacy Office & Text Extensions (`MVP-UNR-04`):** Final status of legacy `.ppt`/`.doc` support and exact plain-text upload extensions (`.txt`, `.md`).
- **PYQ & Syllabus Catalog Scope (`MVP-UNR-07`):** Initial list of pre-populated boards, universities, and competitive exams, plus PYQ/pattern verification and curation pipeline.
- **Goal-Based Personalization Granularity (`TU-OQ-08`):** Exact initial goal types and burnout-safe adjustment rules for missed daily goals.
- **Workspace Sharing Limits (`MVP-UNR-05`):** Invite link mechanics, max workspace member caps, and moderation/reporting tooling.

---

## 3. Architecture Decisions

### Approved
- **Modular Monolith + Asynchronous Worker Pool Topology:** Approved browser-first architecture direction (`SYSTEM_ARCHITECTURE.md` `v0.1.2`, Task 1.4), avoiding premature microservices for an early-stage product while isolating internal domain modules and asynchronous background workers.
- **Development Hardware Compatibility:** Architecture must run locally on **Windows 11, 8 GB RAM, and 512 GB SSD** without requiring large local AI models.
- **Provider Abstraction:** AI, OCR/HWR, embedding, auth, storage, and email integrations sit behind backend adapter interfaces; AI providers are never called directly from the frontend.
- **Non-PWA Offline Persistence Boundary:** Offline access to saved materials/flashcards survives connectivity loss and supported reloads via browser caching/service workers without shipping an installable PWA; offline AI generation and live collaboration remain disallowed.
- **Two-Way Calendar Integrity Safeguards:** Requires `(calendar_connection_id, idempotency_key)` uniqueness, `etag` + `local_version` conflict detection, UTC + IANA timezone persistence, deletion propagation, and user-controlled conflict resolution (without promising perfect automatic reconciliation).

### Pending
- **Proposed Structural Patterns (Pending Task 1.8 / Engineering Sign-Off):** Hybrid Vector + Full-Text RAG retrieval and CRDT/OT real-time co-editing implementation with periodic version snapshots.
- **Proposed Stack Candidates (Deferred to Task 1.8):** React + Vite (frontend), Python + FastAPI (backend), PostgreSQL (production DB) + local dev DB choice, vector/FTS engine, PyTorch & Hugging Face, `PyMuPDF` / `python-docx` / `python-pptx`, Redis/Valkey or DB-backed job queue & Pub/Sub broker, CRDT/OT library, diagram/PDF rendering engines, and free/low-cost cloud hosting/object-storage vendors.
- **Offline Caching & Reconciliation Stack (`MVP-UNR-11`):** Exact browser storage wrapper/service-worker implementation and stale-version conflict UX.

---

## 4. API and Communication Decisions

### Approved
- **Transport & Versioning:** HTTPS/TLS 1.2+ and `wss://`, `/api/v1/` REST/JSON prefix, `snake_case` naming, and `X-Request-ID` correlation propagation.
- **Canonical Envelopes:** Standardized `{ data, meta }`, `{ data, pagination, meta }`, `{ data (202 job), meta }`, and `{ error }` (`code`, `message`, optional `details`, `request_id`, `retryable`) structures with zero stack-trace/secret/private-content leakage.
- **Async Job Model:** `HTTP 202 Accepted` with `job_id`, `status_url`, and status lifecycle (`queued`, `processing`, `completed`, `failed`, `cancelled`).
- **Unified PDF Export Workflow:** `POST /api/v1/pdf-exports` (`study_kit` or `material`) -> `202` -> `GET /api/v1/jobs/{job_id}` -> `GET /api/v1/pdf-exports/{export_id}/download` (short-lived signed URL).
- **Workspace-Scoped Doubt Solver:** `POST /api/v1/workspaces/{workspace_id}/doubt-solver/solve` enforcing workspace membership, source access, and Group AI private-memory isolation.
- **Real-Time & Offline Protocols:** Single-use WS ticket auth, channel partitioning by `workspace:{id}` and `user:{id}`, mandatory REST delta polling fallback, `Idempotency-Key` on retry-sensitive mutations, and `client_event_id` idempotent offline batch sync.

### Pending
- **Ask AI Streaming Mode (`stream: true`):** Optional FastAPI SSE streaming (`delta` / `completed` / `error` with pre-emission citation validation) is **proposed** alongside standard synchronous JSON (`stream: false`); final inclusion/rollout timing pending engineering sign-off.
- **Exact Numeric Payload & Rate Thresholds:** Max batch upload size, per-endpoint rate-limit windows, and SSE/API timeout budgets pending Task 1.8 / provider benchmarking.

---

## 5. AI and Learning Decisions

### Approved
- **Finalized Languages:** **English and Hindi** for Day One with independent input/output selection (`EN->EN`, `HI->HI`, `EN->HI`, `HI->EN`), Hindi/English OCR & handwriting support, and strict preservation of technical terms and mathematical notation.
- **Five Teaching Modes:** Explain Mode, Deep Learning Mode, Socratic Mode, Exam Mode, and Quick Revision Mode.
- **Source Grounding & Citation Validation:** AI providers are never called from the frontend; backend validates every returned `chunk_id` against the permitted retrieved set and rejects/strips fabricated citations; insufficient context or low OCR confidence returns explicit uncertainty notices.
- **Deterministic Scoring & Remediation:** Preparation Score is strictly deterministic from recorded assessments (never AI-invented), hidden behind a neutral insufficient-data state until threshold met; quizzes support MCQ, True/False, Short Answer across Easy/Medium/Hard with 5-part wrong-answer feedback; verified PYQs are never mislabeled as AI-generated; uncertain/outdated exam patterns prompt confirmation.
- **Personalization Memory Controls:** Automatic preference memory persists across workspaces/conversations, provides review/edit/reset/disable controls, and is **strictly excluded** from shared workspace views and Group AI.

### Pending
- **AI/OCR/HWR Provider Selection (`MVP-UNR-02`, `MVP-UNR-03`):** Final vendor/model choices balancing Devanagari/math accuracy, 8 GB RAM dev constraints, cost, and contractual retention vs. training terms.
- **Analytics & Spaced-Repetition Algorithms (`MVP-UNR-09`):** Exact Preparation Score weighting formula, minimum assessment threshold, active-timer idle rules, SM-2 vs. FSRS selection, anti-guessing XP scoring rules, and material-deletion analytics behavior.

---

## 6. Security and Privacy Decisions

### Approved
- **Auth & Session Security:** Google OAuth (PKCE + anti-CSRF `state` + OIDC `nonce` + allowlisted redirects) and Email/Password auth; short-lived access tokens in JS memory only; `HttpOnly`/`Secure`/`SameSite` refresh cookies with rotation and `token_family_id` reuse detection; CSRF protection on cookie-auth state-changing routes; server-side revocation on logout/password reset/account deletion.
- **Backend Authorization & Isolation:** Every protected REST/WS request enforces backend `Owner`/`Editor`/`Viewer` and `can_comment` checks; Group AI and shared workspaces never access private user memory or personal analytics.
- **Prompt-Injection Defense:** Retrieved chunks, OCR text, and user inputs are wrapped as untrusted data separated from system instructions, with strict schema and citation enforcement.
- **Data Retention & Granular Deletion:** User chooses whether original files are retained post-extraction; independent deletion of original files, individual generated materials (without auto-deleting separately retained originals, shared source chunks, or unrelated workspace content), preference memory, and full account deletion; clear separation between immediate active deletion and delayed backup/log expiration.
- **AI Training & Retention Transparency:** Private student content is never used for model training without explicit opt-in consent; provider data retention is evaluated separately from training policies, and zero-data-retention is never promised unless contractually supported.

### Pending
- **Auth Provider Implementation (Task 1.8 / `OQ-02`):** Supabase Auth (candidate) vs. custom FastAPI OAuth/JWT implementation.
- **Younger Student Privacy & Guardian Consent (`TU-OQ-06`):** Legal/policy rules for age-gating, guardian consent, and minor-specific onboarding for Classes 6–8.
- **Exact Retention Windows (`MVP-UNR-15` / `OQ-12`):** Specific retention and expiration durations for processing metadata, operational logs, and infrastructure backups.

---

## 7. UI/UX and Branding Decisions

### Approved
- **Official Brand Palette:** Warm Ivory (`#F3EDDA`), Black (`#171717`), Orange (`#F25623`), Dark Gray (`#4D4D4D`).
- **Visual Direction:** Minimal, retro-modern, warm, approachable, professional, strong typography, generous whitespace, avoiding generic coaching-institute clutter.
- **Themes & Dashboards:** Light Mode and Dark Mode (manual or follow device, persisted) + High-Contrast Mode; School, College, and Competitive Exam dashboard profiles with dynamic switching and widget rearrange/show/hide controls.
- **Accessibility:** WCAG 2.1 Level AA compliance including adjustable text size, high-contrast mode, accessible forms/buttons/errors, keyboard navigation/focus indicators, screen-reader compatibility, and captions/transcripts for supported video sources.

### Pending
- **Full Hindi UI Chrome Localization (`MVP-UNR-08`):** Whether navigation menus and system UI chrome are localized into Hindi on Day One alongside English/Hindi study content.
- **Theme Token Variants & Typography (`MVP-UNR-14`, `OQ-10`):** Exact CSS color tokens for Dark/High-Contrast modes preserving brand identity and WCAG contrast, plus Latin + Devanagari open-source font pairings.
- **Visual Diagram & PDF Rendering Libraries (`MVP-UNR-13`):** Selection of frontend diagram/chart libraries and bilingual+math+visual PDF export engine.

---

## 8. Database Schema Decisions (Task 1.6)

### Approved
- **Technology-Neutral Logical Schema:** `DATABASE_SCHEMA_AND_RELATIONSHIPS.md` (`v0.1.2`) passed independent technical review, is approved, and is committed and pushed to `origin/master` (`b6d715a`, `2026-12-20`). No database engine, vendor, physical DDL, or migration choice is approved by Task 1.6; technology selection remains deferred to Task 1.8.
- **Shared Workspace Ownership and Attribution:** Shared contributions belong to the workspace rather than the contributor. On account deletion, shared-workspace attribution references use `ON DELETE SET NULL`, display as **“Deleted User”**, and user-identifying mentions are scrubbed. Shared contributions remain available to active members. A sole owner cannot delete their account while other active members remain unless ownership is transferred or the shared workspace is deleted first.
- **Account Deletion Lifecycle:** After the approved account-deletion/purge workflow removes the user's personal data and personal workspaces from active systems, the `USER` row is physically deleted; no terminal user tombstone remains. A sanitized deletion-completion audit event may remain subject to the still-unresolved log-retention period. This does not resolve exact backup or log expiration durations.
- **Canonical Topic Identity and Private Mastery:** Canonical topics support mapping workspace-specific topics to a common identity. Canonical topic mastery is a deterministic, user-private aggregate of that user's own assessment activity across workspaces; shared workspaces and Group AI cannot discover the user's other workspaces, materials, or scores.
- **Lightweight Flashcard Revision History:** Per-card revision history preserves stable flashcard identity and associated revision schedules when a card is edited; it does not require full-deck snapshots for individual card edits.

---

## 9. Security, Privacy & Threat Model Decisions (Task 1.7)

### Approved
- **Design & Requirements Boundary:** `SECURITY_PRIVACY_AND_THREAT_MODEL.md` (`v0.1.0`) is approved, committed, and pushed to `origin/master` (`b83939f`, `2026-12-21`) as a technology-neutral security/privacy **design and requirements document**—not proof that controls are implemented, penetration-tested, or legally certified. Covers 9 threat areas (**61 threat IDs**), 21 asset groups (`AST-01`–`AST-21`), 9 trust boundaries (`TB-01`–`TB-09`), the approved 8-step account-deletion purge sequence, and 10 downstream verification gates (`GATE-AUTH-01`–`GATE-LOG-01`).
- **Technology-Neutral Boundaries:** Keeps database, vector/search, auth provider, LLM/OCR/HWR vendors, queue/broker, KMS, logging, CRDT/OT, PDF/diagram rendering, and package selections strictly deferred to Task 1.8.
- **Cross-Document Conflict Alignment:** Aligns material-deletion isolation with `MVP-041` / Task 1.6 (`DB` Sec. 8.2) rather than earlier `PRD.md` `PDR-004` wording, aligns Day-One collaboration/OCR/HWR/offline/leaderboard scope with `MVP_SCOPE.md` (`v0.1.4`) rather than earlier `PRD.md` Sec. 22 exclusions, and aligns OAuth/Doubt Solver endpoints with the stricter `FRONTEND_BACKEND_AI_COMMUNICATION.md` (`v0.1.1`) contracts rather than simplified `SYSTEM_ARCHITECTURE.md` L.1/L.4 diagrams.

### Open Question
- **New Task 1.7 Open Questions (`SEC-OQ-01`–`SEC-OQ-06`):** Free-text `@Name` mention scrubbing inside shared message bodies on account deletion (`SEC-OQ-01`), browser-side IndexedDB encryption key model (`SEC-OQ-02`), exact password/reset/invite-token TTLs and policy (`SEC-OQ-03`), uploaded binary malware-scanning strategy (`SEC-OQ-04`), formal incident-response SLAs and breach-notification windows (`SEC-OQ-05`), and exact CORS/CSP/cookie header profiles (`SEC-OQ-06`).
- **Carried-Forward Upstream Open Questions:** `OQ-01`, `OQ-02`, `OQ-04`, `OQ-09`, `OQ-12`, `OQ-14`, `MVP-UNR-02`–`05`, `MVP-UNR-09`, `MVP-UNR-11`, `MVP-UNR-15`, and `TU-OQ-06` remain explicitly unresolved without invented answers.

### Deferred
- **Resolved Planning Reference (Closed in Tasks 1.8–1.9):** Engineering stack and package-strategy candidates originally deferred from Task 1.7 to Task 1.8 are now completed in `f0f1c8f` (detailed in **Section 10**), and AI model/inference strategy choices are addressed in `ffd051a` (**Section 11**) with actual model selection, live pricing/quotas, and benchmarking **Deferred to Phase 7**.

---

## 10. Technology Stack & Package Strategy Decisions (Task 1.8)

### Approved
- **Planning & Pinning Strategy Boundary:** `TECH_STACK_AND_PACKAGES.md` (`v0.1.0`) is approved, committed, and pushed to `origin/master` (`f0f1c8f`, `2026-12-21`) as a **proposed planning and package-strategy document**—not installed/tested code or live-verified free-tier pricing. Establishes reproducible lockfile pinning (`pyproject.toml` + `uv.lock`/exact lockfile; `package.json` + `package-lock.json`/`npm ci`; runtime vs. dev separation) with zero fabricated live version numbers (`Pending Installation Verification (Phases 3–4)`).
- **Constraints, Spikes & Gates:** Reaffirms Windows 11 / 8 GB RAM / 512 GB SSD dev compatibility, free-first cost realism, `AuthAdapter`/`JobQueueAdapter`/storage/email/calendar adapter boundaries, **5 pre-implementation spikes** (`SPK-01`–`SPK-05`), and **7 Phase 3–4 verification gates** (`GATE-STACK-01`–`07`).

### Proposed
- **Recommended Engineering Stack (Pending Phase 3–4 Installation Verification):** React + TypeScript + Vite frontend (React Router, TanStack Query, Zustand, React Hook Form + Zod, Tailwind CSS + Radix UI, `react-markdown` + `remark-math` + `rehype-katex` + `rehype-sanitize`, `Dexie.js`/`idb` non-PWA offline store, `Mermaid`/`Recharts`/`React Flow`); Python + FastAPI + Uvicorn + Pydantic + SQLAlchemy + Alembic + `httpx` backend; PostgreSQL (production; remote dev branch or lightweight local Postgres for dev parity) + `pgvector` + native FTS (`tsvector`/GIN, `simple` + `pg_trgm`); PostgreSQL-backed queue or Redis/Valkey + `ARQ` + `APScheduler`; `argon2-cffi`, `Authlib`, `PyJWT`, `cryptography`; `TipTap`/`Yjs` over FastAPI WebSockets; S3-compatible private object storage (`boto3`, R2/B2/local mock), `structlog`; and QA/CI tooling (`Vitest`, RTL, `Playwright`, `@axe-core/playwright`, `ESLint`/`Prettier`/`tsc`, `pytest`, `ruff`, `mypy`, `bandit`, `gitleaks`, `pip-audit`, `npm audit`).

### Open Question
- **Stack & Policy Decisions Remaining Open:** `OQ-02` (direct FastAPI OAuth/JWT vs. Supabase Auth candidate), `PyMuPDF` (AGPLv3) vs. BSD `pypdf` license review, `OQ-04` (YouTube transcript extraction method), `OQ-06` / `MVP-UNR-13` (`WeasyPrint` vs. `Typst` vs. sandboxed Chromium PDF engine & 9-format diagram combo), `MVP-UNR-04`–`06`, `MVP-UNR-11`, `MVP-UNR-15`, and `SEC-OQ-01`–`06`.

### Deferred
- **Deferred to Task 1.9 (Free-First AI Model & Inference Strategy):** Primary/fallback LLMs, multimodal Doubt Solver/vision model, short-answer rubric grading model, multilingual (`EN`/`HI`) embedding model & vector dimension, OCR & handwriting recognition (HWR) benchmarking, API vs. local inference routing (including `PyTorch`/`Hugging Face`), tiered cost/routing caps, and contractual **data-retention vs. no-training** evaluation (`OQ-01`, `MVP-UNR-02`–`03`).
- **Deferred to Production Hardening:** Dedicated cloud KMS / secret-manager service beyond gitignored `.env` (dev) and host encrypted env secrets (early prod).

---

## 11. Free-First AI Model & Inference Strategy Decisions (Task 1.9)

### Approved
- **Strategy & Evaluation-Plan Boundary:** `AI_MODEL_AND_INFERENCE_STRATEGY.md` (`v0.1.0`) is approved, committed, and pushed to `origin/master` (`ffd051a`, `2026-12-21`) as a **planning and evaluation strategy document**—zero live benchmarks, verified API pricing, or guaranteed free-tier quotas are claimed. Covers 11 Day-One AI workloads (`WL-01`–`WL-11`) and all 5 finalized teaching modes.
- **8 GB RAM / Base-Runtime Boundary:** Reconciles `PyTorch`/`Hugging Face` mentions with Windows 11 / 8 GB RAM / 512 GB SSD (`NFR-008`, `RSK-06`) by keeping `PyTorch` and heavy local neural weights out of the base runtime (no GPU/local LLM assumption).
- **Separate Privacy Gates & Core Isolation:** Mandates separate evaluation of **Gate A (no-training)** vs. **Gate B (data-retention / abuse logs / caching / ZDR)** on the exact target tier (`PDR-009`), reaffirms `MEM-004` Group AI isolation (`private_memory_applied = false`), `chunk_id` citation allowlist validation, prompt-injection delimiters (`THR-AI-*`), and zero-payload `AI_USAGE_LOG` accounting.
- **Phase 7 Exit Gates:** Establishes **8 pass/fail exit gates** (`GATE-AI-EVAL-01`–`08`) governing privacy verification, vector dimension alignment, bilingual/math fidelity, OCR/HWR calibration, citation integrity, adversarial/`MEM-004` tests, cost/fallback handling, and 8 GB dev parity.

### Proposed
- **Tiered Routing, Adapters & Evaluation Harness:** 4-tier routing (`Fast/Lightweight`, `Primary/Balanced`, `Strong/Multimodal`, `Fallback/Circuit-Breaker`), 5 swappable backend adapters (`LLMAdapter`, `VisionDoubtAdapter`, `EmbeddingAdapter`, `OCREngineAdapter`, `HandwritingAdapter`) + deterministic `MockAIAdapter`, workspace-scoped `content_sha256` reuse/caching, and **8 benchmark dataset categories** (`DS-01`–`DS-08`).

### Open Question
- **New Task 1.9 Open Questions (`AI-OQ-01`–`AI-OQ-05`):** Embedding re-index migration strategy (`AI-OQ-01`), OCR/HWR low-confidence threshold (`AI-OQ-02`), RAG `insufficient_context` similarity cutoff (`AI-OQ-03`), short-answer grading scale (`AI-OQ-04`), and optional paid-overflow budget cap policy (`AI-OQ-05`).
- **Carried-Forward Open Questions:** Embedding vector dimension (needed before Phase 4 `pgvector` finalization), `OQ-09`/`MVP-UNR-15` fair-use quotas, `OQ-04`, `OQ-12`, `TU-OQ-06`/`09`, and `SEC-OQ-01`–`06`.

### Deferred
- **Deferred to Phase 7 (`Core AI Learning Engine`):** Actual LLM, multimodal Doubt Solver, short-answer grading, embedding, OCR, and HWR model/provider choices, live pricing/quota verification, runtime benchmarking, and Gate A/B contractual verification (`OQ-01`, `MVP-UNR-02`–`03`).
- **Deferred Post-Launch:** Heavy local neural model execution on consumer/student hardware.

---

## 12. Phase 1 Final Approval & Cross-Document Decisions (Task 1.10)

### Approved
- **Formal Phase 1 Blueprint Sign-Off (`2026-12-21`):** `PHASE_1_TECHNICAL_DECISIONS_AND_APPROVAL.md` (`v0.1.0`) is formally approved by **Aditya Kumar Singh** on **`2026-12-21`** and committed/pushed to `origin/master` (`daa3ea8`, `2026-12-21`), closing out the Phase 1 consolidation across Tasks 1.1–1.9 (`d3fa05d` → `ffd051a` / `0d27646`) and authorizing entry to **Phase 2: UI/UX & Design System**. *(Not proof of implementation, security certification, live pricing, or Phase 2 UI design.)*
- **Cross-Document Conflict Resolutions Followed:**
  - *Material Deletion Isolation:* Follows `MVP_SCOPE.md` `MVP-041` / Task 1.6 (`DB` Sec. 8.2) rather than earlier `PRD.md` `PDR-004` wording (deleting one generated material never auto-deletes separately retained originals or shared chunks).
  - *Day-One Scope Elevations:* Follows `MVP_SCOPE.md` (`v0.1.4`) Day-One Launch Gate rather than earlier `PRD.md` Sec. 22 / `NG-05` / `OQ-05` exclusions for shared workspaces/chat, OCR/HWR, calm opt-in/hideable leaderboards, mock exams, Google Calendar, and non-PWA offline access.
  - *API Contract Authority:* Follows standardized versioned routes in `FRONTEND_BACKEND_AI_COMMUNICATION.md` (`v0.1.1`) rather than simplified diagram labels in `SYSTEM_ARCHITECTURE.md` L.1/L.4.
- **Open & Deferred Items Carried Forward Intact:** All `Proposed`, `Open Question`, `Deferred`, and `Assumption` items across Tasks 1.1–1.9 (`OQ-*`, `TU-OQ-*`, `MVP-UNR-*`, `SEC-OQ-01`–`06`, `AI-OQ-01`–`05`, `PyMuPDF` AGPLv3 vs. BSD `pypdf`, `OQ-02`, embedding vector dimension, exact package pins, prod KMS, heavy local neural models, and post-launch exclusions) remain preserved and carried forward to Phases 2–14 without invented answers.

---

## 13. Brand Guidelines & Visual Direction Decisions (Phase 2, Task 2.1)

### Approved
- **Brand Identity & Core Palette:** **Gyaani (ज्ञानी)** (*"Learn Smarter. Remember Better."*), calm retro-modern minimal aesthetic rejecting coaching-institute clutter, paywalls, and exam guarantees; exact core hex palette **`#F3EDDA`**, **`#171717`**, **`#F25623`**, **`#4D4D4D`** (`BRAND_GUIDELINES_AND_VISUAL_DIRECTION.md` `v0.1.0`, approved `2026-12-22`, committed in `0739a00`).
- **Verified WCAG 2.1 Contrast Guardrails:** Mathematically calculated reference checks establish `#171717` on `#F3EDDA` (`15.31:1`), `#4D4D4D` on `#F3EDDA` (`7.22:1`), `#171717` on `#F25623` (`5.23:1`), `#F25623` on `#171717` (`5.23:1`), `#000000` on `#F25623` (`6.13:1`), and ban relying on `#F25623` on `#F3EDDA` (`2.93:1`), `#F3EDDA` on `#F25623` (`2.93:1`), `#FFFFFF` on `#F25623` for normal text (`3.43:1`), or `#4D4D4D` on `#171717` (`2.12:1`).
- **Themes, Accessibility & Honest UI Separation:** **Light**, **Dark** (manual/device, persisted), and **High-Contrast** mode direction targeting **WCAG 2.1 Level AA**; mandatory non-color cues (color + icon/shape + label) for semantic states; strict visual separation of **`verified_pyq`** vs. **`ai_generated`** vs. **`student_created`** badges; unmistakable **Private Individual AI** vs. **Shared Group AI** context pills; and calm opt-in/hideable gamification without panic/hype mechanics.

### Proposed
- **Visual Direction & Identity Details:** Four aesthetic pillars (Paper-Warm Calm, Editorial Precision, Purposeful Warm Accent, Trustworthy Transparency), calm voice/tone do/avoid examples, proposed semantic state color families (success, warning, error, info, low-confidence OCR/HWR/AI, insufficient-data, offline/pending-sync), bilingual `Gyaani` / `ज्ञानी` wordmark lockup options & `1×` cap-height/*shirorekha* clear-space rule, compact app-mark concept direction, uniform-stroke dual-script iconography, visual styling cues for the **5 teaching modes**, and native palette/accessibility styling rules for the **9 visual learning formats**.

### Open Question
- **Phase 2 Open Items Preserved Intact:** `TU-OQ-07` (notes vs. summaries UX distinction), `TU-OQ-09` (Hindi output terminology style), `OQ-10` / `MVP-UNR-08` (full Day-One Hindi UI chrome localization), `OQ-10` / `MVP-UNR-14` (Latin + Devanagari font pairing and Light/Dark/High-Contrast CSS tokens — queued for Task 2.2), plus related cross-phase items `OQ-06`/`MVP-UNR-13`, `TU-OQ-06`, `TU-OQ-03`/`OQ-07`/`MVP-UNR-09`, `AI-OQ-02`, and `TU-OQ-10`.

### Deferred
- **Deferred to Phase 2, Task 2.2:** Concrete Latin + Devanagari font pairing, type ramp, line heights, spacing/grid system, elevation, and derived Light/Dark/High-Contrast CSS custom properties (including darkened `#F25623` Light-mode accent and lightened Dark-mode secondary neutral).
- **Deferred to Later Phase 2 / Phase 3:** SVG logo/wordmark artwork, favicons, icon packs, screen wireframes, component specs, and Tailwind/CSS code.
- **Deferred to Phases 3–12:** Rendered browser and PDF visual/contrast QA (`@axe-core/playwright`, bilingual Devanagari+math export checks).

---

## 14. Design System Tokens & Rules Decisions (Phase 2, Task 2.2)

### Approved
- **Typography Scale, Spacing & Layout Rules:** `DESIGN_SYSTEM_TOKENS_AND_RULES.md` (`v0.1.0`, approved `2026-12-22`, committed in `731fc46`) establishes the `display`–`code` type scale (`16px` root, generous Devanagari/mixed-script line heights, anti-tracking/anti-clipping guardrails, `0.90×`–`1.30×` adjustable text-size tiers per `MVP-038`), `4px`/`8px` spacing scale, max 2-level card nesting, 4/8/12-column responsive grid, border radius scale (`0px`–`9999px`), and flat border-first elevation rules.
- **Verified Light, Dark & High-Contrast Color Tokens (`MVP-UNR-14` Baseline):** Preserves exact core hexes (`#F3EDDA`, `#171717`, `#F25623`, `#4D4D4D`) and adopts mathematically verified semantic token tables across Light, Dark, Light HC, and Dark HC modes — including darkened Light accent text/link/focus **`#AD320B`** (`5.01:1`–`6.49:1`), Light CTA hover/active **`#F56E42`** / **`#E85120`** with `#171717` ink (`6.14:1` / `4.81:1`), Dark lightened secondary neutral **`#C8C1AE`** (`8.00:1`–`9.98:1`), Dark accent text/focus **`#FF7E52`** (`5.72:1`–`7.14:1`), and AAA-targeted HC pairs (`>= 7.0:1`, `#000000` on `#F25623` = `6.13:1`, `#000000` on `#FF7043` = `7.65:1`).
- **Responsive, Touch, Motion & Print Parity Rules:** Mobile-first breakpoints (`bp.xs`–`bp.2xl`) with `320px` / `400%` zoom reflow rule, `44×44px` minimum touch targets, profile/workflow density rules, calm reduced-motion (`prefers-reduced-motion: reduce`), visible `:focus-visible` outlines, and Light-safe print/PDF token mapping.

### Proposed
- **Font Package Choices (Pending Phase 3 & Phase 11 Verification):** `Inter` / `Noto Sans` (Latin) + `Noto Sans Devanagari` + `JetBrains Mono` + KaTeX math fonts (optional `Plus Jakarta Sans` display accent).

### Open Question
- **Preserved Open Items:** `TU-OQ-07` (notes vs. summaries UX distinction), `TU-OQ-09` (Hindi output terminology style), `OQ-10` / `MVP-UNR-08` (full Day-One Hindi UI chrome localization), `OQ-06` / `MVP-UNR-13` (PDF export & 9-format visual diagram engines), and `TU-OQ-06` / `TU-OQ-10` (minor readability & segment behavior validation).

### Deferred
- **Deferred to Phase 3:** Executable CSS custom properties, Tailwind config, JSON token exports, and font package installation/pinning.
- **Deferred to Tasks 2.3–2.11:** Reusable component specs, screen wireframes, interactive prototypes, and SVG logo/icon assets.
- **Deferred to Phases 3–12:** Rendered browser contrast audits (`@axe-core/playwright`), live `200%`/`400%` zoom tests, OS `forced-colors` checks, and bilingual Devanagari+LaTeX PDF export rendering tests.

---

## 15. UI Components & Interaction Patterns Decisions (Phase 2, Task 2.3)

### Approved
- **Component & Interaction Contracts (`v0.1.0`, approved `2026-12-22`, committed in `49c31e7`):** `UI_COMPONENTS_AND_INTERACTION_PATTERNS.md` establishes token-referenced specifications (zero duplicated hex tables, zero code/SVG/wireframes) for:
  - Core form/action controls (5 button variants, inputs, password reveal toggle, auto-grow textarea, select/combobox, file dropzone w/ audio-video/error handling & original-file retention toggle, checkboxes/radios/toggles/segmented/tabs) with bilingual `EN`/`HI` expansion tolerance.
  - Containers & Global App Shell primitives (max 2-level Study Card, modals, destructive confirmation dialogs, drawers, mobile bottom sheets, popovers, tooltips, header w/ theme/text-size/language stub, collapsible sidebar/rail, mobile drawer, breadcrumbs, pagination/load-more).
  - Academic, Provenance & AI patterns (`Verified PYQ` / `AI-Generated` / `Student-Created` badges, Private Individual vs. Shared Group AI pills, validated `chunk_id` citation chips + snippet preview, 5-mode selector, 9-format visual container, canonical `/api/v1/jobs/{job_id}` tracker, and Low-Confidence / Insufficient-Context Banner).
  - Learning, feedback & calm-gamification patterns (toasts, alerts, skeletons, empty/error states, offline/pending-sync indicator, quiz card/options/rubric/palette/5-part explanation, flashcard w/ reduced-motion flip & `44–48px` rating bar, `tabular-nums` hideable timer, Preparation Score neutral insufficient-data state + explainer + disclaimer, and opt-in/hideable leaderboard).
  - Keyboard navigation, focus trapping/restoration, skip-to-content link, essential ARIA roles/live regions, 4-theme parity, `prefers-reduced-motion: reduce`, and `320px` reflow handling.

### Open Question
- **Preserved Open Items:** `TU-OQ-07` (notes vs. summaries UX distinction), `TU-OQ-09` (Hindi output terminology style), `OQ-10` / `MVP-UNR-08` (full Day-One Hindi UI chrome localization), `OQ-06` / `MVP-UNR-13` (PDF export & 9-format visual diagram engines), `TU-OQ-06` / `TU-OQ-10` (minor readability & segment validation), `OQ-08` / `TU-OQ-03` / `MVP-UNR-09` (SM-2 vs. FSRS labels & Prep Score min threshold), `AI-OQ-02` (OCR low-confidence threshold), and `SEC-OQ-03` (password policy rules).

### Deferred
- **Deferred to Tasks 2.4–2.10:** Full screen wireframes, information architecture, and page layouts.
- **Deferred to Phase 3:** SVG logo/wordmark/icon assets, React/TSX components, Radix wiring, and Tailwind/CSS implementation.
- **Deferred to Phases 3–12:** Live `@axe-core/playwright` audits, NVDA/VoiceOver screen-reader passes, `320px`/`400%` zoom QA, and bilingual Devanagari+LaTeX visual checks.

---

## 16. Landing Page Design Decisions (Phase 2, Task 2.4)

### Approved
- **Documentation-Only Landing Page Spec (`v0.1.0`, approved `2026-12-23`, committed in `72c17f0`):** `LANDING_PAGE_DESIGN.md` establishes wireframe, messaging, and Task 2.2 semantic token / Task 2.3 component mapping contracts (zero code, SVGs, or duplicated raw hex tables).
- **Honest Positioning & Anti-Hype Guardrails:** 100% free for students with transparent fair-use limits (no paywall/upsell framing), zero coaching-institute hype, no panic countdowns, no exam rank/cutoff guarantees, no fake testimonials or fabricated user counts, accurate upload scope (`.pdf`, `.pptx`, `.docx`, notes, OCR/HWR, max 1 YouTube URL/chat with accessible transcript; audio/video file uploads excluded; no universal YouTube guarantee), and clear **Private Individual AI** vs. **Shared Group AI** separation (`MEM-004`).
- **Accessibility, Reflow & Theme Parity:** `44×44px` minimum touch floor, `320px` / `400%` zoom reflow with zero horizontal page scrolling, skip-to-content link/landmarks/keyboard/`:focus-visible`/ARIA rules, `prefers-reduced-motion: reduce`, bilingual Devanagari expansion tolerance, and **Light / Dark / Light HC / Dark HC** parity via Task 2.2 tokens only.

### Proposed
- **Section Wireframe Hierarchy & Draft Copy:** 6-section landing page flow — (a) sticky bilingual top nav bar with theme toggle, text-size control stub, language stub, and mobile drawer; (b) Hero with calm headline/tagline (*"Learn Smarter. Remember Better."*), primary/secondary CTAs, and illustrative HTML/CSS preview placeholder; (c) Problem → Solution (4 core learning problems), 4-step workflow, and 3-segment switcher (`School` / `College` / `Competitive Exams`); (d) Core Feature Highlights (5 teaching modes, 9 visual formats, 3 provenance badges, citations/uncertainty, Private vs. Shared AI, calm Day-One essentials); (e) Trust, Privacy, Free-First & Accessibility band; and (f) 7-item FAQ accordion with 4-column desktop / stacked mobile footer.

### Open Question
- **Preserved Phase 2 & Cross-Phase Open Items:** `TU-OQ-07` (notes vs. summaries UX distinction), `TU-OQ-09` (Hindi output terminology style), `OQ-10` / `MVP-UNR-08` (full Day-One Hindi UI chrome localization), `OQ-06` / `MVP-UNR-13` (PDF export & 9-format visual diagram engines), `TU-OQ-06` (minor/younger-student age-gating, guardian consent, and plain-language privacy readability), and `TU-OQ-10` (empirical V1–V3 cohort validation; segment specifics remain unvalidated hypotheses), plus referenced cross-phase items `OQ-09`/`OQ-12`/`MVP-UNR-15` (exact fair-use quotas & log/backup retention windows), `MVP-UNR-04` (legacy `.ppt`/`.doc` & `.txt`/`.md`), `OQ-04` (YouTube transcript method), `AI-OQ-02` (OCR low-confidence threshold), `TU-OQ-03`/`OQ-07`/`MVP-UNR-09` (Preparation Score threshold & SM-2 vs. FSRS), and `MVP-UNR-07` (PYQ/syllabus catalog scope).

### Deferred
- **Deferred to Phase 2, Task 2.5:** Sign-Up, Log-In, Forgot/Reset Password, and Onboarding/Profile-Setup screen wireframes.
- **Deferred to Phase 2, Tasks 2.6–2.10:** Core app screen wireframes (Dashboard, Workspaces, Study Kit, Ask AI/Doubt Solver, Quizzes, Exam Simulation, Planner, Settings).
- **Deferred to Later Phase 2 / Phase 3:** Optional static, non-AI interactive *"Sample Kit Preview"* prototype.
- **Deferred to Phase 3:** Vector logo/wordmark SVG artwork, favicons, icon packs, React/TSX components, Tailwind/CSS implementation, and font bundling.
- **Deferred to Pre-Launch Review:** Final legal review of Privacy Policy, Terms of Service, Fair-Use Policy, Accessibility Statement, and localized Hindi landing copy.
- **Deferred to Phases 3–12:** Live `@axe-core/playwright` audits, NVDA/VoiceOver screen-reader passes, `320px`/`400%` zoom QA, 4-theme screenshot diffing, and print-CSS checks.

---

## 17. Authentication & Onboarding Design Decisions (Phase 2, Task 2.5)

### Approved
- **Documentation-Only Auth & Onboarding Spec (`v0.1.0`, approved `2026-12-23`, committed in `1f1d580`):** `AUTH_AND_ONBOARDING_DESIGN.md` establishes wireframe, flow, security-UX, and Task 2.2 semantic token / Task 2.3 component mapping contracts (zero code, SVGs, or duplicated raw hex tables).
- **Provider-Neutral Auth & Security-UX Guardrails:** Supports **Google OAuth 2.0 / OIDC** (PKCE `S256`, anti-CSRF `state`, OIDC `nonce`, allowlisted `redirect_uri`) and **Email/Password** without locking `OQ-02`; enforces generic non-enumerating errors on login/password-reset/duplicate flows, inline validation on blur/submit, password show/hide toggles, rate-limit cooldowns (`429`), expandable `request_id` on unexpected errors, session-revocation notice on password reset (`THR-AUTH-08`), offline honesty, no fake urgency, and strictly unchecked consent defaults (`Terms`/`Privacy`, `ai_training_opt_in = false`, `leaderboard_opt_in = false`).
- **Accessibility, Reflow & Theme Parity:** `WCAG 3.3.8` paste-friendly inputs with `autocomplete`/`inputmode` contracts, `44×44px` minimum touch floor, `320px` / `400%` zoom reflow with zero horizontal scrolling, `aria-invalid`/`aria-describedby`/`aria-live` announcements, focus move on onboarding step change, `:focus-visible`, `prefers-reduced-motion: reduce`, Devanagari expansion tolerance, and **Light / Dark / Light HC / Dark HC** parity via Task 2.2 tokens only.

### Proposed
- **Shell & 5-Screen Wireframe Hierarchy:** Calm centered editorial Auth Card shell (`max-w 440px–480px`) with bilingual `Gyaani | ज्ञानी` lockup, `← Back to Home`, and theme/text-size/language-stub header controls; desktop & mobile wireframes across `/signup`, `/login`, `/verify-email` (masked email + `tabular-nums` resend cooldown + verified/expired states), `/forgot-password` + `/reset-password` (neutral confirmation + dual toggles), and skippable 3-step `/onboarding` stepper (study profile/language/density, theme/text-size live bilingual+math preview, plain-language privacy/memory/Group AI summary).

### Open Question
- **Preserved Phase 2 & Cross-Phase Open Items:** `OQ-02` (direct FastAPI auth vs. Supabase Auth candidate), `SEC-OQ-03` (password complexity/min length, email-verification hard- vs. soft-gate, reset/invite TTLs, session/refresh `Max-Age`), `TU-OQ-06` (minor/younger-student age-gating, guardian consent, plain-language privacy notice readability), `OQ-10` / `MVP-UNR-08` (full Day-One Hindi UI chrome localization), `TU-OQ-09` (Hindi output terminology style), and `TU-OQ-10` (empirical V1–V3 cohort validation; segment/density assumptions unvalidated), plus `SEC-OQ-06` (CORS/CSP/`SameSite` profile), `OQ-09`/`OQ-12`/`MVP-UNR-15` (auth/resend rate limits & log/backup retention TTLs), and `MVP-UNR-11`/`SEC-OQ-02` (offline IndexedDB wipe & optional encryption on logout).

### Deferred
- **Deferred to Phase 2, Task 2.6:** Main Dashboard & Navigation Shell (empty first-run dashboard, collapsible sidebar, mobile drawer, customizable widgets, School/College/Competitive layouts).
- **Deferred to Phase 2, Tasks 2.7–2.10:** Remaining core app screen wireframes (Workspaces, Study Kit, Ask AI/Doubt Solver, Quizzes, Exam Simulation, Planner, Settings).
- **Deferred to Phase 3:** SVG wordmark/Google icon/uniform-stroke assets, React/TSX components, Tailwind/CSS, React Hook Form + Zod wiring, and font bundling.
- **Deferred to Phase 5:** Live auth backend, PKCE/`state`/`nonce` validation, refresh-token rotation + reuse detection, password KDF (`argon2-cffi`), email delivery, and `GATE-AUTH-01` tests.
- **Deferred to Pre-Launch Review:** Final legal review of Privacy Policy, Terms of Service, Fair-Use Policy, and minor/guardian-consent disclosures.
- **Deferred to Phases 3–12:** Live `@axe-core/playwright` audits, NVDA/VoiceOver screen-reader passes, `320px`/`400%` zoom QA, and 4-theme screenshot diffing.

---

## 18. Dashboard & Navigation Shell Decisions (Phase 2, Task 2.6)

### Approved
- **Documentation-Only Dashboard & Shell Spec (`v0.1.0`, approved `2026-12-23`, committed in `3392a98`):** `DASHBOARD_AND_NAVIGATION_DESIGN.md` establishes persistent Global App Navigation Shell and `/dashboard` wireframe, widget, state, and Task 2.2 semantic token / Task 2.3 component mapping contracts (zero code, SVGs, or duplicated raw hex tables).
- **Honesty, Privacy & Accessibility Guardrails:** Non-color active nav state (left accent bar + bold label + pill, `aria-current="page"`), keyboard-accessible **Customize Dashboard** mode (explicit Move Up/Down + Show/Hide alongside optional pointer drag), neutral **`"Not enough data yet"`** Preparation Score (never `0%`/red below threshold; persistent no-exam-guarantee disclaimer; strictly private `Self`), calm opt-in/hideable gamification (**`leaderboard_opt_in = false` default**, zero panic alerts), strict offline honesty (cached reading/review allowed; live AI/uploads disabled w/ tooltips), `44×44px` minimum touch floor, `320px`/`400%` zoom reflow, skip-to-content/landmarks/ARIA/`prefers-reduced-motion`, Devanagari expansion tolerance, and **Light / Dark / Light HC / Dark HC** parity via Task 2.2 tokens only.

### Proposed
- **Shell, Grid & 4-State Layout Hierarchy:** Collapsible desktop sidebar (`240px–264px`) / icon rail (`64px–72px` w/ tooltips) + `56px–64px` top header + focus-trapped mobile drawer; 12-col `/dashboard` grid (`8` left / `4` right, max `1280px–1440px`) with Quick Actions row, 8-widget default order `(a)`–`(h)`, 3 cohort default profiles (`School` / `College` / `Competitive Exams` — behavioral assumptions unvalidated pending `TU-OQ-10`), and 4 key states (First-Run Empty, Loading Skeleton, Offline/Pending Sync, Unexpected Error w/ Retry & expandable `request_id`).

### Open Question
- **Preserved Phase 2 & Cross-Phase Open Items:** `TU-OQ-07` (notes vs. summaries UX distinction), `TU-OQ-09` (Hindi output terminology style), `OQ-10` / `MVP-UNR-08` (full Day-One Hindi UI chrome localization), `TU-OQ-03` / `OQ-07` / `MVP-UNR-09` (Preparation Score formula, min assessment threshold, SM-2 vs. FSRS, anti-guessing XP rules), `TU-OQ-10` (empirical V1–V3 cohort validation), and `OQ-09` / `MVP-UNR-15` (exact fair-use quotas & retention windows), plus `TU-OQ-02` (active study-time idle rule), `TU-OQ-08` (goal types & burnout-safe missed-goal rules), `MVP-UNR-05` (global search indexing & workspace limits), `MVP-UNR-11` / `SEC-OQ-02` (offline caching & encryption), and `OQ-06` / `MVP-UNR-13` (PDF & diagram engines).

### Deferred
- **Deferred to Phase 2, Tasks 2.7–2.10:** Core screen wireframes (Workspaces & material library, Study Kit & editable materials, Ask AI/Doubt Solver, Quizzes/Question Bank/Exam Simulation, Revision Queue, Planner & Calendar, Saved History & Settings/Memory Inspector).
- **Deferred to Phase 3:** SVG logo/wordmark/icon artwork, React/TSX components, Tailwind/CSS, Radix wiring, Drag-and-Drop lib integration, and font bundling.
- **Deferred to Phases 9–10:** Live backend analytics, deterministic Preparation Score calculation, SM-2/FSRS engine, anti-guessing XP, and active study-timer reporting.
- **Deferred to Phases 3–12:** Live `@axe-core/playwright` audits, NVDA/VoiceOver screen-reader passes, `320px`/`400%` zoom QA, and 4-theme screenshot diffing.

---

## 19. Workspace & Material Library Decisions (Phase 2, Task 2.7)

### Approved
- **Documentation-Only Workspace, Library & Study-Kit Spec (`v0.1.0`, approved `2026-12-23`, committed in `c25d5b0`):** `WORKSPACE_AND_MATERIAL_LIBRARY_DESIGN.md` establishes `/workspaces`, upload/ingestion modal, split-pane reader/editable study-kit wireframes, states, and Task 2.2 semantic token / Task 2.3 component mapping contracts (zero code, SVGs, or duplicated raw hex tables).
- **RBAC, Attribution, Retention & Grounding Guardrails:** Personal vs. Shared Group workspace separation with `Owner`/`Editor`/`Viewer` + independent `can_comment` flag (never a role), **`"Deleted User"`** attribution (`ON DELETE SET NULL`), **`MVP-041`** non-cascade delete safeguard (`Cancel` default focus; deleting a generated material never auto-deletes a separately retained original or shared chunks), mandatory per-upload retain-vs-delete original radio (`PDR-002`), inline rejection of audio/video uploads (`MVP-008`), max **1 YouTube URL/chat** (caption-accessible), validated `chunk_id` citations only (`AIR-002`, `MVP-009`), **Private Individual AI** vs. **Shared Group AI** pill (`MEM-004`), lightweight non-destructive **Version History** restore (`MVP-010`, `011`), `44×44px` touch floor, `320px`/`400%` zoom reflow, and **Light / Dark / Light HC / Dark HC** parity via Task 2.2 tokens only.

### Proposed
- **Layouts & Flows:** `/workspaces` 3-col nested Folder Tree + 9-col search/filter/sort + `Grid | List` + explicit pagination/`Load More`; Upload Modal (`>= bp.md`) / Bottom Sheet (`< bp.md`); desktop resizable split-pane reader (`role="separator"`, collapsible Source Viewer) + mobile `Study Kit | Source` toggle; right-hand Version History slide-over drawer.

### Open Question
- **Preserved Phase 2 & Cross-Phase Open Items:** `TU-OQ-07` (notes vs. summaries UX distinction), `TU-OQ-09` (Hindi output terminology style), `OQ-10` / `MVP-UNR-08` (full Day-One Hindi UI chrome localization), `OQ-13` / `MVP-UNR-04` (legacy `.ppt`/`.doc` & `.txt`/`.md` extensions), `AI-OQ-02` (numeric `ocr_confidence` threshold), `MVP-UNR-05` (workspace sharing limits, invite mechanics, search indexing & moderation), `OQ-06` / `MVP-UNR-13` (PDF export & 9-format visual diagram engines), and `TU-OQ-10` (empirical V1–V3 cohort validation), plus `MVP-UNR-06` (CRDT/OT lib & WS sync), `OQ-04` (YouTube transcript lib), `OQ-09` / `MVP-UNR-15` (numeric fair-use quotas), `MVP-UNR-11` / `SEC-OQ-02` (offline caching & encryption), and `OQ-14` / `MVP-UNR-09` (deletion impact on aggregate analytics).

### Deferred
- **Deferred to Phase 2, Tasks 2.8–2.10:** Ask AI / Doubt Solver, Quiz / Question Bank / Exam Simulation, Revision Queue, Planner & Calendar, Saved History, and Settings / Memory Inspector wireframes.
- **Deferred to Phase 3:** SVG icons/wordmarks, React/TSX components, Tailwind/CSS, `TipTap`/`Yjs` collaborative editor wiring, KaTeX & diagram renderer packages.
- **Deferred to Phase 6:** Backend multi-document/OCR/HWR/YouTube ingestion pipeline, parser sandboxing (`PyMuPDF` vs. `pypdf` license review), async PDF export engine, and signed URLs.
- **Deferred to Phases 3–12:** Live `@axe-core/playwright` audits, NVDA/VoiceOver screen-reader passes, `320px`/`400%` zoom QA, 4-theme screenshot diffing, and bilingual PDF visual checks.

---

## 20. Quiz, Flashcard & Ask AI Interface Decisions (Phase 2, Task 2.8)

### Approved
- **Documentation-Only Practice, Revision & Ask AI Spec (`v0.1.0`, approved `2026-12-23`, committed in `879ecca`):** `QUIZ_FLASHCARD_AND_ASK_AI_DESIGN.md` establishes `/practice`, `/revision`, and Ask AI / Doubt Solver wireframes, states, and Task 2.2 semantic token / Task 2.3 component mapping contracts (zero code, SVGs, or duplicated raw hex tables).
- **Provenance, Isolation, Offline & Accessibility Guardrails:** Strict **`Verified PYQ`** / **`AI-Generated`** / **`Student-Created`** separation (`MVP-052`; AI-Generated never borrows Verified PYQ styling), **5-part wrong-answer feedback** (`MVP-033`), calm distraction-free **Exam Simulation** (`MVP-053`, `Cancel` default focus on confirm-submit, uncertain-pattern prompt), **`Manual`** vs. **`AI-Recommended`** decks (`MVP-023`), reduced-motion flashcard flip + **`44–48px` recall rating bar**, **`"Deleted User"`** attribution (`FLASHCARD_REVISION` preserves stable card ID & schedule), **`MEM-004`** Private Individual vs. Shared Group AI isolation (`Owner`/`Editor` prompt Group AI; `Viewer` read-only in Group AI), validated `chunk_id` citations only (`AIR-002`, `"Source removed"` fallback), honest **`"Not enough information in your materials"`** fallback (`AIR-003`), max **1 YouTube URL/chat** (caption-accessible), offline cached flashcards playable via `client_event_id` while live AI/Doubt Solver/grading/generation stay disabled w/ tooltips (`MVP-047`), `44×44px` touch floor, `320px`/`400%` zoom reflow, and **Light / Dark / Light HC / Dark HC** parity via Task 2.2 tokens only.

### Proposed
- **Layouts, Streaming & Ergonomics:** `/practice` 8+4 col generator/quiz/palette layout & mobile Palette Bottom Sheet; `/revision` centered Flip-Card (`max-w 640px`) + 2×2 mobile / 4-up desktop rating bar + calm session-complete summary copy; Ask AI docked right side drawer (`400px–480px` on `>= bp.lg`) / full-height sheet (`max 92vh` on `< bp.md`); optional Ask AI FastAPI SSE streaming (`stream: true`, citation validation before emission); input-safe keyboard shortcut mappings (`Space`/`Enter` flip, `1–4` post-flip rating, `Enter`/`Ctrl+Enter` send, `Escape` close).

### Open Question
- **Preserved Phase 2 & Cross-Phase Open Items:** `TU-OQ-03` / `OQ-07` (Preparation Score formula, min threshold & weak-topic cutoffs), `TU-OQ-04` (wrong-answer additional practice reserve vs. on-demand & quotas), `TU-OQ-05` (competitive exam question-pattern depth), `TU-OQ-07` (notes vs. summaries UX distinction), `TU-OQ-09` (Hindi output terminology style), `TU-OQ-10` (empirical V1–V3 cohort validation), `OQ-08` / `MVP-UNR-09` (SM-2 vs. FSRS algorithm, recall scale, reminder channel & anti-guessing XP), `OQ-10` / `MVP-UNR-08` (full Day-One Hindi UI chrome localization), `AI-OQ-02` (numeric `ocr_confidence` threshold), `AI-OQ-03` (RAG `insufficient_context` similarity cutoff), and `AI-OQ-04` (short-answer grading scale), plus `MVP-UNR-07` (PYQ/syllabus catalog scope), `OQ-04` (YouTube transcript lib), `OQ-09` / `MVP-UNR-15` (numeric fair-use quotas), and `MVP-UNR-11` / `SEC-OQ-02` (offline caching & encryption).

### Deferred
- **Deferred to Phase 2, Tasks 2.9–2.10:** Detailed wireframes for Revision Queue, Adaptive Planner & Two-Way Google Calendar, Saved History, and Settings / Personalization & Memory Inspector.
- **Deferred to Phase 3:** SVG icons/badges, React/TSX components, Tailwind/CSS, KaTeX rendering wiring, and state hooks.
- **Deferred to Phases 7–9:** Quiz/flashcard/Ask AI/Doubt Solver backend, LLM/OCR/HWR adapters, `DS-01`–`DS-08` benchmarks, Gate A/B privacy checks, and short-answer rubric grading.
- **Deferred to Phases 3–12:** Live `@axe-core/playwright` audits, NVDA/VoiceOver screen-reader passes, `320px`/`400%` zoom QA, and 4-theme screenshot diffing.

---

## 21. Analytics, Goals & Revision Decisions (Phase 2, Task 2.9)

### Approved
- **Documentation-Only Analytics, Goals & Revision Spec (`v0.1.0`, approved `2026-12-23`, committed in `340f60b`):** `ANALYTICS_GOALS_AND_REVISION_DESIGN.md` establishes `/analytics`, `/planner`, and `/revision` queue overview wireframes, states, and Task 2.2 semantic token / Task 2.3 component mapping contracts (zero code, SVGs, or duplicated raw hex tables).
- **Privacy, Honesty, Planner & Accessibility Guardrails:** Strictly private `Self` **Preparation Score** (`APR-001`–`003`, neutral `"Not enough data yet"` never `0%`/red, persistent no-exam-rank/cutoff-guarantee disclaimer), private cross-workspace **`CANONICAL_TOPIC_MASTERY`** (`MEM-004`), provenance-filtered quiz history (`MVP-052`), **color-blind-safe charts + accessible data-table fallback** (`WCAG 1.4.1`), multi-goal tracking (`MVP-026`), mandatory **Conflict Detection & User Approval** before rescheduling (`MVP-043`, `Reject / Keep Mine` default focus — never silently overwrites), two-way **Google Calendar Sync** w/ `(calendar_connection_id, idempotency_key)` & `Disconnect` `Cancel`-default confirm, **`Manual`** vs. **`AI-Recommended`** revision queue (`MVP-023`), opt-in/hideable Streak/Goal/Leaderboard (**`leaderboard_opt_in = false` default**, zero panic copy, `MVP-031`/`046`), offline cached revision queue via `client_event_id` while live Calendar sync & analytics recompute stay paused (`MVP-047`), `44×44px` touch floor, `320px`/`400%` zoom reflow, and **Light / Dark / Light HC / Dark HC** parity via Task 2.2 tokens only.

### Proposed
- **Layouts & Micro-Patterns:** `/analytics` 12-col full Score + 7+5 Mastery/Time + History table; `/planner` 5+7 col Goals/Schedule + full-width Calendar card + mobile `Goals | Schedule | Sync` tabs; `Chart | Table` segmented toggle; 1-line *"Why this is recommended"* rationale copy; scoped partial-widget error cards so one failing panel never blanks the page.

### Open Question
- **Preserved Phase 2 & Cross-Phase Open Items:** `TU-OQ-02` (active study-time measurement & idle timeout), `TU-OQ-03` / `OQ-07` (Preparation Score formula, min threshold & weak-topic cutoffs), `TU-OQ-07` (notes vs. summaries UX distinction), `TU-OQ-08` (goal-type granularity & burnout-safe missed-goal rules), `TU-OQ-09` (Hindi output terminology style), `TU-OQ-10` (empirical V1–V3 cohort validation), `OQ-08` / `MVP-UNR-09` (SM-2 vs. FSRS algorithm, intervals, reminder channel in-app vs. email & anti-guessing XP), `OQ-10` / `MVP-UNR-08` (full Day-One Hindi UI chrome localization), and `OQ-14` (material-deletion impact on aggregate historical analytics).

### Deferred
- **Deferred to Phase 2, Tasks 2.10–2.11:** Settings / Personalization & Memory Inspector, Saved History, responsive tablet/mobile layout audit, and final Phase 2 screen sign-off.
- **Deferred to Phase 3:** SVG chart/calendar icons, React/TSX components, Tailwind/CSS, chart library wiring (`Recharts` candidate), and state hooks.
- **Deferred to Phases 9–11:** Backend analytics engine, deterministic Preparation Score, SM-2/FSRS scheduler, adaptive planner conflict engine, reminder dispatcher, and two-way Google Calendar OAuth sync.
- **Deferred to Phases 3–12:** Live `@axe-core/playwright` audits, NVDA/VoiceOver screen-reader passes, `320px`/`400%` zoom QA, and 4-theme screenshot diffing.

---

## 22. Responsive Tablet & Mobile Layouts Decisions (Phase 2, Task 2.10)

### Approved
- **Documentation-Only Responsive Audit & Layout Spec (`v0.1.0`, approved `2026-12-23`, committed in `43aab9a`):** `RESPONSIVE_TABLET_AND_MOBILE_LAYOUTS.md` consolidates cross-screen responsive rules across Tasks 2.4–2.9 with zero code, SVGs, or duplicated raw hex tables.
- **Breakpoint, Touch, Reflow, Offline & Theme Guardrails:** Unified `bp.xs`–`bp.2xl` breakpoint & Task 2.6 shell matrix (mobile focus-trapped Drawer, tablet collapsible Icon Rail `64px–72px`, desktop expanded Sidebar `240px–264px`, sticky header `44×44px` hit targets), Exam Simulation distraction-free exception (`MVP-053`), **`44×44px` touch floor w/ `8px` gap**, **`320px`/`400%` zoom reflow (`WCAG 1.4.10`)** w/ contained scroll wrappers, **`16px` minimum mobile input font**, Devanagari + LaTeX **`1.65–1.75` line height & ~25–40% expansion tolerance**, slim mobile offline sub-banner (`client_event_id` queue & tap-accessible disabled reasons), `prefers-reduced-motion: reduce`, and **Light / Dark / Light HC / Dark HC** parity via Task 2.2 semantic tokens only.

### Proposed
- **Multi-Pane & Mobile Ergonomics:** Portrait↔landscape state preservation and compact short-landscape padding (`height < 500px`), virtual-keyboard `dvh` composer clearance, safe-area insets on notched devices, and specific multi-pane transition caps (Ask AI `max 92vh` bottom sheet on `< bp.md` → `420px` slide-over drawer on `bp.md` → `400px–480px` docked side panel on `>= bp.lg`; tablet `45%/55%` split option for Study Kit reader).

### Open Question
- **Preserved Phase 2 & Cross-Phase Open Items:** `TU-OQ-02`–`10`, `OQ-07`, `OQ-08`, `OQ-10`, `OQ-14`, `MVP-UNR-08`, `MVP-UNR-09`, and `AI-OQ-02`–`04`.

### Deferred
- **Deferred to Phase 2, Task 2.11:** Final Phase 2 review and approval of key screens (plus Settings / Saved History audit consolidation before closing Phase 2).
- **Deferred to Phase 3:** Responsive CSS media queries, Tailwind breakpoint config, `dvh`/safe-area utilities, React/TSX components, SVG icons, and font bundling.
- **Deferred to Phases 3–12:** Live mobile/tablet browser testing (iOS Safari, Android Chrome, Windows Edge/Firefox), virtual-keyboard checks, `@axe-core/playwright`, NVDA/VoiceOver, `320px`/`400%` zoom QA, and 4-theme screenshot diffing.

---

## 23. Phase 2 Exit Gate & Approval Decisions (Phase 2, Task 2.11)

### Approved
- **Phase 2 UI/UX Review & Approval Package (`v0.1.0`, approved `2026-12-23`, committed in `4b4dfad`):** `PHASE_2_UI_UX_REVIEW_AND_APPROVAL.md` consolidates **Tasks 2.1–2.10** (`0739a00`/`9db06eb` through `43aab9a`/closure `e4988e7`), completes the Key Screens Cross-Audit Matrix and consistency/gap check (`P2-EXIT-01`–`12` passed), closes **Phase 2 (`11/11`, closure `b10b8eb`)**, and authorizes entry to **Phase 3: Project Foundation & Frontend**. *(Not frontend code, SVG artwork, or live accessibility certification.)*

### Proposed
- **Phase 3 Implementation Standardizations:** Define dedicated semantic token **`accent.onBg`** (`#171717` in Light & Dark, `#000000` in Light HC & Dark HC) for all `accent.bg` button/pill ink (preventing `dark.text.primary` `#F3EDDA` on `#F25623`, which fails at `2.93:1`); standardize one canonical slot order for 5-part wrong-answer feedback slots 3 & 4 across Tasks 2.3/2.8; retain `max 85vh` standard picker sheets vs. `max 92vh` Ask AI chat sheet caps; adopt Task 2.10's **`bp.md` Collapsed Icon Rail (`64px–72px`)** default; and optionally run a non-blocking bulk header-sync pass for stale pre-closure headers on Tasks 2.1–2.10.

### Open Question
- **Preserved Phase 2 & Cross-Phase Open Items:** `TU-OQ-02`–`10`, `OQ-06`–`10`, `OQ-13`, `OQ-14`, `MVP-UNR-04`–`06`, `08`, `09`, `13`, `AI-OQ-02`–`04`, and `SEC-OQ-03`, plus adjacent Phase 1 open items (`OQ-02`, `OQ-04`, `MVP-UNR-07`, `MVP-UNR-11`/`SEC-OQ-02`, `PyMuPDF` AGPLv3 vs. BSD `pypdf`, `SEC-OQ-01`, `SEC-OQ-04`–`06`, `AI-OQ-01`, `AI-OQ-05`, embedding vector dimension, and `MVP-UNR-14` live browser/forced-colors QA).

### Deferred
- **Deferred to Phase 3 (`Project Foundation & Frontend`):** React/Vite/TypeScript setup, Tailwind breakpoints & CSS custom properties (incl. `accent.onBg` token wiring), JSON token exports, SVG logo/wordmark/icon artwork, KaTeX & chart library wiring, font bundling, `dvh`/safe-area utilities, and implementation-time secondary routes (`/settings`, `/history`).
- **Deferred to Phases 4–11:** Backend database, auth (`OQ-02`, `SEC-OQ-03`), ingestion/PDF (`OQ-06`, `OQ-13`), AI routing/benchmarks (`OQ-01`, Gate A/B), real-time collaboration/modals (`MVP-UNR-05`/`06`, Phase 8), revision (`OQ-08`), analytics (`TU-OQ-02`/`03`), standalone `/timer` correction modal (`MVP-044`), goals/reminders/Calendar sync, and legal policy review.
- **Deferred to Phases 3–12:** Live browser & mobile/tablet device QA, virtual-keyboard checks, `@axe-core/playwright`, NVDA/VoiceOver, `320px`/`200%`–`400%` zoom checks, OS `forced-colors` checks, bilingual PDF visual QA, and 4-theme screenshot diffing.

---

## 24. Phase 3 Task Breakdown & Foundation Planning Decisions (`2026-12-24`)

### Approved
- **8-Task Phase 3 Execution Breakdown (`Tasks 3.1–3.8`, approved `2026-12-24`, committed in `e0cf677`):**
  - **3.1:** Frontend Scaffolding & Tooling (React + Vite + TypeScript, lint/format, `.gitignore`, `.env.example`, dev/build check).
  - **3.2:** Design Tokens, Fonts & 4-Theme CSS (Light, Dark, Light HC, Dark HC, `bp.xs`–`bp.2xl`, `Inter`/`Noto Sans` + `Noto Sans Devanagari` + `JetBrains Mono`, `0.90×`–`1.30×` text scaling, `dvh`/safe-area, dedicated **`accent.onBg`**: `#171717` Light/Dark, `#000000` HC).
  - **3.3:** Routing, Placeholder API Client & App State (routes, typed mock API w/ `request_id` error shape, offline detection, theme/text-size context).
  - **3.4:** Reusable UI Components (Task 2.3 components, `16px+` mobile inputs, modal/confirm `Cancel` default, provenance badges, Private/Shared AI pill, `chunk_id` citations, Job Tracker, Low-Confidence Banner, sheet caps `85vh` / `92vh`).
  - **3.5:** App Shell & Responsive Navigation (sticky header, `44×44px` hit targets, desktop sidebar, tablet `bp.md` collapsed Icon Rail, mobile drawer, Exam Sim header).
  - **3.6:** Landing, Auth & Onboarding Screens (unchecked consent defaults: `ai_training_opt_in = false`, `leaderboard_opt_in = false`).
  - **3.7:** Core App Screens w/ Mock Data (`/dashboard`, `/workspaces` split-pane reader, `/practice`, `/revision`, Ask AI overlay, `/analytics`, `/planner`, `/history`).
  - **3.8:** Phase 3 Build Check, Responsive QA & Exit Gate.
- **Task 3.1 Frontend Scaffold (`766b194`, `2026-12-24`):** `frontend/` scaffolded with React (`^19.3.1`), Vite (`^8.4.6`), TypeScript (`^6.0.3`), ESLint (`^10.17.0`), Prettier (`^3.10.3`), `.gitignore`, and `.env.example` (`16 files changed, 3059 insertions(+)`; `0` vulnerabilities; `eslint`, `prettier --check`, and `tsc -b && vite build` passed).
- **Dev Guardrails (`32ef893`, `2026-12-24`):** Workspace-only `ponytail` skills (`.agents/skills/ponytail*`) and `AGENTS.md` guardrails (`full` default, surgical changes, Gyaani requirements/WCAG/security override shortcuts) committed as dev tooling only (excluded from app dependencies).
- **Task 3.2 Design Tokens & 4-Theme CSS (`728f7d0`, `2026-12-24`):** Implemented `frontend/src/styles/tokens.css`, `frontend/src/styles/base.css`, and updated `frontend/src/main.tsx` (`3 files changed, 508 insertions(+), 1 deletion(-)`; `prettier --check`, `eslint`, and `tsc -b && vite build` passed). Locks dedicated **`--accent-on-bg`** (`#171717` Light/Dark, `#000000` Light HC/Dark HC), `[data-theme]` 4-theme parity, `[data-text-scale="0.90|1.00|1.15|1.30"]`, `100dvh`/safe-area, `16px+` mobile inputs, `:lang(hi)` rules, HC double focus ring, and `prefers-reduced-motion: reduce`.
- **Task 3.3 Routing, Mock API Client & App State (`8259b86`, `2026-12-24`):** Installed `react-router-dom` (`^7.18.8`, `0` vulnerabilities) and implemented `PreferencesContext.tsx`, `useOnlineStatus.ts`, `api/types.ts`, `api/client.ts` (canonical `request_id` error shape), and `routes/AppRoutes.tsx` (15 approved routes + `*` fallback) (`9 files changed, 401 insertions(+), 11 deletions(-)`; `prettier --check`, `eslint`, and `tsc -b && vite build` passed).
- **Task 3.4 Reusable UI Components (`50caf9c`, `2026-12-24`):** Implemented 12 modular files under `frontend/src/components/` (`Button`, `Input`/`TextArea`, `StudyCard`, `Modal`/`ConfirmDialog` w/ `Cancel` default focus, `Drawer`/`BottomSheet` w/ `85vh`/`92vh` caps, `ProvenanceBadge`, `AiContextPill`, `CitationChip`, `JobTracker`, `LowConfidenceBanner`, `components.css`, `index.ts`) using Task 3.2 semantic tokens only (zero new npm packages; `12 files changed, 1364 insertions(+)`; `prettier --check`, `eslint`, and `tsc -b && vite build` passed).
- **Task 3.5 App Shell & Responsive Navigation (`9fd80a5`, `2026-12-24`):** Implemented `frontend/src/layouts/AppShell.tsx` & `layouts.css` (skip-to-main link, sticky header w/ `44×44px` hit targets, search modal stub, Theme/Text-Size controls, conditional offline sub-banner, `bp.md` `64px` Icon Rail, `bp.lg+` `240px` collapsible Sidebar, focus-trapped mobile `Drawer`, and `variant="exam"` per `MVP-053`), removed temporary global `main` rule from `base.css`, and wired authenticated routes in `AppRoutes.tsx` (zero new npm packages; `4 files changed, 773 insertions(+), 33 deletions(-)`; `prettier --check`, `eslint`, and `tsc -b && vite build` passed).
- **Task 3.6 Landing, Auth & Onboarding Screens (`011b533`, `2026-12-25`):** Implemented `frontend/src/pages/` (`pages.css`, `LandingPage.tsx`, `AuthPages.tsx`, `OnboardingPage.tsx`, `index.ts`) and wired `/`, `/login`, `/signup`, `/verify-email`, `/forgot-password`, `/reset-password`, and `/onboarding` in `AppRoutes.tsx` (`6 files changed, 3051 insertions(+), 33 deletions(-)`; zero new npm packages; zero raw hexes in `pages/`; `prettier --check`, `eslint`, and `tsc -b && vite build` passed). Preserves unchecked consent defaults (`ai_training_opt_in = false`, `leaderboard_opt_in = false`), `WCAG 3.3.8` paste-friendly inputs, non-enumerating errors/confirmations, and 45s resend cooldown stub.
- **Task 3.7 Core App Screens w/ Mock Data (`86e97ae`, `2026-12-25`):** Implemented `frontend/src/data/mockAppData.ts` and core app screens (`DashboardPage.tsx`, `WorkspacesPage.tsx`, `PracticePage.tsx`, `RevisionPage.tsx`, `InsightsPages.tsx`, `SettingsPage.tsx`), appended semantic `gy-app-*`/`gy-ws-*` rules to `pages.css`, and wired all 8 authenticated routes in `AppRoutes.tsx` inside `<AppShell>` (`10 files changed, 2178 insertions(+), 85 deletions(-)`; zero new npm packages; zero raw hexes; `prettier --check`, `eslint`, and `tsc -b && vite build` passed).
- **Task 3.8 Build Check, Audit Cleanup & Phase 3 Exit Gate (`eb09adc`, `2026-12-26`):** Completed read-only audit (`0` raw hexes outside `tokens.css`; `dark-hc` `#ff8760` hover verified `8.89:1` AAA) and 4 low-risk cleanup fixes: deleted unused `frontend/src/index.css`, moved `.gy-standalone-main` from `layouts.css` into `base.css`, inverted `.gy-btn--destructive:hover` using semantic error tokens (`6.67:1`–`11.02:1`), and added unmount focus-restore cleanup (`openerRef.current?.isConnected`) to `Modal`, `ConfirmDialog`, `Drawer`, and `BottomSheet` (`6 files changed, 56 insertions(+), 61 deletions(-)`; zero new npm packages; `prettier --check`, `eslint`, and `tsc -b && vite build` passed). **Phase 3 (`8/8`) is Completed.**
- **Task 4.1 Python Venv & FastAPI Service (`9a0642b`, `2026-12-27`):** Created root `.gitignore` (`backend/.venv/`, `__pycache__/`, `*.pyc`, `.env`), `backend/requirements.txt` (`fastapi`, `uvicorn`), `backend/app/__init__.py`, and `backend/app/main.py` (`GET /health` -> `{"status": "ok"}`) (`4 files changed, 22 insertions(+)`; pushed to `origin/master`). Installed Python `3.13.5`, `fastapi 0.168.5`, `uvicorn 0.58.0` into gitignored `backend/.venv/`; `GET /health` verified `200` `{"status":"ok"}` via in-process ASGI check.
- **Task 4.2 Backend Modules & Configuration Structure (`b7608de`, `2026-12-27`):** Created subpackage markers (`api/`, `core/`, `db/`, `services/`), frozen `Settings` dataclass & `get_settings()` in `backend/app/core/config.py`, wired `Settings` (`title`, `version`) into `backend/app/main.py`, and added non-secret `backend/.env.example` (`7 files changed, 42 insertions(+), 1 deletion(-)`; pushed to `origin/master`; zero new external dependencies; `GET /health` verified `200` `{"status":"ok"}` via in-process ASGI check).
- **Task 4.3 Database & Migration Workflow (`d0f7f1c`, `2026-12-30`):** Added `backend/app/db/base.py` (`Base`), `backend/app/db/session.py` (lazy `get_engine()`, `get_session_factory()`, `get_db()` raising safe `RuntimeError` when `DATABASE_URL` is unset), `backend/alembic.ini`, `backend/migrations/env.py`, `script.py.mako`, `versions/.gitkeep`, and updated `backend/requirements.txt` (`sqlalchemy 2.1.10`, `alembic 1.20.1`, `psycopg[binary] 3.3.11`) (`8 files changed, 199 insertions(+)`; pushed to `origin/master`; `GET /health` verified `200` `{"status":"ok"}` via in-process ASGI; `alembic heads` exited `0`).
- **Task 4.4 Core Models & Initial Migration (`e1ed080`, `2026-12-30`):** Added 7 SQLAlchemy 2.x models (`users`, `workspaces`, `workspace_members`, `materials`, `material_source_assets`, `source_references`, `processing_jobs`) across `backend/app/db/models/{user,workspace,material,job,__init__}.py`, wired `app.db.models` into `db/__init__.py` & `migrations/env.py`, and added initial Alembic revision `20261230_0001_task_4_4_core_tables.py` (`8 files changed, 712 insertions(+), 1 deletion(-)`; pushed to `origin/master`; `GET /health` verified `200` `{"status":"ok"}` via in-process ASGI; offline PostgreSQL SQL rendered).
- **Task 4.5 Quiz, Question, Attempt & Response Models (`d43f130`, `2026-12-31`):** Added `Quiz`, `Question`, `QuizAttempt`, and `AttemptResponse` in `backend/app/db/models/quiz.py`, exported via `backend/app/db/models/__init__.py`, and added Alembic revision `20261230_0002_task_4_5_quiz_tables.py` chaining off `20261230_0001` (`3 files changed, 450 insertions(+)`; pushed to `origin/master`; enforces provenance check blocking `ai_generated`/`student_created` PYQ claims, `ON DELETE SET NULL` `"Deleted User"` attribution, and immutable attempt-time snapshot fields; `11` tables on `Base.metadata`; full offline PostgreSQL upgrade SQL rendered; `GET /health` verified `200` `{"status":"ok"}` via in-process ASGI).
- **Task 4.6 Flashcard, Revision Schedule & Learning Event Models (`2a6d53a`, closure `6037a90`, `2026-12-31`):** Added `FlashcardDeck`, `Flashcard`, `FlashcardRevision`, `RevisionSchedule`, and `LearningEvent` in `backend/app/db/models/study.py`, exported via `models/__init__.py`, and added Alembic revision `20261231_0003_task_4_6_flashcard_schedule_event_tables.py` chaining off `20261230_0002` (`3 files changed, 495 insertions(+)`; pushed to `origin/master`; `16` tables on `Base.metadata`; full offline PostgreSQL upgrade SQL rendered; `GET /health` verified `200` `{"status":"ok"}` via in-process ASGI).
- **Task 4.7 Pydantic v2 Data Models & Validation Schemas (`45c73c1`, closure `6392748`, `2027-01-01`):** Added 6 schema modules under `backend/app/schemas/` (`__init__.py`, `common.py`, `auth_workspace.py`, `material_job.py`, `quiz.py`, `study.py`) exporting `38` symbols aligned with `/api/v1/` `snake_case` contracts and Tasks 4.4–4.6 ORM models (`6 files changed, 571 insertions(+)`; pushed to `origin/master`; `16`-model ORM alignment check with `0` mismatches; `8` negative validation checks passed; `GET /health` verified `200` `{"status":"ok"}` via in-process ASGI).
- **Task 4.8 Initial `/api/v1/` Router Skeletons & Service Stubs (`af0593c`, closure `207d1f6`, `2027-01-01`):** Added/updated 13 files across `backend/app/api/v1/`, `backend/app/services/`, `backend/app/api/__init__.py`, `backend/app/services/__init__.py`, and `backend/app/main.py`, wired to `get_db()` and `app.schemas` (`13 files changed, 554 insertions(+)`; pushed to `origin/master`; `19` OpenAPI paths, `GET /health` `200`, `501 NOT_IMPLEMENTED` stub w/ `X-Request-ID`; `alembic upgrade head` skipped w/ `DATABASE_URL` unset).
- **Task 4.9 Backend Contract Hardening, Validation, ID Guards & Smoke Tests (`1be92f1`, closure `eeff15e`, `2027-01-01`):** Hardened schemas (`44` exports, `validate_youtube_url`, `validate_options_for_type`, `DeleteResponse` + `*Update` schemas), added `PATH_BODY_ID_MISMATCH` `400` guards in `quizzes.py` and `study.py` via shared `error_response()` / `id_mismatch_response()`, installed `pytest-9.2.0` in gitignored `backend/.venv/`, and added `backend/tests/test_api_and_schemas.py` (`10 files changed, 466 insertions(+), 9 deletions(-)`; pushed to `origin/master`; `9 passed in 4.51s`).
- **Task 5.1 Authentication & User Management Foundation (`b870c58`, closure `3df1a01`, `2027-01-02`):** Added 6 vendor-neutral auth foundation files inside `backend/app/` (`core/security.py`, `schemas/auth.py`, `schemas/__init__.py` [`44` → `48` exports], `services/auth_service.py`, `api/v1/auth.py` [`6` routes; `18` → `24` `/api/v1` paths, `25` total], `api/v1/router.py`; `6 files changed, 399 insertions(+), 1 deletion(-)`; pushed to `origin/master`). Preserves `ai_training_opt_in=False` and `leaderboard_opt_in=False` defaults, exact un-trimmed passwords, masked secret `repr()`, `GET /health` `200`, and `SELF_CHECK: OK` via in-process ASGI (no vendor SDK or live DB required).
- **Task 5.2 Smoke Test Count Sync & Auth Foundation Tests (`adb43ba`, `adb43ba88bc5b64b744514909747db53fdd73016`, `2027-01-02`):** Updated `backend/tests/test_api_and_schemas.py` (`24` `/api/v1` paths, `25` total OpenAPI paths, `48` `app.schemas.__all__` exports) and added `backend/tests/test_auth_foundation.py` (`2 files changed, 285 insertions(+), 3 deletions(-)`; pushed to `origin/master`; **`39 passed in 8.94s`**).
- **Next Pending:** **Phase 5 — Task 5.3 *(TBD unless explicitly confirmed)*** is queued as **Not Started**.

### Proposed
- **Backend Database Stack, Auth Placeholder, Test Tooling & Remaining Frontend Polish:** **PostgreSQL + `pgvector` + FTS** remains the planned/proposed database direction from Phase 1 pending `OQ-03` (no `pgvector` dimension locked); stdlib `hashlib.scrypt` in `backend/app/core/security.py` is a provisional placeholder pending **`OQ-02`** (`argon2-cffi` vs. managed auth provider); `uq_attempt_responses_attempt_question` and `uq_learning_events_user_client_id` allow multiple `NULL` keys under standard SQL/PostgreSQL semantics (partial unique index consideration when finalizing DB); `scheduler_algorithm="sm2_baseline"` / `ease_factor=2.5` defaults stay provisional pending **`OQ-08`**; `auth_workspace.py` uses regex email validation without `email-validator` (revisit if/when dependency added); `pytest-9.2.0` is installed in `backend/.venv/` only (not yet listed in `requirements.txt` or a `requirements-dev.txt`); Task 4.8 / Task 5.1 `/api/v1/*` routes return `501 NOT_IMPLEMENTED` with canonical `ApiErrorResponse` (FastAPI `0.168.5` mounted sub-routers cause a naive `app.routes` loop to report `0` — inspect via `app.openapi()["paths"]`); `backend/requirements.txt` currently keeps `fastapi`, `uvicorn`, `sqlalchemy`, `alembic`, and `psycopg[binary]` unpinned; `get_settings()` reads process env vars directly (automatic `.env` loading not yet added). Frontend: `PreferencesContext.tsx` retains its standard React Fast Refresh `eslint-disable-next-line react-refresh/only-export-components` suppression; `WorkspacesPage` uses `BottomSheet` (`92vh` cap) across all viewports for `Ask AI`; tablet Icon Rail uses `title` + `aria-label`; `JobTracker` status badges lack inline icons; no drag-to-dismiss on `BottomSheet`. Remaining npm libraries (Radix, icons, `KaTeX`, chart/diagram libraries) stay **`Proposed`** / `Pending Installation Verification (Phases 3–4)` per `TECH_STACK_AND_PACKAGES.md` (`v0.1.0`).

### Open Question
- **Carried-Forward Open Items (Unchanged):** **`OQ-02` (auth provider: direct FastAPI OAuth/JWT vs. Supabase Auth)**, **`OQ-03` (local DB parity / dev setup — still open; no live DB connection or migration `upgrade`/`downgrade` run yet)**, **`OQ-08` (spaced-repetition policy/scale defaults)**, **`SEC-OQ-03` (provisional password length bounds `8..128`, email-verification gate, and reset/session TTLs)**, `TU-OQ-02`–`10` (incl. `TU-OQ-06` minor-consent placeholder in `SignUpPage`), `OQ-04` (YouTube transcript/URL depth), `OQ-06`–`10` (incl. `OQ-10`/`MVP-UNR-08` `EN`/`HI` UI-chrome toggle stub), `OQ-12`–`14`, `MVP-UNR-04`–`09`, `MVP-UNR-11`, `MVP-UNR-13`, `MVP-UNR-15`, `AI-OQ-01`–`05`, `SEC-OQ-01`–`06`, `PyMuPDF` AGPLv3 vs. BSD `pypdf`, and embedding vector dimension.

### Deferred
- **Deferred Verification & Post-Task 5.2 Implementation:** Real token signing, CSRF/Origin enforcement, `token_family_id` persistence, rate limiting, password-hash storage, and Google OAuth start/callback + password-reset routes/schemas (currently 6 `/api/v1/auth/*` `501 NOT_IMPLEMENTED` stubs pending `OQ-02` / `SEC-OQ-03`), extracting shared `_asgi_request` into a `conftest.py` (currently duplicated locally in `test_auth_foundation.py`), HTTP `422` validation ASGI checks, video ID path/query & transcript validation for `validate_youtube_url` (`OQ-04`), `QuestionCreate` `correct_answer` option-membership check, mounting update/delete API endpoints, listing `pytest-9.2.0` in dev requirements, DB queries, RBAC middleware & workspace isolation inside `/api/v1/*` handlers/services (calling stub routes without `get_db` override or `DATABASE_URL` raises `RuntimeError`), live ORM `from_attributes` round-trips, offline `downgrade --sql` & live PostgreSQL `upgrade`/`downgrade` verification, Phase 9 cross-workspace consistency & revision-version checks, `attempt_responses` snapshot immutability & cross-workspace consistency checks (**Phase 8**), live TCP loopback verification of FastAPI `GET /health` (`WinError 10061` inside sandbox), Phase 3 live browser checks (`320px`/`768px`/`1024px`/`400%` zoom, 4 rendered themes, screen reader, `Drawer`/`BottomSheet`/`ConfirmDialog` focus handling), frontend unit/component tests, bundled fonts (`Inter`/`Noto Sans`/`Noto Sans Devanagari`/`JetBrains Mono`), OS `prefers-color-scheme` auto-sync, mock-only screen state (only `theme`/`textScale` persist), header bell/language stub/account menu/`Ctrl+K` shortcut, auth/CSRF/refresh interceptors in `apiRequest` (**Phase 5**), live DB/storage, ingestion/PDF, AI routing & Gate A/B evaluation (`OQ-01`), real-time collaboration (`MVP-UNR-05`/`06`), analytics/SR engines, and Phases 4–12 full browser/device/screen-reader QA remain **`Deferred`** to manual verification / their assigned phases.

### Assumption
- **Mock-Data Frontend First:** Developing Tasks 3.1–3.7 against typed mock API contracts keeps Phase 3 aligned with Windows 11 / 8 GB RAM dev constraints and unblocked from Phase 4–7 backend/AI decisions; empirical segment behaviors remain unvalidated (`TU-OQ-10`).
