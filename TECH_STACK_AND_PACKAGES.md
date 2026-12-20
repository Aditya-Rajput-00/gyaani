# Technology Stack & Package Strategy: Gyaani (ज्ञानी)

**Tagline:** *Learn Smarter. Remember Better.*

---

## 1. Document Metadata, Purpose, Boundaries & Explicit Disclaimers

| Attribute | Value |
| :--- | :--- |
| **Product Name** | Gyaani (ज्ञानी) |
| **Document Title** | Technology Stack & Package Strategy — Phase 1, Task 1.8 |
| **Roadmap Phase** | Phase 1: Product Planning & Architecture (14-Phase Project Roadmap) |
| **Version** | `0.1.0` (Initial Draft — Pending Independent Review) |
| **Status** | Draft — Pending Review & Approval |
| **Last Updated** | 2026-12-21 |
| **Release Target** | Day-One Production-Ready Launch Gate (`MVP-001`–`MVP-053`, `MEM-001`–`MEM-005`) |
| **AI Model Boundary** | Free-first LLM, embedding, OCR, and HWR model selection & inference routing are **Deferred to Task 1.9** |

### 1.1 Document Purpose

This document defines Gyaani's **recommended technology stack, architectural tooling choices, alternatives considered, tradeoffs, cost/free-tier guardrails, and package-version pinning strategy** grounded in approved Phase 1 specifications (`Tasks 1.1–1.7`). It prepares Phases 3–4 for clean, reproducible installation without locking premature vendor choices or AI models.

### 1.2 Explicit Disclaimers

> [!WARNING]
> **Proposed Planning Document — Not Installed Code or Verified Pricing:**
> 1. **No Installed or Tested Code:** Nothing in this document claims that any framework, package, database, broker, or hosting integration has been installed, configured, benchmarked, or tested yet.
> 2. **No Verified Live Pricing or Free-Tier Guarantees:** Free-tier limits, cloud hosting specs, egress quotas, and API pricing change frequently and are **not** verified live here. Hosting and managed services must be re-verified immediately before provisioning.
> 3. **No Fabricated Package Version Numbers:** Exact live "latest" package versions have **not** been resolved against package registries in this planning task. Concrete pinned versions are marked **`Pending Installation Verification (Phases 3–4)`** rather than invented.
> 4. **All Stack Picks Are `Proposed` Until Approved:** Candidate frameworks and libraries (including roadmap candidates such as React + Vite, Python + FastAPI, PostgreSQL, and Supabase Auth) remain **`Proposed`** (or **`Open Question`** where competing options exist) until stakeholder approval.
> 5. **AI Model Selection Deferred to Task 1.9:** This document defines *adapter boundaries and non-AI tooling* only. All LLM, embedding, OCR, and handwriting recognition (HWR) model choices, benchmarking, and provider retention/training evaluations are strictly **`Deferred`** to **Task 1.9**.

### 1.3 Scope & Boundaries

**In Scope:**
- Evaluation criteria and hard constraints (hardware, free-first cost model, architecture, security/privacy, bilingual EN/HI + math).
- Stack recommendations and alternatives across frontend, backend, async workers/queues, DB & hybrid search, auth/security, document parsing/PDF/visuals, real-time CRDT/WebSockets, infrastructure/integrations, and QA/linting tooling.
- Package pinning, lockfile, dependency-separation, and partially open-source repository hygiene strategies.
- Explicit deferral table for Task 1.9, open questions, cross-document notes, pre-implementation spikes, and measurable acceptance criteria.

**Out of Scope:**
- Application code, `package.json`, `requirements.txt`, `pyproject.toml`, Dockerfiles, CI YAML files, Terraform/IaC configs, or SQL DDL.
- Package installation or runtime benchmarking.
- Final LLM, embedding, OCR, or HWR model/vendor selection (`Deferred` to **Task 1.9**).

### 1.4 Decision Classification Taxonomy

| Tag | Meaning |
| :--- | :--- |
| **`Approved`** | Explicitly finalized in an approved Phase 1 document (`Tasks 1.1–1.7`). |
| **`Proposed`** | Recommended technology, library, or strategy in Task 1.8 awaiting formal approval and Phase 3–4 installation verification. |
| **`Open Question`** | Unresolved decision with competing options, unvalidated technical spikes, or pending policy/threshold values. |
| **`Deferred`** | Explicitly assigned to **Task 1.9** (AI model/inference strategy) or a later implementation/launch phase. |
| **`Assumption`** | Unvalidated premise about free-tier availability, Windows 11 memory headroom, Devanagari rendering, or library compatibility requiring spike verification. |

### 1.5 Authoritative Source Documents

| Short Alias | Source Document | Version / State | Role in Task 1.8 |
| :--- | :--- | :--- | :--- |
| **`PRD`** | [PRD.md](file:///d:/Project/gyaani/PRD.md) | `v0.2.0` | Baseline requirements, 8 GB RAM constraint, `AAR-006`, `OQ-01`–`OQ-14`. |
| **`TUP`** | [TARGET_USERS_AND_PROBLEMS.md](file:///d:/Project/gyaani/TARGET_USERS_AND_PROBLEMS.md) | Initial approved version | Segments, `EN`/`HI` bilingual needs, `TU-OQ-01`–`TU-OQ-10`. |
| **`MVP`** | [MVP_SCOPE.md](file:///d:/Project/gyaani/MVP_SCOPE.md) | `v0.1.4` | Day-One launch gate (`MVP-001`–`MVP-053`, `MEM-001`–`MEM-005`), Sec. 6.2 proposed stack, `MVP-UNR-*`. |
| **`ARCH`** | [SYSTEM_ARCHITECTURE.md](file:///d:/Project/gyaani/SYSTEM_ARCHITECTURE.md) | `v0.1.2` | Modular Monolith + async workers, Sec. K deployment options, Sec. N.3 Task 1.8 list. |
| **`COMM`** | [FRONTEND_BACKEND_AI_COMMUNICATION.md](file:///d:/Project/gyaani/FRONTEND_BACKEND_AI_COMMUNICATION.md) | `v0.1.1` | `/api/v1/`, `/ws/v1`, SSE option, `Idempotency-Key`, `client_event_id`, adapter interfaces. |
| **`DB`** | [DATABASE_SCHEMA_AND_RELATIONSHIPS.md](file:///d:/Project/gyaani/DATABASE_SCHEMA_AND_RELATIONSHIPS.md) | `v0.1.2` (`b6d715a`) | 13 domains / 70 logical entities, composite FKs, canonical mastery, `"Deleted User"` / purge semantics. |
| **`SEC`** | [SECURITY_PRIVACY_AND_THREAT_MODEL.md](file:///d:/Project/gyaani/SECURITY_PRIVACY_AND_THREAT_MODEL.md) | `v0.1.0` (`b83939f`) | 61 threat IDs, 8-step account deletion, 10 gates, `SEC-OQ-01`–`SEC-OQ-06`. |
| **`ROAD`** | [PROJECT_ROADMAP.md](file:///d:/Project/gyaani/PROJECT_ROADMAP.md) | Updated `2026-12-21` | Phase 1 status (`Tasks 1.1–1.7 Completed`; `Task 1.8` next). |
| **`TASK`** | [CURRENT_TASK.md](file:///d:/Project/gyaani/CURRENT_TASK.md) | Updated `2026-12-21` | Task 1.7 closure (`b83939f`, tracking closure `c96aa12`) & Task 1.8 deferred scope. |
| **`DEC`** | [DECISIONS.md](file:///d:/Project/gyaani/DECISIONS.md) | Updated `2026-12-21` | Approved vs. pending/deferred decision register. |
| **`CTX`** | [PROJECT_CONTEXT.md](file:///d:/Project/gyaani/PROJECT_CONTEXT.md) | Updated `2026-12-21` | Consolidated living project summary. |

---

## 2. Evaluation Criteria & Hard Constraints

### 2.1 Hard Constraints (Inherited from Approved Specs)

| Constraint | Requirement | Source | Classification |
| :--- | :--- | :--- | :--- |
| **Local Dev Hardware** | Must build, run, and pass tests smoothly on **Windows 11, 8 GB RAM, 512 GB SSD** with **no heavy local LLMs** or bloated multi-container stacks. | `PRD` `NFR-008`, `RSK-06`; `MVP` Sec. 6.1 | `Approved` |
| **Free-First & Cost Realism** | 100% free for students (no paywalls); prefer free/open-source tooling and low-cost hosting, while **never assuming unlimited permanently free hosted compute, storage, or inference**. | `PRD` Sec. 18, `RSK-01`; `MVP` Sec. 1.1, 6.1 | `Approved` |
| **Architecture Alignment** | Browser-first **Modular Monolith + Asynchronous Worker Pool**; `/api/v1/` REST/JSON (`snake_case`, `202` jobs); `/ws/v1` authenticated WebSockets with REST polling fallback; account-scoped offline IndexedDB (no installable PWA). | `ARCH` Sec. A.1, H.1; `COMM` Sec. 3–10 | `Approved` |
| **Security & Privacy Alignment** | OAuth PKCE + `state` + `nonce`, CSRF on cookie routes, refresh rotation with `token_family_id` reuse detection, RBAC + `can_comment`, strict workspace isolation, private object storage (short-lived signed URLs), no direct frontend AI calls, zero secrets in repo, 8-step account deletion purge. | `SEC` Sec. 4–5, 8.2; `COMM` Sec. 5, 11 | `Approved` |
| **Bilingual & Math Fidelity** | Full **English and Hindi (Devanagari UTF-8)**, Hinglish where supported, canonical term preservation, and **LaTeX math** rendering across web UI, editable notes, visuals, and downloadable PDFs. | `PRD` `LR-001`–`006`; `MVP` `MVP-022`, `MVP-037` | `Approved` |
| **Partially Open-Source Separation** | Cleanly isolate public-eligible UI/utility/docs modules from proprietary AI orchestration, personalization/memory logic, business logic, and secrets. | `PRD` Sec. 9.4, `NFR-007` | `Approved` |
| **Zero Vendor Lock-In on Adapters** | Auth, AI, OCR/HWR, storage, calendar, email, and queue integrations sit behind swappable backend adapter interfaces. | `ARCH` Sec. A.4, I; `COMM` Sec. 6.1 | `Approved` |
| **Browser & Accessibility Support** | Responsive web (`360px+` to `1280px+`) on current Chrome, Edge, Firefox, Safari; **WCAG 2.1 Level AA**; Light/Dark/High-Contrast themes + brand palette (`#F3EDDA`, `#171717`, `#F25623`, `#4D4D4D`). | `PRD` `NFR-005`–`006`, `NFR-009`; `MVP` `MVP-038`–`039` | `Approved` |

### 2.2 Evaluation Criteria (Decision Rubric)

Every candidate in Section 3 is evaluated against six weighted priorities (`Proposed` ranking):
1. **Low Local Memory Footprint (`High`):** Runs comfortably alongside VS Code + browser on Windows 11 / 8 GB RAM without requiring Docker Desktop + 6 containers at once.
2. **Free/Open-Source & Cost Predictability (`High`):** Permissive open-source licenses preferred; low idle RAM/CPU to fit starter/free-tier PaaS constraints.
3. **Security & Relational Integrity (`High`):** Native support for `DB` composite FKs, strict input/output validation, XSS sanitization, and `SEC` controls.
4. **English / Hindi (Devanagari) & Math Support (`High`):** Must not break UTF-8 conjuncts (*matras*) or LaTeX expressions.
5. **Simplicity & Maintainability (`Medium-High`):** Few moving parts; strong Python/TypeScript ecosystems and clear typing.
6. **Exit Path / Portability (`Medium`):** Avoid proprietary data formats or irreplaceable vendor SDK lock-in.

---

## 3. Core Technology Stack Decisions

*(All selections below are **`Proposed`** unless explicitly tagged **`Open Question`** or **`Deferred`**. Exact versions are **`Pending Installation Verification (Phases 3–4)`** — see Section 4.)*

### 3.1 (a) Frontend Framework, Build Tool, State, Styling, Math & Offline

| Layer | Recommended Candidate | Alternatives Considered | Rationale & Tradeoffs | Free-Tier / Cost & Security Fit | Tag |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Language & UI Framework** | **React + TypeScript** | Vue 3, Svelte/SvelteKit, Next.js | Matches roadmap candidate; massive ecosystem for math, rich-text editors, accessibility, and diagramming. TypeScript catches contract mismatches against `/api/v1/` envelopes early. *Tradeoff:* Slightly more library assembly than Next.js, but avoids SSR server hosting cost for a static-CDN SPA (`ARCH` Sec. K). | 100% OSS (MIT); static bundle deploys free on CDN; zero server-side rendering compute cost. | `Proposed` |
| **Build Tool** | **Vite** | Webpack, Next.js, Parcel | Roadmap candidate; very fast dev startup and low RAM usage on Windows 11 / 8 GB RAM. Clear env-var prefixing (`VITE_`) helps prevent leaking backend secrets (`SEC` `THR-AI-05`). | 100% OSS (MIT); fast CI builds save free CI minutes. | `Proposed` |
| **Routing** | **React Router** | TanStack Router, Wouter | Mature client-side routing with nested workspace/folder layouts and lazy route splitting. Client guards remain UX-only (`THR-AUTHZ-07`). | 100% OSS (MIT); lightweight. | `Proposed` |
| **Server State & Query Caching** | **TanStack Query** | RTK Query, SWR, manual `fetch` hooks | Native cache keying by `(user_id, workspace_id, resource, filters)` (`COMM` Sec. 3.4), optimistic rollback, request cancellation via `AbortController`, and easy full-cache wipe on logout (`THR-AUTH-08`). | 100% OSS (MIT); minimizes redundant API calls. | `Proposed` |
| **Local UI & Timer State** | **Zustand** *(or React Context for theme/auth)* | Redux Toolkit, Jotai | Minimal boilerplate and tiny bundle for theme (`light`/`dark`/`system`), high-contrast, font scale, active dashboard profile, timer tick, and **in-memory-only access token** (`THR-AUTH-06`). | 100% OSS (MIT); access token stays out of `localStorage`/`sessionStorage`. | `Proposed` |
| **Forms & Client Validation** | **React Hook Form + Zod** | Formik + Yup | Performant accessible form handling (`MVP-038`) and schema validation matching backend `/api/v1/` payloads (UX convenience only; server stays authoritative). | 100% OSS (MIT). | `Proposed` |
| **Styling & Accessibility Primitives** | **Tailwind CSS + CSS Custom Properties + Radix UI Primitives** *(or Headless UI)* | MUI, Ant Design, Chakra UI | Cleanly encodes official palette (`#F3EDDA`, `#171717`, `#F25623`, `#4D4D4D`) and Light/Dark/High-Contrast tokens (`MVP-UNR-14`) without heavy coaching-portal themes. Radix primitives deliver WCAG 2.1 AA keyboard/focus/ARIA behavior (`MVP-038`). | 100% OSS (MIT); zero runtime CSS-in-JS overhead. | `Proposed` |
| **Markdown, XSS Sanitization & LaTeX Math** | **`react-markdown` + `remark-math` + `rehype-katex` (`KaTeX`) + `rehype-sanitize`** *(or DOMPurify where raw HTML occurs)* | MathJax, `marked` + raw HTML | Fast client-side LaTeX rendering (`KaTeX` is lighter than MathJax), strict allowlist sanitization blocking `<script>`/`javascript:`/handlers (`THR-COL-05`, `THR-AI-07`), preserves Devanagari + math inline. *Tradeoff:* Check edge-case LaTeX macros not supported by KaTeX. | 100% OSS; safe rendering pipeline. | `Proposed` |
| **HTTP / SSE Client** | **Native `fetch` wrapper** *(+ `AbortController`)* | Axios | Zero extra dependency; supports streaming SSE (`stream: true` Ask AI proposal), custom headers (`Authorization`, `X-Request-ID`, `X-CSRF-Token`, `Idempotency-Key`), and `credentials: "include"` for `HttpOnly` refresh cookies (`COMM` Sec. 5.2, 7.1). | Built-in browser API. | `Proposed` |
| **Offline Storage (Non-PWA)** | **IndexedDB via `Dexie.js`** *(or `idb`)* + optional **minimal non-installable Service Worker** *(Workbox or plain SW, NO web app manifest/install prompt)* | `localStorage` (too small, sync-blocking), full PWA plugin (excluded!) | Account-scoped DB (`gyaani_offline_{user_id}`) cleared on logout (`COMM` Sec. 10.1), survives reloads (`MVP-029`), stores queued `client_event_id` mutations (`MVP-047`). *Tradeoff:* Client-side encryption key lifecycle remains **`Open Question` (`SEC-OQ-02`)**; concrete wrapper pending **`MVP-UNR-11`**. | 100% OSS (Apache-2.0 / ISC); zero PWA installability packaging. | `Proposed` / `Open Question` *(`MVP-UNR-11`, `SEC-OQ-02`)* |

---

### 3.2 (b) Backend Framework, Validation, Async Workers, Job Queue & Pub/Sub Broker

| Layer | Recommended Candidate | Alternatives Considered | Rationale & Tradeoffs | Free-Tier / Cost & Security Fit | Tag |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Language & Web API** | **Python + FastAPI + Uvicorn** | Django + DRF, Node.js/NestJS, Go | Roadmap candidate; native async I/O, built-in OpenAPI docs matching `/api/v1/`, native WebSockets + SSE streaming, strong Python ecosystem for PDF/DOCX/PPTX parsing and future AI orchestration adapters (Task 1.9). | 100% OSS; runs lightly in ~80–150 MB RAM on Windows 11 dev laptop without GPU. | `Proposed` |
| **Validation & Config** | **Pydantic + `pydantic-settings`** | Marshmallow, dataclasses | Strict request/response schema validation for canonical `{ data, meta }` / `{ error }` envelopes, structured LLM JSON validation (`THR-AI-01`), and typed fail-fast env secret loading. | 100% OSS (MIT); prevents malformed payload bugs. | `Proposed` |
| **ORM & Migrations** | **SQLAlchemy (async/2.x style) + Alembic** | Tortoise ORM, Prisma Python, raw SQL | Mature support for composite `(workspace_id, ...)` and `(user_id, ...)` FKs, `CHECK` constraints, `ON DELETE SET NULL`/`RESTRICT`/`CASCADE`, parameterized queries (SQLi defense), and reversible versioned migrations. | 100% OSS (MIT). | `Proposed` |
| **Outbound HTTP Client** | **`httpx`** *(async)* | `requests` (sync-only), `aiohttp` | Unified async HTTP client for external AI/OCR/Google Calendar/Email adapters with strict connect/read timeouts, connection pooling, and redirect-disable options for SSRF defense (`THR-EXT-03`). | 100% OSS (BSD). | `Proposed` |
| **Job Queue & Async Workers** | **Primary Lean Option: PostgreSQL-backed Queue** *(or lightweight Python worker library)* **OR Redis/Valkey + `ARQ`** *(behind `JobQueueAdapter`)* | Celery + RabbitMQ (too heavy for 8 GB RAM / free tier), AWS SQS (cloud lock-in) | Decouples `202 Accepted` ingestion, OCR/HWR, study kit generation, PDF exports, reminders, and account-deletion purge (`ARCH` Sec. A.1). **PostgreSQL-backed queue** saves a full infrastructure service (RAM & cost) in Phase 4 dev and early launch; **Redis/Valkey + `ARQ`** adds faster throughput and native Pub/Sub when scaling. Separate queue names isolate heavy OCR/PDF jobs from interactive jobs (`THR-DOS-02`). | Avoids RabbitMQ/heavy broker RAM spikes; free-tier Redis/Valkey (e.g., Upstash/self-hosted) or zero-extra-infra DB queue. Final choice verified in Phase 4. | `Proposed` / `Open Question` *(broker timing)* |
| **Pub/Sub & WebSocket Fan-Out** | **In-process adapter (single-instance dev/early MVP) -> Redis/Valkey Pub/Sub (multi-instance prod)** | Kafka (massive overkill), NATS | Satisfies `workspace:{id}` and `user:{id}` channel partitioning (`COMM` Sec. 9.1) with zero extra service on 8 GB Windows laptop, while offering a clean horizontal-scaling path behind the Pub/Sub interface. | Minimal RAM locally; free-tier/low-cost Valkey/Redis when running >1 API instance. | `Proposed` |
| **Scheduled Tasks** | **`APScheduler`** *(or dedicated cron trigger against DB)* | Celery Beat | Runs recurring reminders (`REMINDER_RULE`) and two-way Google Calendar delta sync (`SYS-ARCH` I.1) cleanly without running Celery. Use DB locks so multiple instances don't double-fire. | 100% OSS (MIT); tiny footprint. | `Proposed` |

---

### 3.3 (c) Primary Relational Database & Hybrid Vector + Full-Text Search Strategy

| Layer | Recommended Candidate | Alternatives Considered | Rationale & Tradeoffs | Free-Tier / Cost & Security Fit | Tag |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Production Primary Relational DB** | **PostgreSQL** | MySQL/MariaDB, MongoDB (poor fit for composite FKs/RBAC/strict relational deletes) | Roadmap preferred direction (`DB` Sec. 1.5, `DEC` Sec. 3); first-class support for composite `(workspace_id, ...)` / `(user_id, ...)` FKs, `CHECK` constraints (`account_status`, `private_memory_applied = false`), `ON DELETE SET NULL`/`RESTRICT`/`CASCADE`, JSONB, transactions, and atomic deletion. | 100% OSS; free/starter managed tiers available (e.g., Neon, Supabase — limits subject to change, re-verify before provisioning). | `Proposed` |
| **Local Development DB (Windows 11 / 8 GB RAM)** | **Option A: Free-tier remote cloud PostgreSQL dev branch** *(preferred for 0 local RAM)* **OR Option B: Single lightweight local PostgreSQL service** *(no full Docker suite required)* | SQLite | SQLite saves RAM, **but** diverges from Postgres on composite FK edge cases, `JSONB`, `tsvector`, `pgvector`, and async concurrency—creating "works on dev, fails on prod" risk (`Assumption`). Using Postgres directly (cloud dev branch or native Windows Postgres install) guarantees schema parity. | Option A uses ~0 MB local RAM (requires internet); Option B runs offline in ~100–250 MB RAM. | `Proposed` |
| **Vector Search** | **`pgvector` extension inside PostgreSQL** | Qdrant, Pinecone, Chroma, Weaviate | Keeps chunk metadata, `EXTRACTED_CHUNK`, `INDEX_SYNC_RECORD`, and vectors in **one ACID database**. Eliminates cross-store sync drift, avoids a separate vector service eating RAM/budget, and guarantees `workspace_id IN (authorized_workspaces)` permission filtering + immediate deletion consistency (`THR-AUTHZ-03`, `THR-DEL-04`). *Tradeoff:* Check index RAM limits on starter DB tiers at high chunk counts. | 100% OSS; zero extra vendor bill in early launch. Embedding vector dimension strictly **`Deferred` to Task 1.9**. | `Proposed` |
| **Full-Text Search (FTS)** | **PostgreSQL native FTS (`tsvector` + GIN) + `pg_trgm`** | Meilisearch, Typesense, Elasticsearch/OpenSearch | Zero extra service/RAM; executes hybrid **Vector + FTS** inside one permission-filtered SQL query (`ARCH` Sec. E.2). *Hindi/Devanagari caveat:* Postgres's built-in stemmers don't stem Hindi natively—use `simple` dictionary + `pg_trgm` trigram/substring indexing and validate Devanagari recall during Phase 6 spike (`Assumption`). | 100% OSS; zero extra infra cost. | `Proposed` / `Assumption` *(Hindi FTS recall)* |

---

### 3.4 (d) Authentication & Security Layer

| Layer | Recommended Candidate | Alternatives Considered | Rationale & Tradeoffs | Free-Tier / Cost & Security Fit | Tag |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Auth Implementation (`OQ-02`)** | **Option A: Direct Backend OAuth 2.0/OIDC + Cookie/JWT (FastAPI-managed)** vs. **Option B: Supabase Auth (Managed Candidate, `AAR-006`)** | Auth0, Clerk, Firebase Auth (tighter lock-in / free MAU limits / harder `USER` purge alignment) | **Option A (Direct Backend):** Full control over PKCE/`state`/`nonce`, `HttpOnly` refresh cookie + `AUTH_TOKEN_FAMILY` reuse detection (`THR-AUTH-05`), zero third-party auth MAU cap, and clean physical `USER` row deletion (`THR-DEL-06`). *Tradeoff:* More security-critical backend code to write & audit. **Option B (Supabase Auth):** Faster Google OAuth + email verification + reset setup, built-in hardening. *Tradeoff:* Requires careful bridging to FastAPI's `AUTH_TOKEN_FAMILY`, `HttpOnly` cookie CSRF model, and dual-store account deletion purge (Supabase `auth.users` + app `USER`). **Must stay behind `AuthAdapter` interface.** | Option A has zero MAU cap; Option B has generous starter MAU tiers (verify before provisioning). **Final choice remains `Open Question` (`OQ-02`).** | `Open Question` *(`OQ-02`)* / `Proposed` *(adapter)* |
| **Password Hashing / KDF** | **`argon2-cffi` (Argon2id)** *(if Option A)* | `bcrypt`, `scrypt` | Modern memory-hard KDF recommended by OWASP (`THR-AUTH-07`). Tune memory/iteration parameters so hashing fits comfortably inside 512 MB–1 GB PaaS containers without OOM or DoS. | 100% OSS (MIT). | `Proposed` |
| **OAuth / JWT / Encryption Crypto** | **`Authlib` (OAuth/OIDC) + `PyJWT` + `cryptography` (AES-GCM/Fernet)** | `python-jose` (unmaintained history risk) | `Authlib` supports PKCE (`S256`), `state`, and OIDC `nonce` verification; `cryptography` encrypts `CALENDAR_CONNECTION` access/refresh tokens at rest (`THR-EXT-01`). | 100% OSS (BSD/Apache-2.0). KMS choice **`Deferred`**. | `Proposed` |
| **Rate Limiting & CSRF** | **Custom ASGI/FastAPI CSRF middleware + `slowapi` / custom token-bucket limiter** *(Redis/Valkey-backed in prod; in-memory/DB in single-node dev)* | Edge-only rate limiting | Protects cookie endpoints with Origin/Referer + double-submit `X-CSRF-Token` (`THR-AUTH-04`) and enforces per-user/per-IP fair-use quotas **before** paid AI/OCR calls (`THR-DOS-01`). Exact limits remain **`Open Question` (`MVP-UNR-15`/`OQ-09`)**. | 100% OSS; exact CORS/CSP/cookie profile **`Open Question` (`SEC-OQ-06`)**. | `Proposed` / `Open Question` *(`OQ-09`, `SEC-OQ-06`)* |
| **Secret Scanning & Security Checks** | **`gitleaks` (pre-commit + CI) + `pip-audit` + `npm audit` + `bandit`** | TruffleHog, Snyk | Catches leaked keys/tokens before commit (`PRD` `RSK-07`, `GATE-LOG-01`) and flags vulnerable dependencies in CI. | 100% OSS / free CLI tools. | `Proposed` |

---

### 3.5 (e) Document Parsing, OCR/HWR Hooks, PDF Export & Visual Diagram Renderer

| Layer | Recommended Candidate | Alternatives Considered | Rationale & Tradeoffs | Free-Tier / Cost & Security Fit | Tag |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **PDF Text & Layout Extraction** | **`PyMuPDF` (`fitz`)** | `pypdf`, `pdfplumber`, `pdfminer.six` | Roadmap candidate (`MVP` Sec. 6.2); fast C-backed text, page coordinate, and bounded-DPI rasterization (for scanned pages routed to OCR adapter). *License note:* Verify **AGPLv3** implications vs. `pypdf` (BSD) given Gyaani's partially open-source strategy (`PRD` Sec. 9.4)! | Very fast/low RAM. **Check AGPLv3 vs. BSD (`pypdf`/`pdfplumber`) during Phase 4 license review.** | `Proposed` / `Open Question` *(license review)* |
| **Office Parsing (`.pptx` / `.docx`)** | **`python-pptx` + `python-docx` + `defusedxml`** | LibreOffice headless (too heavy for 8 GB laptop / free PaaS) | Roadmap candidates; extracts slides, speaker notes, headings, paragraphs, lists, and tables. Pair with bounded ZIP decompression checks + `defusedxml` against XXE/zip-bombs (`THR-FILE-03`). Legacy `.doc`/`.ppt` & `.txt`/`.md` remain **`Open Question` (`MVP-UNR-04`)**. | 100% OSS (MIT/BSD); lightweight pure Python. | `Proposed` / `Open Question` *(`MVP-UNR-04`)* |
| **MIME & Image Safety** | **`filetype` (or `python-magic`) + `Pillow`** | Trusting filename/header (insecure!) | Magic-byte MIME verification (`THR-FILE-01`); `Pillow` validates dimensions, strips unnecessary metadata, and resizes/normalizes doubt/handwriting images safely with `MAX_IMAGE_PIXELS` guard against decompression bombs. | 100% OSS; fast. Malware scanning strategy **`Open Question` (`SEC-OQ-04`)**. | `Proposed` / `Open Question` *(`SEC-OQ-04`)* |
| **OCR & Handwriting Recognition Hooks** | **Adapter Interfaces Only (`OCREngineAdapter`, `HandwritingAdapter`)** | Prematurely locking Tesseract/EasyOCR/cloud vision | EasyOCR/local neural OCR consumes heavy RAM on 8 GB Windows laptops; Devanagari + math handwriting fidelity requires real benchmarking. **Actual engine/vendor choice strictly `Deferred` to Task 1.9** (`MVP-UNR-03`). | Keeps architecture clean until Task 1.9 benchmarks accuracy, cost, and retention terms. | `Deferred` *(to Task 1.9)* |
| **YouTube Transcript Hook** | **Adapter Interface Only (`TranscriptAdapter`)** — candidates: `youtube-transcript-api` or official YouTube Data API v3 | Arbitrary web scraping (rejected!) | Legitimate transcript access only, 1 YouTube URL per chat (`MVP-007`), strict `https` host allowlist + no untrusted redirects (`THR-EXT-03`). Exact extraction method remains **`Open Question` (`OQ-04`)**. | Verify current platform ToS and rate limits before Phase 6 build. | `Open Question` *(`OQ-04`)* |
| **Visual Learning Renderer (9 Formats)** | **Declarative JSON `structured_spec` rendered by `Mermaid` + `Recharts` + `React Flow` (or `Cytoscape`)** | Raw LLM-generated SVG/HTML (XSS risk — `THR-AI-07`!), D3-only (high custom effort) | Covers all 9 finalized formats (`MVP-036`): flowcharts/timelines/process/step-by-step/mind maps (`Mermaid` with strict security mode), charts/graphs (`Recharts`), concept maps & labeled diagrams (`React Flow` / SVG overlay). All labels sanitized. Final combo validated in prototype spike (**`MVP-UNR-13`**). | 100% OSS (MIT); zero paid charting licenses. | `Proposed` / `Open Question` *(`MVP-UNR-13`)* |
| **Bilingual Devanagari + LaTeX + Visual PDF Export** | **Phase 2/6 Prototype Spike: `WeasyPrint` (HTML/CSS/SVG + HarfBuzz) vs. `Typst` vs. sandboxed `Playwright`/Chromium** *(paired with `Noto Sans` + `Noto Sans Devanagari` + `Noto Serif` open-source fonts)* | `ReportLab` (poor Devanagari conjunct shaping), `FPDF2` (weak complex math) | **`WeasyPrint`** gives great HarfBuzz Devanagari shaping and lower RAM than Chromium (requires native Pango/Cairo libs on Windows — test early!). **`Typst`** is tiny, blazing fast, with native math — verify Devanagari conjuncts & SVG embedding. **Sandboxed Chromium** guarantees pixel-perfect KaTeX+Devanagari parity but spikes RAM (`300–600+ MB` per render). | 100% OSS; exact engine **`Open Question` (`PRD` `OQ-06`, `MVP-UNR-13`)**; font pairing **`Open Question` (`OQ-10`)**. Must sandbox against local-file/network SSRF (`THR-AI-07`). | `Open Question` *(`OQ-06`, `OQ-10`, `MVP-UNR-13`)* |

---

### 3.6 (f) Collaboration / Real-Time Editing Library & WebSocket Support

| Layer | Recommended Candidate | Alternatives Considered | Rationale & Tradeoffs | Free-Tier / Cost & Security Fit | Tag |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **WebSocket Transport** | **FastAPI native ASGI WebSockets (`wss://.../ws/v1`)** + mandatory REST delta polling fallback | Socket.IO (extra protocol framing/overhead), Pusher/Ably (paid tier limits) | Matches `COMM` Sec. 9 directly: single-use WS ticket auth (`POST /api/v1/ws/ticket`), `workspace:{id}` & `user:{id}` partitioning, `25–30s` heartbeat, `sequence` gap-fill via REST polling behind campus firewalls. | 100% OSS; zero per-message SaaS bill. | `Proposed` |
| **Real-Time Co-Editing (CRDT/OT) & Editor** | **TipTap (ProseMirror) + `Yjs`** *(with Python bridge candidate `pycrdt` / `y-py`, periodic `MATERIAL_VERSION` snapshots)* | Automerge, ShareDB (Node-only OT), plain last-write-wins (violates `MVP-015`!) | Industry-standard conflict-free real-time editing + rich Markdown/math node support; offline collaborative editing remains disabled (`MVP-047`). *Tradeoff:* Python CRDT server interop (`pycrdt`) and binary state checkpointing add complexity — validate in Phase 8 spike (`MVP-UNR-06`). | 100% OSS (MIT); verify memory & relay design during spike. | `Proposed` / `Open Question` *(`MVP-UNR-06`)* |

---

### 3.7 (g) Infrastructure & Integrations

| Layer | Recommended Candidate | Alternatives Considered | Rationale & Tradeoffs | Free-Tier / Cost & Security Fit | Tag |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Frontend Static Hosting** | **Cloudflare Pages** *(or Vercel / Netlify free tier)* | Self-hosted Nginx on VPS | Global CDN, automatic HTTPS/TLS, instant rollbacks, generous static bandwidth. | Verify commercial/fair-use terms & free-tier limits before launch. | `Proposed` / `Assumption` |
| **Backend & Worker Hosting** | **Containerized Modular Monolith + lightweight worker on Render / Fly.io / Railway or small Linux VPS** | AWS ECS/EKS, GCP GKE (costly & complex for solo/small team) | Supports persistent WebSockets and background workers. *Tradeoff:* Free PaaS tiers enforce cold starts, `512 MB–1 GB` RAM caps, and limited always-on worker hours — verify WebSocket idle timeouts & pricing before launch. | No assumption of permanently free compute (`PRD` Sec. 18). | `Proposed` / `Assumption` |
| **Private Object Storage** | **S3-compatible private bucket via `boto3`** — prod: **Cloudflare R2** *(or Backblaze B2 / Supabase Storage)*; local dev: **local filesystem adapter** *(or optional MinIO)* | Public buckets (strictly prohibited — `THR-FILE-05`), storing blobs in Postgres (bloats DB backups) | Single `ObjectStorageAdapter` supports short-lived (`60–300s`) signed URLs (`COMM` Sec. 3.3), private-by-default ACLs, and immediate `retain_original = false` purge. Local filesystem mock saves MinIO's RAM footprint on 8 GB Windows laptop. | R2/B2 offer low-cost/free starter tiers with low/zero egress (verify current terms). | `Proposed` |
| **KMS & Secrets Management** | **MVP: gitignored `.env` (dev) + host encrypted env secrets (prod)**; **Later: Cloud KMS / Secrets Manager** | Committing `.env` (prohibited!) | Zero extra cost/complexity early while enforcing `PDR-008`; envelope key rotation & dedicated KMS **`Deferred`** until production hardening. | Requires `gitleaks` CI gate and distinct dev/staging/prod keys. | `Proposed` / `Deferred` *(prod KMS)* |
| **Transactional Email** | **Provider-agnostic `EmailAdapter` (SMTP or REST API)** — candidates: **Resend / Brevo / Amazon SES / SMTP** | Running own mail server (poor deliverability & maintenance) | Used only for verification, password resets, and opt-in reminders (`MVP-027`, `MVP-045`); includes unsubscribe headers and minimal non-sensitive bodies (`THR-EXT-05`). | Starter free tiers have daily send caps (verify before launch). | `Proposed` |
| **Google Calendar API** | **Google Calendar v3 REST via `httpx` (or `google-api-python-client`) behind `CalendarAdapter`** | Unofficial scraping (prohibited) | Minimal incremental OAuth scopes, `(calendar_connection_id, idempotency_key)` uniqueness, `etag`/`local_version` conflict handling, UTC+IANA TZ (`ARCH` Sec. I.1). Note Google OAuth app verification lead time for public launch! | Google API has quotas & verification review — plan early in Phase 11/13. | `Proposed` |
| **Structured Logging & Observability** | **`structlog` (JSON + redaction processor) + OpenTelemetry-compatible tracing hooks**; prod sink candidates: **Grafana/Loki, Axiom, or Sentry free tier** | Plain `print()` / unstructured text logs | Enforces `X-Request-ID` propagation and strips passwords, tokens, raw docs, prompts, and answers (`SEC` Sec. 6.1, `GATE-LOG-01`). Exact log/backup TTLs remain **`Open Question` (`MVP-UNR-15`/`OQ-12`)**. | Free tiers cap retention/volume — verify before provisioning. | `Proposed` / `Open Question` *(`OQ-12`)* |

---

### 3.8 (h) Testing, Linting & Code-Quality Tooling

| Area | Recommended Tooling | Purpose | Tag |
| :--- | :--- | :--- | :--- |
| **Frontend Unit / Component** | **Vitest + React Testing Library** | Fast Vite-native tests for UI state, accessibility semantics, offline queue logic, and XSS sanitization. | `Proposed` |
| **End-to-End & Accessibility** | **Playwright + `@axe-core/playwright`** | Browser E2E tests across Chrome/Edge/Firefox viewports (`360px+` / `1280px+`), automated WCAG 2.1 AA checks, reload offline tests (`MVP-029`), and Devanagari/math rendering checks. | `Proposed` |
| **Frontend Lint / Format / Types** | **ESLint + Prettier + TypeScript (`tsc --noEmit`)** | Enforces strict typing, React hook hygiene, and consistent style. | `Proposed` |
| **Backend Tests** | **`pytest` + `pytest-asyncio` + `httpx` AsyncClient** | Tests `/api/v1/` contracts, RBAC/IDOR matrices (`GATE-AUTHZ-01`), deterministic scoring, prompt-injection fixtures (`GATE-AI-01`), and 8-step account deletion purge (`GATE-DEL-01`). | `Proposed` |
| **Backend Lint / Format / Types** | **`ruff` + `mypy` *(or `pyright`)*** | Single ultra-fast linter/formatter (`ruff`) plus static type checking protecting adapter boundaries and privacy filters. | `Proposed` |
| **Security & CI Automation** | **GitHub Actions + `pre-commit` + `gitleaks` + `bandit` + `pip-audit` + `npm audit`** | Runs lint, type checks, tests, dependency CVE audits, and secret scanning on every PR. | `Proposed` |

---

## 4. Package Versions & Pinning Strategy

### 4.1 Practical Pinning Policy (`Proposed`)

1. **No Unverified Live Version Claims:** Exact version numbers are **not** fabricated in this planning document. Every package is pinned during Phase 3–4 scaffolding from live package registries and committed inside deterministic lockfiles.
2. **Backend (Python):**
   - Declare direct dependencies inside **`pyproject.toml`** separated into `[project.dependencies]` (runtime) and `[dependency-groups].dev` / optional extras (test, lint, type-check).
   - Generate and commit an **exact-pinned lockfile** (recommended: **`uv.lock`** using `uv`, or `requirements.lock` via `pip-tools`/`pip-compile` with `==` exact versions and optional hashes `--generate-hashes`).
   - CI installs strictly from the lockfile (never floating `>=` ranges in production builds).
   - Keep heavy ML packages (if ever evaluated in Task 1.9) out of base runtime dependencies so 8 GB RAM Windows laptops stay lean.
3. **Frontend (Node.js):**
   - Declare direct dependencies inside **`package.json`** separated cleanly between `dependencies` (runtime) and `devDependencies` (build, lint, test).
   - Commit **`package-lock.json`** (using `npm`, avoiding extra global package-manager friction unless team chooses `pnpm` in Phase 3); CI runs **`npm ci`** for deterministic reproducible installs.
4. **Runtime Version Pinning:**
   - Pin matching Python minor release (e.g., via `.python-version`) and Node LTS release (e.g., via `.nvmrc`) during Phase 3/4 setup once current LTS/supported compatibility with FastAPI, Pydantic, and native wheels on Windows 11 is verified.
5. **Security & Update Cadence:**
   - Automated monthly (or bi-weekly) dependency PR checks via Dependabot/Renovate, gated by CI tests, `pip-audit`, `npm audit`, and Windows 11 dev-machine smoke checks. Security patches for Critical/High CVEs are fast-tracked.

### 4.2 Candidate Package Register (Version Pinning Deferred to Phases 3–4)

| Package / Tool | Ecosystem | Role | License Note *(verify at install)* | Pinned Version | Tag |
| :--- | :--- | :--- | :--- | :--- | :--- |
| `react`, `react-dom` | npm (runtime) | UI library | MIT | `Pending Installation Verification (Phases 3–4)` | `Proposed` |
| `typescript`, `vite` | npm (dev) | Typing & build tool | Apache-2.0 / MIT | `Pending Installation Verification (Phases 3–4)` | `Proposed` |
| `react-router-dom` *(or `react-router`)* | npm (runtime) | Client routing | MIT | `Pending Installation Verification (Phases 3–4)` | `Proposed` |
| `@tanstack/react-query` | npm (runtime) | Server state & caching | MIT | `Pending Installation Verification (Phases 3–4)` | `Proposed` |
| `zustand` | npm (runtime) | Local UI/memory token state | MIT | `Pending Installation Verification (Phases 3–4)` | `Proposed` |
| `react-hook-form`, `zod` | npm (runtime) | Forms & schema validation | MIT | `Pending Installation Verification (Phases 3–4)` | `Proposed` |
| `tailwindcss`, `@radix-ui/*` | npm (dev/runtime) | Tokens, themes, accessible primitives | MIT | `Pending Installation Verification (Phases 3–4)` | `Proposed` |
| `react-markdown`, `remark-math`, `rehype-katex`, `rehype-sanitize`, `katex` | npm (runtime) | Markdown, LaTeX math, XSS sanitization | MIT | `Pending Installation Verification (Phases 3–4)` | `Proposed` |
| `dexie` *(or `idb`)* | npm (runtime) | Account-scoped IndexedDB offline cache | Apache-2.0 / ISC | `Pending Installation Verification (Phases 3–4)` | `Proposed` / `Open Question` *(`MVP-UNR-11`)* |
| `mermaid`, `recharts`, `@xyflow/react` *(React Flow)* | npm (runtime) | 9 visual learning formats | MIT | `Pending Installation Verification (Phases 3–4)` | `Proposed` / `Open Question` *(`MVP-UNR-13`)* |
| `@tiptap/*`, `yjs` | npm (runtime) | Editable notes & CRDT sync | MIT | `Pending Installation Verification (Phases 3–4)` | `Proposed` / `Open Question` *(`MVP-UNR-06`)* |
| `vitest`, `@testing-library/react`, `@playwright/test`, `@axe-core/playwright`, `eslint`, `prettier` | npm (dev) | Testing, a11y, lint, format | MIT / Apache-2.0 | `Pending Installation Verification (Phases 3–4)` | `Proposed` |
| `fastapi`, `uvicorn` | PyPI (runtime) | API gateway, WS, SSE | MIT / BSD | `Pending Installation Verification (Phases 3–4)` | `Proposed` |
| `pydantic`, `pydantic-settings` | PyPI (runtime) | Validation & typed config | MIT | `Pending Installation Verification (Phases 3–4)` | `Proposed` |
| `sqlalchemy`, `alembic`, `psycopg` *(async Postgres driver)* | PyPI (runtime) | Relational ORM, migrations, Postgres | MIT / LGPL-3.0 | `Pending Installation Verification (Phases 3–4)` | `Proposed` |
| `pgvector` *(Python client + DB ext)* | PyPI / DB (runtime) | Vector storage & hybrid RAG | MIT / PostgreSQL | `Pending Installation Verification (Phases 3–4)` | `Proposed` |
| `httpx` | PyPI (runtime) | Async HTTP adapters | BSD | `Pending Installation Verification (Phases 3–4)` | `Proposed` |
| `authlib`, `pyjwt`, `cryptography`, `argon2-cffi` | PyPI (runtime) | OAuth PKCE/OIDC, JWT, token encryption, KDF | BSD / MIT / Apache-2.0 | `Pending Installation Verification (Phases 3–4)` | `Proposed` *(subject to `OQ-02`)* |
| `boto3` | PyPI (runtime) | S3-compatible private object storage | Apache-2.0 | `Pending Installation Verification (Phases 3–4)` | `Proposed` |
| `pymupdf` *(verify AGPLv3!)* / alt: `pypdf` | PyPI (runtime) | PDF text/layout extraction | AGPLv3 *(vs. BSD)* | `Pending Installation Verification (Phases 3–4)` | `Proposed` / `Open Question` *(license)* |
| `python-pptx`, `python-docx`, `defusedxml`, `filetype`, `pillow` | PyPI (runtime) | Office parsing, XXE guard, MIME, images | MIT / PSF / HPND | `Pending Installation Verification (Phases 3–4)` | `Proposed` |
| `weasyprint` *(or `typst` / `playwright`)* | PyPI / binary (runtime) | Bilingual Devanagari + math PDF export | BSD / Apache-2.0 | `Pending Installation Verification (Phases 3–4)` | `Open Question` *(`OQ-06`, `MVP-UNR-13`)* |
| `structlog`, `apscheduler` | PyPI (runtime) | Redacted JSON logs & scheduler | MIT / Apache-2.0 | `Pending Installation Verification (Phases 3–4)` | `Proposed` |
| `redis` + `arq` *(optional multi-node)* | PyPI (runtime) | Queue & Pub/Sub broker | MIT | `Pending Installation Verification (Phases 3–4)` | `Proposed` *(optional phase)* |
| `pycrdt` *(or CRDT relay candidate)* | PyPI (runtime) | CRDT server interop | MIT | `Pending Installation Verification (Phases 3–4)` | `Open Question` *(`MVP-UNR-06`)* |
| `pytest`, `pytest-asyncio`, `ruff`, `mypy`, `bandit`, `pip-audit`, `pre-commit` | PyPI (dev) | Backend QA, lint, types, security | MIT / Apache-2.0 | `Pending Installation Verification (Phases 3–4)` | `Proposed` |

### 4.3 Partially Open-Source Repository Boundary (`PRD` `NFR-007`)

- **Proposed:** Organize codebase into clean top-level boundaries (separate repositories or strict workspace packages with independent license files):
  - **Public-eligible:** Design-system UI primitives, basic document parsing helpers, developer setup docs.
  - **Strictly proprietary/private:** AI orchestration, prompt pipelines, personalization/preference-memory logic, analytics/anti-guessing scoring, security configurations, internal datasets, and all secrets.
- Verify no proprietary prompt strings or API keys cross into public-eligible packages via CI boundary checks + `gitleaks`.

---

## 5. Explicitly Deferred to Task 1.9 (Free-First AI Model & Inference Strategy)

Per Phase 1 sequencing, **none** of the items below are decided in Task 1.8. All remain strictly **`Deferred` to Task 1.9**:

| Deferred Item | Linked Upstream IDs | What Task 1.9 Must Decide |
| :--- | :--- | :--- |
| **Primary & Fallback LLM Selection** | `OQ-01`, `MVP-UNR-02` | Free-first / low-cost LLM(s) for summaries, notes, definitions, formulas, quizzes, flashcards, grounded Ask AI, and all 5 teaching modes (`EN`/`HI`). |
| **Multimodal Doubt Solver / Vision Model** | `OQ-01`, `MVP-UNR-02` | Vision/math-capable model(s) for image, handwritten, equation, and diagram doubts (`MVP-035`). |
| **Short-Answer Rubric Grading Model** | `AIR-006`, `OQ-01` | Cost-efficient, structured-output, prompt-injection-resistant grading model. |
| **Embedding Model & Vector Dimension** | `OQ-01`, `MVP-UNR-02` | Multilingual (`EN`/`HI`) embedding model + fixed dimension size (required before finalizing `pgvector` column dimensions in Phase 4). |
| **OCR & Handwriting Recognition (HWR) Stack** | `MVP-UNR-03` | Devanagari + Latin + Hinglish + math equation OCR/HWR benchmarking (cloud vision API vs. lightweight open-source). |
| **API vs. Local Inference Routing** | `PRD` `AIR-009`, `NFR-008` | Clarifying role of `PyTorch` / `Hugging Face` (referenced in `PRD.md`) vs. remote APIs so 8 GB RAM dev laptops never OOM. |
| **Tiered Model Routing, Caching & Cost Caps** | `MVP-RSK-01`, `ARCH` Sec. M | Lightweight vs. stronger model routing, prompt caching/dedup, and fair-use input alignment. |
| **Provider Privacy & Retention Evaluation** | `PDR-006`, `PDR-009`, `OQ-01` | **Separate evaluation** of contractual **data-retention** (abuse logs, prompt caching) vs. **no-training** terms before selecting any provider (no unverified zero-data-retention claims). |

---

## 6. Open Questions, Conflicts & Pre-Implementation Verification Steps

### 6.1 Unresolved Open Questions (Preserved Without Invented Answers)

| ID | Unresolved Item | Impact on Stack / Implementation | Status |
| :--- | :--- | :--- | :--- |
| **`OQ-01` / `MVP-UNR-02`–`03`** | AI, embedding, OCR, and HWR model/provider selection & privacy terms. | Blocks final vector dimension & AI adapter wiring. | `Deferred` *(to Task 1.9)* |
| **`OQ-02`** | Supabase Auth (candidate) vs. direct FastAPI OAuth/JWT implementation. | Shapes Phase 5 auth adapter, `AUTH_TOKEN_FAMILY` flow, and `USER` deletion purge. | `Open Question` |
| **`OQ-04`** | Legitimate YouTube transcript extraction library/API & ToS/rate-limit fallback. | Shapes Phase 6 ingestion worker & SSRF boundary. | `Open Question` |
| **`OQ-06` / `MVP-UNR-13`** | Bilingual Devanagari + LaTeX + 9-visual PDF export engine & diagram library combo. | Requires spike comparing `WeasyPrint` vs. `Typst` vs. sandboxed Chromium. | `Open Question` |
| **`OQ-09` / `MVP-UNR-15`** | Exact numerical fair-use quotas (MB, pages, OCR/HWR caps, daily AI/Doubt Solver limits). | Configures rate-limiter & upload guards. | `Open Question` |
| **`OQ-10` / `MVP-UNR-08` / `MVP-UNR-14`** | Open-source Devanagari+Latin font pairing, Day-One Hindi UI chrome localization, and Dark/High-Contrast CSS tokens. | Shapes Phase 2 design system & PDF fonts. | `Open Question` |
| **`OQ-12` / `MVP-UNR-15`** | Exact retention/expiration TTLs for jobs, logs, audit trails, and backups. | Configures log sinks, backup rotation & TTL purge jobs. | `Open Question` |
| **`OQ-14` / `MVP-UNR-09`** | Material deletion vs. analytics history; Preparation Score formula/threshold; SM-2 vs. FSRS; anti-guessing XP algorithm. | Shapes Phase 9–10 domain services. | `Open Question` |
| **`MVP-UNR-04`** | Legacy `.ppt`/`.doc` support & `.txt`/`.md` plain-text extensions. | Affects document parser dependency list. | `Open Question` |
| **`MVP-UNR-05`** | Workspace invite mechanics, max member caps, chat/comment moderation tooling. | Affects Phase 8 collaboration layer. | `Open Question` |
| **`MVP-UNR-06`** | Final CRDT/OT library & Python server interop (`Yjs`/`pycrdt` vs. alternative). | Shapes Phase 8 co-editing implementation. | `Open Question` |
| **`MVP-UNR-07`** | Initial curated PYQ, exam pattern & syllabus catalog sourcing pipeline. | Operational data pipeline (not core app package). | `Open Question` |
| **`MVP-UNR-11`** | Concrete browser offline caching wrapper & conflict reconciliation UX. | Shapes Phase 3/8 offline store. | `Open Question` |
| **`TU-OQ-06` / `08` / `10`** | Minor/guardian consent policy, goal-personalization granularity, validation cohort criteria. | Legal/product/research scope outside package pinning. | `Open Question` |
| **`SEC-OQ-01`–`06`** | Free-text `@Name` scrubbing, IndexedDB client encryption, password/reset/invite TTLs, upload malware scanning, IR/breach SLAs, exact CORS/CSP/cookie profiles. | Security implementation configs refined in Phases 4–12. | `Open Question` |

### 6.2 Cross-Document Notes & Differences Flagged

1. **Supabase Auth Status (`PRD` `AAR-006` / `MVP` Sec. 6.2 / `ROAD` Phase 5):** Earlier documents list Supabase Auth as a *candidate implementation only* (not locked). Task 1.8 keeps Option A (direct FastAPI OAuth/JWT) vs. Option B (Supabase Auth) open under `OQ-02` behind `AuthAdapter`, noting the `AUTH_TOKEN_FAMILY` and physical `USER` row deletion tradeoffs.
2. **PyTorch / Hugging Face (`PRD` Sec. 2 / `MVP` Sec. 6.2 vs. `NFR-008` 8 GB RAM Constraint):** `PRD` and `MVP` mention PyTorch/Hugging Face as proposed AI/ML candidates, whereas `NFR-008` prohibits heavy local model execution on 8 GB RAM Windows laptops. **Task 1.8 excludes PyTorch/Hugging Face from the base runtime stack and defers inference strategy to Task 1.9.**
3. **Local Dev DB (`PRD` `OQ-03` SQLite suggestion vs. Postgres Parity):** `OQ-03` lists SQLite as an example local dev DB; Task 1.8 flags that SQLite diverges from PostgreSQL on composite FKs, `JSONB`, `tsvector`, and `pgvector`, recommending a remote free-tier Postgres dev branch or lightweight local Postgres service instead.
4. **`PyMuPDF` Licensing Note:** `PyMuPDF` is referenced in `PRD`/`MVP`/`ARCH` as a candidate PDF parser, but carries an **AGPLv3** license (commercial/open-source implications must be verified vs. BSD-licensed `pypdf`/`pdfplumber` before Phase 6).
5. **Offline Queue Encryption (`ARCH` Sec. B.3 vs. `COMM` Sec. 10.1):** `ARCH` mentions an "encrypted/account-scoped Offline Mutation Queue," while `COMM` specifies account-scoped IndexedDB cleared on logout without defining client-side encryption keys. Tracked under `SEC-OQ-02`.
6. **`PROJECT_ROADMAP.md` Task 1.8 Description:** Currently labeled generic `Pending definition (technology choices noted in architecture docs as deferred to Task 1.8)` — intentionally untouched here per restricted-file rules (update in tracking pass after approval).
7. **`DATABASE_SCHEMA_AND_RELATIONSHIPS.md` Header Metadata:** Lines 14–15 still show `Approved — Awaiting Git Commit/Push` despite commit `b6d715a`; untouched per restricted-file rules.

### 6.3 Recommended Pre-Implementation Verification Spikes (`Proposed`)

| Spike ID | When | Time-Boxed Goal | Exit Signal |
| :--- | :--- | :--- | :--- |
| **SPK-01** | Before Phase 6 | **Bilingual PDF Export Spike (`WeasyPrint` vs. `Typst` vs. Chromium):** Render sample doc with Hindi Devanagari conjuncts, mixed Hinglish, KaTeX/LaTeX equations, and embedded Mermaid diagram. | Zero missing glyphs (`□`), legible math, acceptable RAM on Windows 11 / 8 GB. |
| **SPK-02** | Phase 4 | **Postgres + `pgvector` + Hindi FTS Spike:** Validate composite FKs, `ON DELETE SET NULL`, `pgvector` indexing, and Devanagari keyword search (`simple` + `pg_trgm`). | Permission-filtered hybrid query works accurately and respects `INDEX_SYNC_RECORD` purge. |
| **SPK-03** | Before Phase 5 | **Auth Option A vs. B Spike (`OQ-02`):** Verify PKCE/`state`/`nonce`, `HttpOnly` refresh cookie + `AUTH_TOKEN_FAMILY` reuse revocation, and physical `USER` row deletion. | Zero dual-store orphan accounts; clean revocation of sessions + WS. |
| **SPK-04** | Before Phase 8 | **CRDT Interop Spike (`MVP-UNR-06`):** Prototype 2-tab `TipTap` + `Yjs` co-editing over FastAPI WebSockets with periodic snapshot flush to `MATERIAL_VERSION`. | Deterministic merge, acceptable server RAM, clean disconnect/reconnect fallback. |
| **SPK-05** | Phase 3–4 | **Windows 11 / 8 GB RAM Baseline Check:** Boot frontend dev server + FastAPI + worker + DB client simultaneously. | System stays responsive with comfortable RAM headroom and zero swap thrashing. |

---

## 7. Measurable Acceptance Criteria

### 7.1 Task 1.8 Document Completion Criteria (Pass/Fail)

| AC ID | Criterion | Pass/Fail Metric |
| :--- | :--- | :--- |
| **AC-DOC-01** | Required Sections Complete | All 7 required sections (Metadata/Disclaimers, Evaluation Criteria/Constraints, Core Stack Decisions `(a)`–`(h)`, Package Versions/Pinning Strategy, Deferred to Task 1.9, Open Questions/Conflicts/Spikes, Acceptance Criteria) exist and are populated. |
| **AC-DOC-02** | Decision Tag Discipline | 100% of stack picks and unresolved items use only the 5 taxonomy tags (`Approved`, `Proposed`, `Open Question`, `Deferred`, `Assumption`); zero `Proposed` picks are mislabeled `Approved`. |
| **AC-DOC-03** | Zero Fabricated Version Numbers | `0` unverified live "latest" package version numbers claimed; all candidate packages marked `Pending Installation Verification (Phases 3–4)`. |
| **AC-DOC-04** | Task 1.9 Boundary Respected | `0` LLM, embedding, OCR, or HWR model/vendor choices locked; all listed under **Deferred to Task 1.9** (`OQ-01`, `MVP-UNR-02`–`03`). |
| **AC-DOC-05** | No Code / No Install / No Configs | `0` application code files, `package.json`, `requirements.txt`, `pyproject.toml`, Dockerfiles, or SQL DDL created; `0` packages installed. |
| **AC-DOC-06** | Hardware & Security Alignment | Every stack choice accounts for Windows 11 / 8 GB RAM / 512 GB SSD, free-first limits, `EN`/`HI`/math needs, and Task 1.7 (`SEC`) controls. |

### 7.2 Phase 3–4 Installation & Verification Gates (Pass/Fail)

| Gate ID | Target Phase | Pass/Fail Verification Check |
| :--- | :--- | :--- |
| **GATE-STACK-01** | Phase 3 | Frontend (`npm ci`) and backend (`uv`/`pip` lockfile) install reproducibly from committed lockfiles with runtime vs. dev dependencies cleanly separated. |
| **GATE-STACK-02** | Phase 3–4 | Local dev stack (Vite + FastAPI + worker + DB client/dev Postgres) runs concurrently on Windows 11 (8 GB RAM, 512 GB SSD) without OOM crashes or heavy local ML weights. |
| **GATE-STACK-03** | Phase 3 | React UI renders official brand palette (`#F3EDDA`, `#171717`, `#F25623`, `#4D4D4D`), Light/Dark/High-Contrast themes, Devanagari UTF-8 conjuncts, and `KaTeX` equations cleanly with zero `□` glyphs; `rehype-sanitize` blocks injected XSS test payloads. |
| **GATE-STACK-04** | Phase 4 | PostgreSQL + Alembic apply cleanly; composite `(workspace_id, ...)` / `(user_id, ...)` FKs, `CHECK` constraints, and `ON DELETE SET NULL`/`RESTRICT`/`CASCADE` pass unit tests; `pgvector` and FTS queries execute with mandatory `workspace_id` filters. |
| **GATE-STACK-05** | Phase 3–4 | `gitleaks` CI secret scanning, `ruff`, `mypy`, `eslint`, `tsc --noEmit`, `pip-audit`, and `npm audit` execute in CI with `0` leaked secrets and `0` unreviewed Critical/High vulnerabilities. |
| **GATE-STACK-06** | Phase 3–4 | `PyMuPDF` (AGPLv3) vs. BSD alternative license check completed and recorded before Phase 6; `OQ-02` (Auth Option A vs. B) decision recorded before Phase 5; `SPK-01`–`SPK-05` results documented. |
| **GATE-STACK-07** | Phase 4 | Offline IndexedDB namespace isolation (`gyaani_offline_{user_id}`), logout cache wipe, and absence of PWA install manifest/prompt verified in Playwright smoke test. |
