# Phase 1 Technical Decisions & Approval Package: Gyaani (ज्ञानी)

**Tagline:** *Learn Smarter. Remember Better.*

---

## 1. Document Metadata, Purpose, Boundaries & Taxonomy

| Attribute | Value |
| :--- | :--- |
| **Product Name** | Gyaani (ज्ञानी) |
| **Document Title** | Phase 1 Technical Decisions & Approval Package — Task 1.10 |
| **Roadmap Phase** | Phase 1: Product Planning & Architecture (14-Phase Project Roadmap) |
| **Version** | `v0.1.0` — Approved — Awaiting Git Commit/Push |
| **Status** | Approved — Awaiting Git Commit/Push (not yet Completed) |
| **Last Updated** | 2026-12-21 |
| **Coverage** | Consolidates **Tasks 1.1–1.9** across all 14 Phase 1 project documents |
| **Target Gate** | Approved product and technical blueprint unlocking **Phase 2: UI/UX & Design System** |

### 1.1 Document Purpose

This document is the **final consolidation and approval-gate package for Phase 1 (`Product Planning & Architecture`)**. It synthesizes Gyaani's completed planning, scope, architecture, API/AI communication, logical database schema, security/privacy/threat-model, engineering stack, and free-first AI strategy documents into one single-source executive decision blueprint—while strictly preserving every `Proposed`, `Open Question`, `Deferred`, and `Assumption` status without silently converting unresolved work into approved decisions.

### 1.2 Explicit Disclaimers & Boundaries

> [!WARNING]
> **Consolidation & Approval-Gate Package — Not Implementation or Certification:**
> 1. **No Implementation Claim:** Nothing in this package claims that application code, databases, auth flows, APIs, WebSockets, offline caches, deletion jobs, or AI pipelines have been built, installed, or executed.
> 2. **No Security Certification or Legal Opinion:** Threat-model and privacy design completion (`Task 1.7`) does **not** certify that Gyaani is already secure, penetration-tested, or legally compliant under any jurisdiction (e.g., minor/guardian consent under `TU-OQ-06` remains open).
> 3. **No Verified Live Pricing, Quotas, Package Versions, or AI Benchmarks:** Exact package versions remain **`Pending Installation Verification (Phases 3–4)`**; actual LLM, embedding, OCR, and HWR selections, live free-tier/pricing checks, and runtime benchmarks remain **`Deferred` to Phase 7**.
> 4. **No Phase 2 UI Design Included:** This package closes Phase 1 planning and architecture only; wireframes, component design tokens, and interactive prototypes belong to **Phase 2: UI/UX & Design System**.
> 5. **Formal Approval Recorded (Pending Git Closure):** Formal Phase 1 sign-off by Aditya Kumar Singh is recorded in Section 6.2 (`2026-12-21`). Task 1.10 remains **Approved — Awaiting Git Commit/Push** (not yet Completed), and Phase 2 entry is authorized after final Git closure.

### 1.3 Decision Classification Taxonomy

| Tag | Meaning |
| :--- | :--- |
| **`Approved`** | Explicitly finalized in an approved Phase 1 deliverable (`Tasks 1.1–1.9`). |
| **`Proposed`** | Recommended engineering pattern, library, routing strategy, or design option pending approval and/or implementation verification. |
| **`Open Question`** | Unresolved product, legal, numeric-threshold, or architectural decision preserved verbatim without invented answers. |
| **`Deferred`** | Explicitly assigned to a later phase/task (e.g., Phases 3–4 package pinning, Phase 7 model selection/benchmarks, or post-launch). |
| **`Assumption`** | Unvalidated premise about user behavior, free-tier availability, rendering fidelity, or runtime constraints requiring validation. |

### 1.4 Authoritative Source Documents (14 Files)

| # | Document | Version / State | Role in Consolidation |
| :---: | :--- | :--- | :--- |
| 1 | [PRD.md](file:///d:/Project/gyaani/PRD.md) | `v0.2.0` (`d3fa05d`) | Baseline requirements (`FR`, `AIR`, `LR`, `APR`, `AAR`, `PDR`, `NFR`), `OQ-01`–`14`. |
| 2 | [TARGET_USERS_AND_PROBLEMS.md](file:///d:/Project/gyaani/TARGET_USERS_AND_PROBLEMS.md) | Initial approved (`f04407b`) | Target segments, 4 core problems, validation strategy, `TU-OQ-01`–`10`. |
| 3 | [MVP_SCOPE.md](file:///d:/Project/gyaani/MVP_SCOPE.md) | `v0.1.4` (`03a3857`) | Day-One Launch Gate (`MVP-001`–`053`, `MEM-001`–`005`), `MVP-UNR-02`–`15`. |
| 4 | [SYSTEM_ARCHITECTURE.md](file:///d:/Project/gyaani/SYSTEM_ARCHITECTURE.md) | `v0.1.2` (`75be863`) | Modular Monolith + async workers, 10 AI services, Calendar/offline design. |
| 5 | [FRONTEND_BACKEND_AI_COMMUNICATION.md](file:///d:/Project/gyaani/FRONTEND_BACKEND_AI_COMMUNICATION.md) | `v0.1.1` (`a7dbeff`) | `/api/v1/`, `/ws/v1`, OAuth PKCE/CSRF/refresh rotation, AI/SSE/offline contracts. |
| 6 | [DATABASE_SCHEMA_AND_RELATIONSHIPS.md](file:///d:/Project/gyaani/DATABASE_SCHEMA_AND_RELATIONSHIPS.md) | `v0.1.2` (`b6d715a`) | 13 domains / 70 logical entities, composite FKs, canonical mastery, deletion semantics. |
| 7 | [SECURITY_PRIVACY_AND_THREAT_MODEL.md](file:///d:/Project/gyaani/SECURITY_PRIVACY_AND_THREAT_MODEL.md) | `v0.1.0` (`b83939f`) | 61 threat IDs, 21 assets, 9 trust boundaries, 8-step purge, 10 verification gates, `SEC-OQ-01`–`06`. |
| 8 | [TECH_STACK_AND_PACKAGES.md](file:///d:/Project/gyaani/TECH_STACK_AND_PACKAGES.md) | `v0.1.0` (`f0f1c8f`) | Areas `(a)`–`(h)`, pinning policy, 5 spikes (`SPK-01`–`05`), 7 gates (`GATE-STACK-01`–`07`). |
| 9 | [AI_MODEL_AND_INFERENCE_STRATEGY.md](file:///d:/Project/gyaani/AI_MODEL_AND_INFERENCE_STRATEGY.md) | `v0.1.0` (`ffd051a`) | 11 workloads, 4-tier routing, 5 adapters, Gate A/B privacy, `DS-01`–`08`, 8 gates, `AI-OQ-01`–`05`. |
| 10 | [PROJECT_ROADMAP.md](file:///d:/Project/gyaani/PROJECT_ROADMAP.md) | Updated `2026-12-21` | 14-phase overview & Phase 1 progress (`9/10 Completed; 1/10 Not Started`). |
| 11 | [CURRENT_TASK.md](file:///d:/Project/gyaani/CURRENT_TASK.md) | Updated `2026-12-21` | Active/closed task log and verified commit summary. |
| 12 | [DECISIONS.md](file:///d:/Project/gyaani/DECISIONS.md) | Updated `2026-12-21` | Living decisions register (Sections 1–11). |
| 13 | [PROJECT_CONTEXT.md](file:///d:/Project/gyaani/PROJECT_CONTEXT.md) | Updated `2026-12-21` | Central living synthesis. |
| 14 | [CHANGELOG.md](file:///d:/Project/gyaani/CHANGELOG.md) | Updated `2026-12-21` | Verified commit/release milestone history. |

---

## 2. Executive Blueprint Summary (Tasks 1.1–1.9)

### 2.1 Completed Phase 1 Deliverables & Verified Git Commits

*(All commit hashes below are verified verbatim from `git log`, `CHANGELOG.md`, `PROJECT_ROADMAP.md`, and `CURRENT_TASK.md`.)*

| Task | Deliverable File | Version | Deliverable Commit | Tracking Closure Commit | Core Scope |
| :--- | :--- | :--- | :---: | :---: | :--- |
| **1.1** | [PRD.md](file:///d:/Project/gyaani/PRD.md) | `v0.2.0` | `d3fa05d` | — | Baseline vision, 15 core Advanced MVP features, `FR`/`AIR`/`LR`/`APR`/`AAR`/`PDR`/`NFR`, brand palette, free-for-students, partially open-source strategy. |
| **1.2** | [TARGET_USERS_AND_PROBLEMS.md](file:///d:/Project/gyaani/TARGET_USERS_AND_PROBLEMS.md) | Initial approved | `f04407b` | — | School (Classes 6–12), UG/PG College, and Competitive Exam segments; 4 core learning problems; 3-mode syllabus; 5-part wrong-answer loop; V1–V4 validation. |
| **1.3** | [MVP_SCOPE.md](file:///d:/Project/gyaani/MVP_SCOPE.md) | `v0.1.4` | `03a3857` | — | Production-ready Day-One Launch Gate (`MVP-001`–`053`, `MEM-001`–`005`), EN/HI I/O, 5 teaching modes, 9 visual formats, collaboration, OCR/HWR, offline, mock exams, exclusions. |
| **1.4** | [SYSTEM_ARCHITECTURE.md](file:///d:/Project/gyaani/SYSTEM_ARCHITECTURE.md) | `v0.1.2` | `75be863` | — | Browser-first Modular Monolith + async worker pool, 10 logical AI services, two-way Google Calendar safeguards, non-PWA offline design, younger-student hooks. |
| **1.5** | [FRONTEND_BACKEND_AI_COMMUNICATION.md](file:///d:/Project/gyaani/FRONTEND_BACKEND_AI_COMMUNICATION.md) | `v0.1.1` | `a7dbeff` | `d3375b7` | `/api/v1/` `snake_case` envelopes, `202` jobs, OAuth PKCE/`state`/`nonce`/CSRF/refresh rotation, RBAC + `can_comment`, unified PDF/Doubt Solver routes, WS + polling, offline `client_event_id`, + 5 tracking docs created. |
| **1.6** | [DATABASE_SCHEMA_AND_RELATIONSHIPS.md](file:///d:/Project/gyaani/DATABASE_SCHEMA_AND_RELATIONSHIPS.md) | `v0.1.2` | `b6d715a` | `a3fc300` | Technology-neutral logical model: 13 domains / 70 entities, composite `(workspace_id, ...)`/`(user_id, ...)` FKs, `CANONICAL_TOPIC_MASTERY` privacy, `FLASHCARD_REVISION`, `"Deleted User"` + physical `USER` deletion. |
| **1.7** | [SECURITY_PRIVACY_AND_THREAT_MODEL.md](file:///d:/Project/gyaani/SECURITY_PRIVACY_AND_THREAT_MODEL.md) | `v0.1.0` | `b83939f` | `c96aa12` | 21 asset groups (`AST-01`–`21`), 9 trust boundaries (`TB-01`–`09`), 9 threat categories (61 threat IDs), 8-step account-deletion purge, 10 verification gates (`GATE-AUTH-01`–`GATE-LOG-01`), `SEC-OQ-01`–`06`. |
| **1.8** | [TECH_STACK_AND_PACKAGES.md](file:///d:/Project/gyaani/TECH_STACK_AND_PACKAGES.md) | `v0.1.0` | `f0f1c8f` | `71d6c47` | Proposed engineering stack `(a)`–`(h)`, Windows 11 / 8 GB RAM compatibility, lockfile/pinning policy (`Pending Installation Verification`), 5 spikes (`SPK-01`–`05`), 7 gates (`GATE-STACK-01`–`07`), Task 1.9 AI deferral. |
| **1.9** | [AI_MODEL_AND_INFERENCE_STRATEGY.md](file:///d:/Project/gyaani/AI_MODEL_AND_INFERENCE_STRATEGY.md) | `v0.1.0` | `ffd051a` | `0d27646` | 11 AI workloads (`WL-01`–`11`), 5 teaching modes, API vs. local inference, 4-tier routing, 5 adapters + `MockAIAdapter`, separate Gate A/B privacy checks, `DS-01`–`08`, 8 Phase 7 gates (`GATE-AI-EVAL-01`–`08`), `AI-OQ-01`–`05`. |

### 2.2 Phase 1 Blueprint Integration Flow

```mermaid
flowchart LR
    Prod["Tasks 1.1–1.3: Product, Users & Day-One MVP Scope"]
    Arch["Tasks 1.4–1.5: Modular Monolith & API/WS/AI Contracts"]
    Data["Task 1.6: 13-Domain Logical Schema & Purge Policy"]
    Sec["Task 1.7: 61-Threat Model & 10 Security Gates"]
    Stack["Task 1.8: Proposed Stack, Pinning & 5 Spikes"]
    AI["Task 1.9: Free-First AI Routing & Phase 7 Gates"]
    Gate["Task 1.10: Phase 1 Approval Gate"]
    P2["Phase 2: UI/UX & Design System"]

    Prod --> Arch --> Data --> Sec --> Stack --> AI --> Gate --> P2
```

---

## 3. Consolidated Technical Decisions Matrix

### 3.1 Product, Target Users & MVP Scope (`Tasks 1.1–1.3`)

| Decision Area | Consolidated Decision / Boundary | Source | Tag |
| :--- | :--- | :--- | :--- |
| **Identity & Pricing** | **Gyaani (ज्ञानी)** — *"Learn Smarter. Remember Better."* 100% free for students (no paywalls/subscriptions), protected by transparent fair-use limits. Optional donations/sponsorships only post-launch without gating core features. | `PRD`, `TUP`, `MVP` | `Approved` |
| **Target Segments** | School (Classes 6–12), College (UG/PG), and Competitive Exam Aspirants (government, engineering, medical, management, entrance exams). Behavioral profiles remain unvalidated hypotheses (`TU-OQ-10`). | `TUP`, `MVP` | `Approved` *(segments)* / `Assumption` *(behaviors)* |
| **Day-One Launch Gate** | All finalized requirements (`MVP-001`–`053`, `MEM-001`–`005`) must be built, tested, secured, and verified before public launch; internal development proceeds incrementally. | `MVP` Sec. 1.1, 3.18 | `Approved` |
| **Inputs & Outputs** | Multi-doc `.pdf`/`.pptx`/`.docx`, pasted notes, Day-One OCR & EN/HI handwriting recognition, max **1 YouTube URL per chat** (accessible transcript only; no universal guarantee); summaries, notes, definitions, formulas, quizzes, flashcards, **9 visual formats**, editable content + version history, citations, bilingual/math PDF export. | `MVP` `MVP-004`–`011`, `036`–`037` | `Approved` |
| **Languages & Modes** | **English & Hindi** with independent I/O (`EN->EN`, `HI->HI`, `EN->HI`, `HI->EN`), preserving technical terms, LaTeX, and Devanagari UTF-8. **5 teaching modes:** Explain, Deep Learning, Socratic, Exam, Quick Revision. | `PRD` `LR-001`–`006`; `MVP` `MVP-002`, `022` | `Approved` |
| **Collaboration & Memory** | Personal & shared workspaces, nested folders, permission-filtered global search, `Owner`/`Editor`/`Viewer` + independent `can_comment`, live editing, chat, comments/`@mentions`, Individual vs. Group AI. Automatic preference memory (`MEM-001`–`003`) strictly isolated from shared views/Group AI (`MEM-004`). | `MVP` `MVP-012`–`020`, `050`–`051` | `Approved` |
| **Analytics, Exams & Continuity** | Deterministic Preparation Score (hidden behind insufficient-data state; no exam guarantees); 5-part wrong-answer feedback; `verified_pyq` vs. `ai_generated` vs. `student_created` separation; mock/section simulation; multi-goal adaptive planner (user approves AI changes); `25/5` Pomodoro/custom timer; two-way Google Calendar sync; non-PWA offline saved access + safe sync; calm habit gamification + opt-in hideable leaderboards. | `MVP` `MVP-023`–`034`, `042`–`048`, `052`–`053` | `Approved` |
| **Branding & Accessibility** | Official palette (`#F3EDDA`, `#171717`, `#F25623`, `#4D4D4D`), minimal retro-modern direction, Light/Dark/High-Contrast themes, switchable School/College/Competitive dashboards, **WCAG 2.1 Level AA**. | `PRD` `NFR-005`–`006`; `MVP` `MVP-038`–`039`, `042` | `Approved` |
| **Post-Launch Exclusions** | Audio/voice/TTS and audio/video uploads; native iOS/Android apps; installable PWA packaging *(non-installable browser caching/SW allowed for offline access)*; paywalls; exam guarantees; heavy local LLMs on student hardware. | `MVP` Sec. 5 | `Approved` |
| **Source Code Strategy** | Partially open-source: public-eligible UI/basic utilities/docs isolated from proprietary AI orchestration, personalization, business logic, datasets, and secrets. | `PRD` Sec. 9.4, `NFR-007` | `Approved` |

### 3.2 System Architecture & API/AI Communication Contracts (`Tasks 1.4–1.5`)

| Decision Area | Consolidated Decision / Boundary | Source | Tag |
| :--- | :--- | :--- | :--- |
| **Topology & Dev Hardware** | Browser-first **Modular Monolith + Asynchronous Worker Pool** (no premature microservices); swappable backend adapters for AI, OCR/HWR, auth, storage, calendar, email; must run on **Windows 11 / 8 GB RAM / 512 GB SSD**. | `ARCH` Sec. A.1–A.4; `PRD` `NFR-008` | `Approved` |
| **REST/JSON & Async Jobs** | HTTPS/TLS 1.2+, `/api/v1/` `snake_case`, `{ data, meta }` / `{ data, pagination, meta }` / `{ data (job), meta }` / `{ error }` (zero stack traces/secrets), `X-Request-ID`, `Idempotency-Key`, `HTTP 202 Accepted` lifecycle (`queued`, `processing`, `completed`, `failed`, `cancelled`). | `COMM` Sec. 3–4, 8, 12 | `Approved` |
| **Standardized Routes** | Unified PDF workflow (`POST /api/v1/pdf-exports` → `202` → `/api/v1/jobs/{job_id}` → `/api/v1/pdf-exports/{export_id}/download` signed URL); workspace-scoped Doubt Solver (`POST /api/v1/workspaces/{workspace_id}/doubt-solver/solve`). | `COMM` Sec. 3.3, 7.3, 14.3 | `Approved` |
| **Real-Time & Offline Protocols** | `wss://.../ws/v1` with single-use WS ticket (`POST /api/v1/ws/ticket`), `workspace:{id}`/`user:{id}` partitioning, `25–30s` heartbeat, **mandatory REST delta polling fallback**; IndexedDB offline cache + `client_event_id` idempotent `/api/v1/sync/batch`. | `COMM` Sec. 9–10 | `Approved` |
| **Two-Way Google Calendar Sync** | Incremental OAuth consent, `(calendar_connection_id, idempotency_key)` uniqueness, `etag` + `local_version` conflict detection, UTC + IANA TZ, deletion propagation, user-controlled conflict resolution. | `ARCH` Sec. I.1; `DEC` Sec. 3 | `Approved` |
| **Optional Ask AI SSE Streaming** | Optional FastAPI SSE (`stream: true`: `delta` without unverified citations → `completed` with verified citations / `error`, `AbortController` cancel) alongside default sync JSON (`stream: false`). | `COMM` Sec. 7.1, 15.2 | `Proposed` |

### 3.3 Logical Database Schema, Workspace Isolation & Deletion Semantics (`Task 1.6`)

| Decision Area | Consolidated Decision / Boundary | Source | Tag |
| :--- | :--- | :--- | :--- |
| **13 Domains / 70 Entities** | Technology-neutral logical model strictly separating **workspace-owned content** (`workspace_id`), **user-private overlay** (`user_id` — memory, Individual AI, attempts, mastery, scores, calendars, timers, goals), and **global curated catalogs**. | `DB` Sec. 2–5 | `Approved` |
| **Referential Integrity** | Composite `(workspace_id, ...)` & `(user_id, ...)` FKs prevent cross-workspace/cross-owner links; unique `(user_id, route_scope, idempotency_key)`, `(user_id, client_event_id)`, `(calendar_connection_id, idempotency_key)`; `ai_generated` blocked from `is_official_pyq_verified = true`; `insufficient_data` requires `score_value IS NULL`; 1 YouTube FK per `AI_CONVERSATION`. | `DB` Sec. 9.1, 9.4 | `Approved` |
| **Canonical Topic Privacy** | Two-tier taxonomy (`CANONICAL_TOPIC` → workspace `TOPIC`). `CANONICAL_TOPIC_MASTERY` aggregates privately per `user_id` across workspaces with zero discovery of other workspaces, materials, or scores by collaborators or Group AI. | `DB` Sec. 6 | `Approved` |
| **Differentiated Versioning** | Full immutable `MATERIAL_VERSION` snapshots for generated materials; lightweight **`FLASHCARD_REVISION`** keeping stable `flashcard_id` & `REVISION_SCHEDULE`; immutable attempt-time snapshots on `ATTEMPT_RESPONSE`; periodic collab checkpoints. | `DB` Sec. 7 | `Approved` |
| **Ownership & Deletion Policy** | `MVP-041` isolation via `MATERIAL_SOURCE_ASSET` (deleting one material never auto-deletes retained originals/shared chunks/siblings). On account deletion: sole-owner transfer-or-delete pre-gate (`ON DELETE RESTRICT`); shared attributions use **`ON DELETE SET NULL` → `"Deleted User"`**; `mentioned_user_ids` scrubbed; sanitized `SECURITY_AUDIT_LOG` (`account.deleted`, `actor_user_id = NULL`); **physical `USER` row deletion (no terminal tombstone)**. | `DB` Sec. 8.1–8.4; `DEC` Sec. 8 | `Approved` |
| **Engine Neutrality** | No SQL DDL, engine-specific types, or vendor lock-in inside Task 1.6 (`PostgreSQL` direction proposed in Task 1.8). | `DB` Sec. 1.5 | `Approved` |

### 3.4 Security, Privacy, Threat Model & 10 Verification Gates (`Task 1.7`)

| Decision Area | Consolidated Decision / Boundary | Source | Tag |
| :--- | :--- | :--- | :--- |
| **Auth & Session Security** | OAuth 2.0/OIDC PKCE + anti-CSRF `state` cookie + OIDC `nonce` + allowlisted `redirect_uri`; access token in **JS memory only**; `HttpOnly`/`Secure`/`SameSite` refresh cookie with rotation & `token_family_id` reuse revocation; CSRF on cookie routes; server-side revocation on logout/reset/deletion. | `COMM` Sec. 5.1–5.2; `SEC` `THR-AUTH-01`–`08` | `Approved` |
| **Threat Model Coverage** | **21 asset groups** (`AST-01`–`21`), **9 trust boundaries** (`TB-01`–`09`), and **61 threat IDs** across 9 categories (`AUTH`: 8, `AUTHZ`: 7, `COL`: 7, `FILE`: 7, `AI`: 7, `MEM`: 6, `DEL`: 7, `DOS`: 6, `EXT`: 6). Design/requirements only — not proof of implementation or certification. | `SEC` Sec. 1–4 | `Approved` *(design doc)* |
| **8-Step Account Deletion Purge** | `deleting` flag + timestamp → revoke sessions/WS → sole-owner precheck → purge personal data/files/indexes/OAuth tokens → scrub shared PII + `ON DELETE SET NULL` (`"Deleted User"`) → emit `SECURITY_AUDIT_LOG` (`account.deleted`) → physically delete `USER` row → delayed backup/log TTL expiry (`Open Question`). | `SEC` Sec. 5.3; `DB` Sec. 8.2 | `Approved` *(steps 1–7)* / `Open Question` *(TTLs)* |
| **Defense-in-Depth Hardening** | Magic-byte MIME checks, short-lived (`60–300s`) signed URLs, XSS sanitization, untrusted-data prompt delimiters, zero direct frontend AI calls, `X-Request-ID` logging with zero raw content/secrets; CSP, `defusedxml`/zip-ratio caps, SSRF host allowlist, attachment/`nosniff`, and IR workflow. | `SEC` Sec. 4–6 | `Approved` *(core)* / `Proposed` *(hardening additions)* |
| **10 Downstream Security Gates** | `GATE-AUTH-01`, `GATE-AUTHZ-01`, `GATE-COL-01`, `GATE-FILE-01`, `GATE-AI-01`, `GATE-MEM-01`, `GATE-DEL-01`, `GATE-DOS-01`, `GATE-EXT-01`, `GATE-LOG-01` block public Day-One launch in Phases 4–12 / Build Stage E. | `SEC` Sec. 8.2 | `Approved` *(target gates)* |

### 3.5 Engineering Stack Candidates, Pinning Policy, 5 Spikes & 7 Gates (`Task 1.8`)

| Decision Area | Consolidated Decision / Boundary | Source | Tag |
| :--- | :--- | :--- | :--- |
| **Pinning & Planning Boundary** | Reproducible lockfiles (`pyproject.toml` + `uv.lock`/exact lockfile; `package.json` + `package-lock.json`/`npm ci`; runtime vs. dev separation). **Zero fabricated live versions** — all marked `Pending Installation Verification (Phases 3–4)`. | `STACK` Sec. 1.2, 4 | `Approved` *(strategy)* / `Deferred` *(exact pins)* |
| **Frontend Candidates** | React + TypeScript + Vite, React Router, TanStack Query, Zustand, React Hook Form + Zod, Tailwind CSS + CSS Custom Properties + Radix UI, `react-markdown` + `remark-math` + `rehype-katex` (`KaTeX`) + `rehype-sanitize`, native `fetch`/`AbortController`, `Dexie.js`/`idb` non-PWA offline store, `Mermaid`/`Recharts`/`React Flow`. | `STACK` Sec. 3.1, 3.5 | `Proposed` |
| **Backend & Data Candidates** | Python + FastAPI + Uvicorn + Pydantic + SQLAlchemy + Alembic + `httpx`; **PostgreSQL** (remote free-tier dev branch or lightweight local Postgres for dev parity) + **`pgvector`** + native FTS (`tsvector`/GIN, `simple` + `pg_trgm`); DB-backed queue or Redis/Valkey + `ARQ` + `APScheduler`. | `STACK` Sec. 3.2–3.3 | `Proposed` |
| **Security, Collab, Infra & QA** | `argon2-cffi`, `Authlib`, `PyJWT`, `cryptography`; `TipTap`/`Yjs` over FastAPI WS; `python-pptx`/`python-docx`/`defusedxml`/`filetype`/`Pillow`; `boto3` private S3-compatible storage (R2/B2/local mock); `structlog`; `Vitest`/RTL/`Playwright`/`@axe-core`/`ESLint`/`Prettier`/`tsc`/`pytest`/`ruff`/`mypy`/`bandit`/`gitleaks`/`pip-audit`/`npm audit`. | `STACK` Sec. 3.4–3.8 | `Proposed` |
| **5 Spikes & 7 Phase 3–4 Gates** | `SPK-01` (PDF Devanagari+math), `SPK-02` (Postgres+`pgvector`+Hindi FTS), `SPK-03` (Auth Option A vs. B), `SPK-04` (CRDT interop), `SPK-05` (8 GB RAM baseline); gates `GATE-STACK-01`–`07`. | `STACK` Sec. 6.3, 7.2 | `Approved` *(plan)* / `Proposed` *(spikes)* |

### 3.6 Free-First AI Strategy, 4-Tier Routing, 5 Adapters, Gate A/B Privacy Checks & 8 Phase 7 Gates (`Task 1.9`)

| Decision Area | Consolidated Decision / Boundary | Source | Tag |
| :--- | :--- | :--- | :--- |
| **Workloads & 8 GB Limit** | **11 Day-One AI workloads** (`WL-01`–`WL-11`) + 5 teaching modes. Reconciles `PyTorch`/`Hugging Face` mentions with `NFR-008` by keeping `PyTorch` and heavy local neural weights **out of the base runtime** (no GPU/local LLM assumption). | `AI` Sec. 2–3 | `Approved` *(boundaries)* |
| **4-Tier Routing & 5 Adapters** | Tiers: **Fast/Lightweight**, **Primary/Balanced**, **Strong/Multimodal**, **Fallback/Circuit-Breaker**. Backend adapters: `LLMAdapter`, `VisionDoubtAdapter`, `EmbeddingAdapter`, `OCREngineAdapter`, `HandwritingAdapter` + deterministic `MockAIAdapter` (zero direct frontend AI calls). Workspace-scoped `content_sha256` reuse & zero-payload `AI_USAGE_LOG`. | `AI` Sec. 4 | `Proposed` *(routing/adapters)* / `Approved` *(no frontend calls, no payload logs)* |
| **Separate Gate A / Gate B Privacy** | **Gate A (`PRV-TRN-01`–`03`):** no-training / no-RLHF review on exact target tier. **Gate B (`PRV-RET-01`–`05`):** abuse logs, caching, ZDR honesty, residency, file cleanup. **Never** assume free tier inherits paid terms or claim unverified ZDR (`PDR-009`). | `AI` Sec. 5.1; `PRD` `PDR-009` | `Approved` *(criteria)* / `Deferred` *(Phase 7 verification)* |
| **Evaluation Harness & 8 Gates** | **8 synthetic/public/consented dataset categories** (`DS-01`–`08`, incl. Devanagari, Hinglish, LaTeX, scans, handwriting, YouTube, adversarial/`MEM-004`). **8 Phase 7 exit gates:** `GATE-AI-EVAL-01`–`08`. | `AI` Sec. 6, 7.3 | `Approved` *(gates)* / `Proposed` *(datasets)* |

---

## 4. Master Open Questions & Deferred Items Register

*(Zero unresolved items have been silently closed or invented below.)*

### 4.1 Product, Pedagogy, UX & Validation Open Questions

| ID | Open Question / Item | Target Phase / Task | Tag |
| :--- | :--- | :--- | :--- |
| **`TU-OQ-01` / `MVP-UNR-07`** | Curated board/university/exam syllabus & PYQ verification/curation pipeline. | Content Ops / Pre-Phase 8 | `Open Question` |
| **`TU-OQ-02` / `03` / `OQ-07` / `MVP-UNR-09`** | Study-time idle rule, Preparation Score formula & min threshold, SM-2 vs. FSRS, anti-guessing XP rules. | Phase 9–10 Analytics Design | `Open Question` |
| **`TU-OQ-04`** | Wrong-answer additional practice mechanics (pre-generated reserve vs. on-demand) & quota counting. | Phase 8–9 / Quota Design | `Open Question` |
| **`TU-OQ-05`** | Depth/timing of specialized competitive exam formats (MSQ, NAT, assertion-reason, caselets). | Phase 8 / Post-V3 | `Open Question` |
| **`TU-OQ-06`** | Minor/younger-student (Classes 6–8) age-gating, readability & guardian-consent legal policy. | Legal/Privacy Review (pre-launch) | `Open Question` |
| **`TU-OQ-07`** | UX distinction between "notes" and "summaries" in the study workspace. | **Phase 2** (UI/UX) | `Open Question` |
| **`TU-OQ-08`** | Initial goal types & burnout-safe planner adjustments for missed daily goals. | Phase 11 / Product Design | `Open Question` |
| **`TU-OQ-09`** | Hindi output style (everyday academic Hindi + English terms vs. formal-Hindi toggle). | **Phase 2** / V1–V2 Research | `Open Question` |
| **`TU-OQ-10` / `OQ-11`** | V1–V3 student cohort recruitment & success thresholds gating Phase V4. | Research Track | `Open Question` |
| **`OQ-08`** | SM-2 vs. FSRS & baseline reminder channel (in-app vs. opt-in email). | Phase 9 / 11 | `Open Question` |
| **`OQ-10` / `MVP-UNR-08` / `MVP-UNR-14`** | Full Hindi UI chrome localization on Day One, Latin+Devanagari font pairing, Dark/High-Contrast CSS tokens. | **Phase 2** (UI/UX & Design System) | `Open Question` |
| **`OQ-13` / `MVP-UNR-04`** | Legacy binary `.ppt`/`.doc` status & exact plain-text upload extensions (`.txt`, `.md`). | Phase 6 Ingestion | `Open Question` |
| **`OQ-14`** | Material deletion vs. historical aggregate analytics (`SET NULL` vs. recalc/purge). | Phase 9–10 Analytics Design | `Open Question` |
| **`MVP-UNR-05`** | Shared workspace invite mechanics, max member caps & chat/comment moderation/reporting. | Phase 8 Collaboration | `Open Question` |

### 4.2 Architecture, Stack, Security & Integration Open Questions

| ID | Open Question / Item | Target Phase / Task | Tag |
| :--- | :--- | :--- | :--- |
| **`OQ-02`** | **Auth provider:** Direct FastAPI OAuth/JWT (`Option A`) vs. **Supabase Auth** (`Option B` candidate). | Phase 5 (`SPK-03`) | `Open Question` |
| **`OQ-03`** | Local dev DB setup parity (remote free-tier Postgres branch vs. lightweight local Postgres). | Phase 4 (`SPK-02`, `SPK-05`) | `Open Question` |
| **`OQ-04`** | Legitimate YouTube transcript extraction library/API & ToS/rate-limit fallback UX. | Phase 6 Ingestion | `Open Question` |
| **`OQ-06` / `MVP-UNR-13`** | Bilingual Devanagari + LaTeX + visual PDF engine (`WeasyPrint` vs. `Typst` vs. sandboxed Chromium) & 9-format diagram library combo. | **Phase 2 / 6** (`SPK-01`) | `Open Question` |
| **`OQ-09` / `MVP-UNR-15`** | Exact numerical fair-use quotas (file size MB, pages, OCR/HWR caps, daily AI/Doubt Solver/Group AI limits). | Phase 7 / Beta `V3` | `Open Question` |
| **`OQ-12` / `MVP-UNR-15`** | Exact retention/expiration TTLs for jobs, `AI_USAGE_LOG`, `SECURITY_AUDIT_LOG`, operational logs & encrypted backups. | Pre-Launch Infra/Privacy | `Open Question` |
| **`MVP-UNR-06`** | Final CRDT/OT library & Python server interop (`TipTap`/`Yjs`/`pycrdt` vs. alternative). | Phase 8 (`SPK-04`) | `Open Question` |
| **`MVP-UNR-11`** | Concrete browser offline storage wrapper & stale-version conflict reconciliation UX. | Phase 3 / 8 | `Open Question` |
| **`PyMuPDF` License** | Verify **AGPLv3** implications vs. BSD-licensed `pypdf`/`pdfplumber` under partially open-source strategy. | Phase 4 / 6 License Check | `Open Question` |
| **`SEC-OQ-01`** | Free-text `@DisplayName` scrubbing inside shared chat/comment bodies on account deletion. | Phase 5 / 8 / Legal | `Open Question` |
| **`SEC-OQ-02`** | Client-side IndexedDB encryption key model (`ARCH` B.3) vs. origin/account scoping + logout wipe (`COMM` 10.1). | Phase 3 / 12 | `Open Question` |
| **`SEC-OQ-03`** | Password policy, email verification hard vs. soft gate, reset/invite token TTLs, refresh cookie `Max-Age`. | Phase 5 Auth | `Open Question` |
| **`SEC-OQ-04`** | Uploaded binary malware/antivirus scanning strategy vs. free-tier/8 GB constraints. | Phase 6 / 12 | `Open Question` |
| **`SEC-OQ-05`** | Formal incident-response SLAs & legal breach-notification windows. | Phase 12–13 | `Open Question` |
| **`SEC-OQ-06`** | Exact CORS origin allowlist, CSP directives & cookie `SameSite` (`Lax` vs. `Strict`). | Phase 12–13 | `Open Question` |

### 4.3 AI Model, Evaluation & Phase 7 Deferred Items

| ID | Item | Target Phase | Tag |
| :--- | :--- | :--- | :--- |
| **`OQ-01` / `MVP-UNR-02`–`03`** | Actual LLM, multimodal Doubt Solver, rubric-grading, embedding, OCR & HWR model/provider selection; live pricing/quotas; runtime benchmarks; Gate A/B contract verification. | **Phase 7** (`Core AI Learning Engine`) | `Deferred` |
| **Embedding Vector Dimension** | Exact float dimension needed before locking production `pgvector` column. | **Phase 4** (configurable) / **Phase 7** (lock) | `Deferred` / `Open Question` |
| **`AI-OQ-01`** | Embedding re-index migration strategy on model/dimension change. | Phase 4 / 7 | `Open Question` |
| **`AI-OQ-02`** | Numeric `ocr_confidence` threshold triggering low-confidence warnings. | Phase 6–7 | `Open Question` |
| **`AI-OQ-03`** | Hybrid RAG `insufficient_context` relevance cutoff. | Phase 7 | `Open Question` |
| **`AI-OQ-04`** | Short-answer grading output scale (discrete labels vs. `0.0–1.0` decimal). | Phase 7 / 9 | `Open Question` |
| **`AI-OQ-05`** | Strict `$0` fair-use throttle (`429`) vs. optional pre-funded Tier 4 overflow budget. | Phase 7 / Beta Ops | `Open Question` |

### 4.4 Other Deferred Scope

| Item | Target Phase | Tag |
| :--- | :--- | :--- |
| **Exact Pinned Package Versions** (`npm` / `PyPI` lockfiles, Python/Node LTS pins) | **Phases 3–4** | `Deferred` |
| **Dedicated Cloud KMS / Secrets Manager** (beyond gitignored `.env` dev & host encrypted env early prod) | Production Hardening (Phase 12–13) | `Deferred` |
| **Heavy Local Neural Models** (local LLMs, large neural OCR/PyTorch stacks) | Post-Launch (Phase 14+) | `Deferred` |
| **Audio/Voice/TTS, Native Mobile Apps, Installable PWA** | Post-Launch (Phase 14+) | `Deferred` |

---

## 5. Phase 1 Cross-Document Consistency Check

*(Read across all 14 source files. No existing files were modified during Task 1.10.)*

### 5.1 Substantive Cross-Document Alignment Notes

| # | Conflict / Difference Found | Authoritative Resolution Followed in Blueprint | Action Needed |
| :---: | :--- | :--- | :--- |
| **1** | **`PRD.md` `PDR-004` vs. `MVP_SCOPE.md` `MVP-041` / `ARCH` J.5 / `DB` Sec. 8.2:** `PDR-004` states material deletion removes extracted text and linked retained original; `MVP-041` and Tasks 1.4/1.6 forbid auto-deleting separately retained originals, shared chunks, or unrelated content. | **`MVP-041` / Task 1.6 (`DB` Sec. 8.2)** — `MATERIAL_SOURCE_ASSET` prevents destructive cascades. | Future doc-sync edit to `PRD.md` `PDR-004` (non-blocking for Phase 2). |
| **2** | **`PRD.md` (`v0.2.0`) Sec. 22 / `NG-05` / `OQ-05` vs. `MVP_SCOPE.md` (`v0.1.4`):** Earlier `PRD.md` excluded peer chat, shared groups, leaderboards, OCR/HWR, mock exams, Google Calendar, and offline access; `MVP_SCOPE.md` elevates them to mandatory Day-One requirements (keeping audio/voice/TTS, native apps, and installable PWA excluded). | **`MVP_SCOPE.md` (`v0.1.4`)** Day-One Launch Gate. | Future doc-sync pass aligning `PRD.md` with `MVP_SCOPE.md`. |
| **3** | **`SYSTEM_ARCHITECTURE.md` L.1 / L.4 vs. `COMM` (`v0.1.1`) Sec. 5.1 / 7.3:** Simplified diagram routes (`POST /auth/oauth/callback`, `POST /doubt-solver/solve`) vs. standardized versioned routes (`GET /api/v1/auth/oauth/google/start` + `POST /api/v1/auth/oauth/google/callback` with `state`/`nonce`/PKCE/CSRF; `POST /api/v1/workspaces/{workspace_id}/doubt-solver/solve`). | **`COMM` (`v0.1.1`)** stricter versioned contracts. | Optional diagram refresh in a later doc-sync pass. |
| **4** | **`SYSTEM_ARCHITECTURE.md` B.3 vs. `COMM` Sec. 10.1:** `ARCH` mentions "encrypted/account-scoped Offline Mutation Queue" whereas `COMM` defines account-scoped IndexedDB cleared on logout without client-side key management. | Tracked explicitly as **`SEC-OQ-02`**. | Resolve in Phase 3 / Phase 12 design. |
| **5** | **Supabase Auth (`PRD` `AAR-006`, `MVP` Sec. 6.2, `ARCH` Sec. N.3) vs. `OQ-02`:** Earlier docs name Supabase Auth as a candidate; not locked anywhere. | Kept strictly open as **`OQ-02`** (Option A: direct FastAPI vs. Option B: Supabase Auth) behind `AuthAdapter`. | Resolve via `SPK-03` before Phase 5. |
| **6** | **`PyTorch` / `Hugging Face` (`PRD` Sec. 2, `MVP` Sec. 6.2) vs. `NFR-008` (8 GB RAM):** Heavy local ML stacks conflict with Windows 11 / 8 GB RAM dev laptops. | Excluded from base runtime (`STACK`, `AI`); heavy local neural models deferred post-launch. | Reaffirmed in Tasks 1.8–1.9. |
| **7** | **`PRD` `OQ-03` SQLite example vs. Postgres parity (`STACK` Sec. 3.3):** SQLite diverges from PostgreSQL on composite FKs, `JSONB`, `tsvector`, and `pgvector`. | Recommended remote free-tier Postgres dev branch or lightweight local Postgres (`SPK-02`). | Validate in Phase 4. |
| **8** | **`PyMuPDF` (`PRD`/`MVP`/`ARCH` candidate) AGPLv3 license vs. partially open-source strategy:** AGPLv3 obligations require legal review against BSD `pypdf`/`pdfplumber`. | Flagged as **`Open Question`** in `STACK` Sec. 3.5 & 6.2. | Resolve before Phase 6 (`GATE-STACK-06`). |

### 5.2 Minor Header & Tracking Status-Label Drift Found

- **Stale Internal Spec Headers (Verified via `Select-String`):** Tasks 1.1–1.9 deliverable files retain their pre-approval/pre-commit header strings inside the documents themselves (e.g., `PRD.md` `Revised Draft for Review`, `MVP_SCOPE.md` / `SYSTEM_ARCHITECTURE.md` / `COMM` `Pending Approval`/`Review`, `DATABASE_SCHEMA_AND_RELATIONSHIPS.md` lines 14–15 `Approved — Awaiting Git Commit/Push`, and `SECURITY_PRIVACY_AND_THREAT_MODEL.md` / `TECH_STACK_AND_PACKAGES.md` / `AI_MODEL_AND_INFERENCE_STRATEGY.md` `Draft — Pending Review & Approval`). Authoritative closure status is tracked in Git history (`d3fa05d`–`0d27646`) and the 5 tracking docs (`PROJECT_ROADMAP.md`, `CURRENT_TASK.md`, `CHANGELOG.md`, `DECISIONS.md`, `PROJECT_CONTEXT.md`).
- **`DECISIONS.md` Line 116 (Section 9 `### Deferred`):** Still reads `remain deferred to Task 1.8` from when Task 1.7 closed (even though Task 1.8 is now closed in `f0f1c8f` and detailed in Section 10). Recommend updating during the Task 1.10 tracking update pass.

*(None of these minor header/label discrepancies block Phase 2 UI/UX design.)*

---

## 6. Phase 1 Exit Checklist & Formal Approval Sign-Off

### 6.1 Phase 1 Exit Checklist (Pass/Fail Readiness Gate for Phase 2)

| Check ID | Exit Criterion | Evidence | Status |
| :--- | :--- | :--- | :---: |
| **P1-EXIT-01** | Tasks 1.1–1.9 deliverables exist, reviewed, approved, committed & pushed to `origin/master`. | Commits `d3fa05d` → `ffd051a` (`0d27646`) verified in `git log` | **Pass** |
| **P1-EXIT-02** | Product vision, target users, Day-One Launch Gate (`MVP-001`–`053`, `MEM-001`–`005`), EN/HI scope, and exclusions finalized. | `PRD.md`, `TARGET_USERS_AND_PROBLEMS.md`, `MVP_SCOPE.md` | **Pass** |
| **P1-EXIT-03** | Modular Monolith + async worker architecture and `/api/v1/` + `/ws/v1` + AI/offline contracts finalized. | `SYSTEM_ARCHITECTURE.md`, `FRONTEND_BACKEND_AI_COMMUNICATION.md` | **Pass** |
| **P1-EXIT-04** | Complete technology-neutral logical schema (13 domains, 70 entities) & approved deletion/`"Deleted User"` policy documented. | `DATABASE_SCHEMA_AND_RELATIONSHIPS.md` (`v0.1.2`) | **Pass** |
| **P1-EXIT-05** | Threat model (61 IDs, 21 assets, 9 boundaries), 8-step purge, and 10 downstream security gates documented without false implementation claims. | `SECURITY_PRIVACY_AND_THREAT_MODEL.md` (`v0.1.0`) | **Pass** |
| **P1-EXIT-06** | Proposed stack, pinning policy (zero fabricated live versions), 5 spikes, and 7 Phase 3–4 gates aligned with Windows 11 / 8 GB RAM. | `TECH_STACK_AND_PACKAGES.md` (`v0.1.0`) | **Pass** |
| **P1-EXIT-07** | Free-first AI strategy, 4-tier routing, 5 adapters, separate Gate A/B privacy checklist, `DS-01`–`08`, and 8 Phase 7 gates documented without live-pricing/benchmark fabrications. | `AI_MODEL_AND_INFERENCE_STRATEGY.md` (`v0.1.0`) | **Pass** |
| **P1-EXIT-08** | All `Proposed`, `Open Question`, `Deferred`, and `Assumption` items preserved transparently (zero silent approvals). | Section 3 & Section 4 of this package | **Pass** |
| **P1-EXIT-09** | Cross-document conflicts and stale internal headers explicitly audited and recorded. | Section 5 of this package | **Pass** |
| **P1-EXIT-10** | Zero application code, SQL DDL, secrets, or premature package installs in the repository. | Repository state verified (`git status`) | **Pass** |
| **P1-EXIT-11** | **Phase 2 Readiness:** UI/UX inputs confirmed (official palette `#F3EDDA`/`#171717`/`#F25623`/`#4D4D4D`, Light/Dark/High-Contrast, WCAG 2.1 AA, School/College/Competitive dashboard profiles, 5 teaching modes, 9 visual formats, `TU-OQ-07`/`09`, `OQ-10`/`MVP-UNR-08`/`14` queued for Phase 2). | Sections 3.1 & 4.1 | **Pass** |
| **P1-EXIT-12** | **Formal Stakeholder Sign-Off** closing Task 1.10 and authorizing entry to Phase 2. | Section 6.2 below | **Pass (Approved 2026-12-21)** |

### 6.2 Formal Phase 1 Approval Sign-Off

| Field | Value |
| :--- | :--- |
| **Gate Name** | Phase 1 Exit Gate — *Approved Product and Technical Blueprint* (Task 1.10) |
| **Authorizes Entry To** | **Phase 2: UI/UX & Design System** *(with Phase 1 open questions & spikes carrying into their assigned Phases 2–13)* |
| **Approver** | Aditya Kumar Singh (Project Owner) |
| **Approval Status** | **Approved — Awaiting Git Commit/Push** |
| **Approval Date** | `2026-12-21` |
| **Notes / Conditions** | Phase 1 product and technical blueprint approved; Phase 2 entry authorized after Task 1.10 Git closure. All Proposed, Open Question, and Deferred items carry forward to Phases 2–13. |
