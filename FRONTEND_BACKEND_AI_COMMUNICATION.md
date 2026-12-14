# Frontend, Backend & AI Communication Specification: Gyaani (ज्ञानी)

**Tagline:** *Learn Smarter. Remember Better.*
**Roadmap Context:** Phase 1 — Product Planning & Architecture, **Task 1.5: Define Frontend, Backend & AI Communication**
**Version:** `0.1.1` (Revised Technical Specification — Pending Review)
**Last Updated:** 2026-12-15
**Authoritative Sources:** [PRD.md](file:///d:/Project/gyaani/PRD.md) (`v0.2.0`), [TARGET_USERS_AND_PROBLEMS.md](file:///d:/Project/gyaani/TARGET_USERS_AND_PROBLEMS.md), [MVP_SCOPE.md](file:///d:/Project/gyaani/MVP_SCOPE.md) (`v0.1.4`), and [SYSTEM_ARCHITECTURE.md](file:///d:/Project/gyaani/SYSTEM_ARCHITECTURE.md) (`v0.1.2`).

---

## 1. Document Overview

### 1.1 Purpose
This specification defines the exact communication protocols, API contract conventions, authentication/authorization handshakes, AI orchestration pipelines, asynchronous job lifecycles, real-time WebSocket envelopes, offline synchronization mechanics, and security/observability controls connecting Gyaani's frontend, backend, AI services, background workers, and storage layers.

### 1.2 Scope & Relationship with Existing Architecture
- Translates the structural design in `SYSTEM_ARCHITECTURE.md` (`v0.1.2`) and finalized Day-One requirements in `MVP_SCOPE.md` (`v0.1.4`) into implementation-ready interface contracts.
- Covers all Day-One browser workflows for School (Classes 6–12), College (UG/PG), and Competitive Exam students across **English and Hindi**.
- Preserves the **Modular Monolith + Asynchronous Worker Pool** topology without introducing unnecessary microservices or assuming large AI models run locally on the Windows 11 (8 GB RAM, 512 GB SSD) development machine.

### 1.3 Confirmed Decisions vs. Proposed Decisions

| Classification | Decisions Covered in This Specification |
| :--- | :--- |
| **Confirmed (Locked)** | Browser-first web app; Day-One launch gate; English & Hindi study support with independent I/O; 5 teaching modes (`Explain`, `Deep Learning`, `Socratic`, `Exam`, `Quick Revision`); Owner/Editor/Viewer roles + separate `can_comment` permission; Individual vs. Group AI with strict private memory isolation; verifiable source citations; deterministic Preparation Score; Google & Email/Password auth; two-way Google Calendar sync; offline saved material/flashcard access + safe reconnect sync; granular deletion rules; free-for-students with fair-use limits. |
| **Proposed (Architectural)** | React + Vite frontend; Python + FastAPI Modular Monolith; HTTPS REST/JSON (`/api/v1/`); optional SSE streaming for Ask AI (`stream: true`); authenticated WebSockets with REST polling fallback; provider-agnostic AI adapter layer; IndexedDB + `client_event_id` batch sync; non-installable Service Worker only if required for browser reload persistence. |
| **Deferred to Task 1.8** | Final database software and vector index technology; exact queue/Pub/Sub broker; auth provider choice (Supabase Auth candidate vs. backend OAuth/JWT); CRDT/OT library; OCR/HWR/LLM/PDF-export vendors; exact package versions. |

### 1.4 Out-of-Scope Items
- Application code implementation and vendor/package version locking.
- Audio file uploads, voice interaction, and text-to-speech (TTS).
- Downloadable native iOS/Android mobile apps and installable PWA packaging.
- Distributed microservice meshes and client-side direct calls to AI/OCR providers.

---

## 2. System Communication Overview

### 2.1 Component Responsibilities & Communication Boundaries

| Component | Primary Responsibilities | Allowed Communication Boundaries |
| :--- | :--- | :--- |
| **React Frontend** *(Proposed)* | Renders UI, manages local UI/theme/offline state, executes OAuth PKCE, enforces client-side UX guards, queues offline progress events. | Talks **only** to Backend REST API (`/api/v1/*`), Backend WebSocket Gateway (`/ws/v1`), Auth OAuth redirect endpoint, and signed Object Storage URLs. **Never calls AI/OCR/DB directly.** |
| **FastAPI Backend** *(Proposed)* | Terminates API requests, enforces authentication & RBAC, executes deterministic business logic, validates inputs, enqueues async jobs, coordinates AI Orchestration. | Reads/writes Primary DB, Vector/FTS Search, Object Storage (signed URLs), Job Queue, Pub/Sub, Auth provider, Calendar/Email adapters, and AI Orchestration. |
| **Authentication Provider** *(Candidate)* | Issues/verifies Google OAuth & Email/Password identities and password-reset flows. | Communicates with Frontend (PKCE redirect) and Backend Auth Middleware (token verification/exchange). |
| **AI Orchestration Service** *(Internal Module)* | Selects provider adapters, assembles prompts/contexts, enforces Group AI privacy isolation, validates schemas & citations, tracks token usage. | Invoked only by Backend API (interactive Ask AI / Doubt Solver / short-answer grading) and Background Workers (kit/quiz/flashcard/visual generation). |
| **External AI / OCR / Embedding Providers** | Executes LLM generation, text embeddings, scanned PDF/image OCR, Hindi/English handwriting recognition, and multimodal vision analysis. | Accessed exclusively through the backend **AI Provider Adapter** with strict timeouts, quotas, and privacy-evaluated contracts. |
| **Background Workers** | Runs multi-document parsing, OCR/HWR, chunking, embeddings, AI kit generation, quiz/visual/PDF generation, email delivery, and calendar sync. | Consumes Job Queue messages; writes results to DB, Vector/FTS, and Object Storage; publishes progress events to Pub/Sub. |
| **Job Queue & Pub/Sub** | Buffers async tasks (`queued` -> `processing` -> terminal states) and fans out real-time collaboration, notification, and job events. | Internal-only infrastructure; connects FastAPI Backend, WebSocket Gateway, and Background Workers. |
| **Primary Database** *(Pending Task 1.8)* | Stores users, preferences/memory, workspaces, syllabus, chunks, materials/versions, assessments, analytics, planner, sync & calendar mappings. | Accessed exclusively by Backend Domain Services and Background Workers. |
| **Vector / Full-Text Search** | Stores chunk embeddings and full-text indexes for grounded hybrid retrieval and permission-filtered global search. | Accessed exclusively by Backend Search/AI Orchestration and Ingestion Workers with mandatory `workspace_id` + permission filters. |
| **Object Storage** | Stores private uploaded originals (when retained), handwritten/doubt images, and generated PDF revision packs. | Accessed by Backend/Workers; Frontend accesses files **only** via short-lived, single-purpose signed URLs issued after authorization checks. |
| **Real-Time Gateway** | Authenticates WebSocket connections, verifies workspace roles, relays CRDT/OT deltas, presence, chat, comments, mentions, and job progress. | Bridges Frontend WebSockets with Pub/Sub and Backend Persistence; falls back to REST polling endpoints when unavailable. |

### 2.2 Component Communication Diagram

```mermaid
flowchart TD
    FE["React Web Client + IndexedDB"]
    AuthP["Auth Provider (Google OAuth PKCE / Email)"]
    API["FastAPI Backend (REST /api/v1)"]
    WS["WebSocket Real-Time Gateway (/ws/v1)"]
    AIOrch["AI Orchestration Service (Internal Module)"]
    ExtAI["External LLM / Embedding / OCR / HWR / Vision APIs"]
    ExtCalMail["Google Calendar API & Email Adapter"]
    Q["Job Queue & Pub/Sub Broker"]
    Workers["Async Worker Pool (Ingest / AI Gen / PDF / Sync)"]
    DB["Primary Relational Database"]
    Search["Vector & Full-Text Search Index"]
    Obj["Private Object Storage (Signed URLs)"]

    FE -->|"HTTPS REST/JSON"| API
    FE -->|"WSS Real-Time Events"| WS
    FE -->|"OAuth PKCE Redirect"| AuthP
    FE -.->|"Short-Lived Signed URL"| Obj

    API -->|"Verify Session / Token"| AuthP
    API -->|"Sync AI Calls (Ask AI / Doubt Solver / Grading)"| AIOrch
    API -->|"Enqueue Jobs"| Q
    API -->|"Read / Write"| DB
    API -->|"Permission-Scoped Search"| Search
    API -->|"Generate Signed URLs"| Obj
    API -->|"Sync Calendar / Token Exchange"| ExtCalMail

    WS <-->|"Subscribe / Publish Events"| Q
    WS -->|"Auth & Checkpoint Persist"| DB

    Q -->|"Dispatch Tasks"| Workers
    Workers -->|"Batch AI / OCR / HWR"| AIOrch
    Workers -->|"Publish Progress / Alerts"| Q
    Workers -->|"Persist Results"| DB
    Workers -->|"Index Chunks"| Search
    Workers -->|"Store PDFs / Purge Originals"| Obj
    Workers -->|"Two-Way Sync & Reminders"| ExtCalMail

    AIOrch -->|"Provider Adapter Calls"| ExtAI
```

---

## 3. Frontend ↔ Backend Communication

### 3.1 Transport, Protocol & Versioning
- **HTTPS / TLS:** All client-backend communication (REST and WebSockets over `wss://`) must enforce TLS 1.2+ in staging and production; plain HTTP is rejected or redirected to HTTPS.
- **REST/JSON Conventions:** All synchronous and job-triggering APIs exchange UTF-8 `application/json` payloads (except `multipart/form-data` for file uploads and `application/pdf` streams when proxied), using `snake_case` field names consistently across requests and responses.
- **API Versioning:** All REST endpoints are prefixed with `/api/v1/`. Breaking changes require `/api/v2/` alongside deprecation headers (`Deprecation`, `Sunset`) on older routes.

### 3.2 Request Lifecycle, Pagination, Filtering & Sorting
1. **Lifecycle:** Browser sends request with `X-Request-ID` (or backend generates a UUIDv4 correlation ID), `Authorization` / HTTP-only session cookie -> TLS termination -> Rate limiter -> Auth middleware -> Schema validator -> RBAC/Ownership service -> Handler -> Standard JSON envelope + `X-Request-ID` response header.
2. **Pagination:** List endpoints support `page` + `page_size` (default `20`, max `100`) for UI tables, and cursor pagination (`cursor`, `limit`) for high-volume streams (chat messages, notifications, activity logs, Question Bank browsing).
3. **Filtering & Sorting:** Query parameters use explicit names (`?workspace_id=...&subject=...&content_type=...&date_from=...&sort=-updated_at`), with `-` prefix indicating descending order. All filter values are strictly allowlisted per endpoint.

### 3.3 Request Cancellation, Uploads, Downloads & Idempotency
- **Request Cancellation:** Search-as-you-type, tab switches, and long Ask AI requests attach a browser `AbortController` signal; backend handlers check client disconnect where supported to halt redundant downstream work.
- **File Upload Flow:** Frontend submits `multipart/form-data` (for multi-document batches within fair-use limits) or requests a backend-authorized upload slot. Backend validates file extension, magic-byte MIME type, size/page quota, and `retain_original` flag before persisting to private Object Storage and returning `202 Accepted` with `job_id`.
- **File Download & PDF Export Flow:**
  - *Retained Original Source Files:* Frontend calls `GET /api/v1/sources/{source_id}/download`. After verifying workspace membership, backend returns a **short-lived signed Object Storage URL** (`60–300` seconds expiry).
  - *PDF Revision Pack Exports (Study Kits & Materials):* PDF generation uses one unified asynchronous workflow: (1) `POST /api/v1/pdf-exports` (`target_type: "study_kit" | "material"`) -> returns `202 Accepted` with `job_id` and `status_url: "/api/v1/jobs/{job_id}"`; (2) `GET /api/v1/jobs/{job_id}` (or WebSocket push) reports `status: "completed"` and `result_resource_url: "/api/v1/pdf-exports/{export_id}/download"`; (3) `GET /api/v1/pdf-exports/{export_id}/download` verifies authorization and returns a short-lived signed URL for the generated PDF.
- **Resource Model Distinction (`Study Kits` vs. `Materials`):** A **Study Kit** (`/api/v1/study-kits/{study_kit_id}`) is a compiled workspace revision bundle grouping generated items from an ingestion/generation run, whereas an individual **Generated Material** (`/api/v1/materials/{material_id}`) is a single editable artifact (e.g., summary, notes, definitions, formulas, or visual) with its own version history (`/api/v1/materials/{material_id}/versions`).
- **Idempotency:** Mutating operations vulnerable to double-clicks, retries, or network drops—creating workspaces/materials, submitting quiz/exam attempts, triggering async generation, offline `/sync/batch`, and calendar sync actions—accept an `Idempotency-Key` header (UUIDv4). Duplicate keys within the idempotency window return the original stored response instead of creating duplicate records.

### 3.4 Optimistic Updates & Client-Side Caching
- **Optimistic Updates (Allowed with Rollback):** Low-risk UI toggles such as bookmarking a question, marking a notification read, muting a workspace, or flipping/rating a flashcard locally may update UI immediately and roll back with a toast if the server rejects the request.
- **Server-Authoritative Updates (No Optimistic Trust):** Authentication, role/permission changes, Preparation Score calculations, short-answer AI grades, version restores, and account/file deletions must await server confirmation.
- **Client Caching & Invalidation:** TanStack-style query cache keys include `(user_id, workspace_id, resource, filters)`. Mutations and WebSocket invalidation events (`material.updated`, `comment.created`, `job.completed`) invalidate affected query keys; logout wipes both in-memory query cache and account-scoped IndexedDB offline cache.

### 3.5 REST vs. Real-Time Communication Matrix

| Operation Category | Primary Channel | Fallback / Secondary | Rationale |
| :--- | :--- | :--- | :--- |
| Auth, Workspace/Folder CRUD, Search, Settings, Analytics | **HTTPS REST** | — | Request/response semantics, cacheable, stateless authorization. |
| File Uploads, PDF Exports, Exam Submission, Calendar Sync | **HTTPS REST** (`202` for async) | WebSocket progress push | Binary transfer, strict `Idempotency-Key` guarantees. |
| Ask AI & AI Doubt Solver | **HTTPS REST** (`stream: false` JSON or optional SSE `stream: true` for Ask AI) | `202` Job + Poll for heavy multimodal Doubt Solver | Synchronous JSON baseline (`200 OK`); optional SSE token streaming (`text/event-stream`) from the Modular Monolith for Ask AI; `202` job for heavy vision/OCR Doubt Solver tasks. |
| Live Co-Editing, Presence, Workspace Chat, Threaded Comments | **Authenticated WebSocket** | **REST Delta Polling** (`GET .../events?since=...`) | Low-latency multi-user collaboration; polling ensures resilience behind restrictive firewalls. |
| Notifications, Mentions & Async Job Progress | **Authenticated WebSocket** | **REST Polling** (`GET /api/v1/jobs/{job_id}`) | Instant UX updates without blocking HTTP requests. |

---

## 4. API Contract Standards

### 4.1 HTTP Methods & URL Conventions
- `GET`: Idempotent reads (`200 OK`).
- `POST`: Resource creation, action triggers, batch sync, or async job submission (`201 Created`, `200 OK` for queries/actions, `202 Accepted` for async jobs).
- `PATCH`: Partial updates to mutable fields (`200 OK`).
- `PUT`: Full replacement of deterministic preference/layout documents (`200 OK`).
- `DELETE`: Resource removal (`200 OK` with deletion summary or `204 No Content`).
- **URL Naming:** Lowercase kebab-case plural nouns (`/api/v1/study-kits`, `/api/v1/question-bank`, `/api/v1/learning-goals`), scoping workspace children under `/api/v1/workspaces/{workspace_id}/...`.

### 4.2 Canonical API Response Envelopes

All REST responses follow one canonical JSON envelope structure with `snake_case` field names:

- **Ordinary Success (`200 OK` / `201 Created`):** `{ "data": <object|array>, "meta": { "request_id": "...", "timestamp": "..." } }`
- **Paginated Collection (`200 OK`):** `{ "data": [ ... ], "pagination": { ... }, "meta": { "request_id": "...", "timestamp": "..." } }`
- **Async Job Acceptance (`202 Accepted`):** `{ "data": { "job_id": "...", "job_type": "...", "status": "queued", "progress_percent": 0, "status_url": "..." }, "meta": { "request_id": "...", "timestamp": "..." } }`
- **Error Response (`4xx` / `5xx`):** `{ "error": { "code": "...", "message": "...", "details": [...], "request_id": "...", "retryable": <bool> } }`

**Success Response (`200 OK`):**
```json
{
  "data": {
    "material_id": "mat_01JFB9X2K8M",
    "workspace_id": "ws_01JFB8A1Z9Q",
    "title": "Electrostatics Revision Summary",
    "output_language": "hi",
    "version": 3,
    "updated_at": "2026-12-15T00:45:00Z"
  },
  "meta": {
    "request_id": "req_7f8c9a12-4b2e-4f10-9a3d-112233445566",
    "timestamp": "2026-12-15T00:45:01Z"
  }
}
```

**Paginated Response (`200 OK`):**
```json
{
  "data": [
    {
      "question_id": "qb_01JFB9ZZ11A",
      "provenance": "verified_pyq",
      "exam_code": "GATE_CS",
      "year": 2023,
      "question_format": "msq",
      "difficulty": "hard",
      "topic_id": "top_01JFB7C1"
    }
  ],
  "pagination": {
    "page": 1,
    "page_size": 20,
    "total_items": 142,
    "total_pages": 8,
    "next_cursor": "cur_eyJpZCI6InFiXzAxSkZCOVp6MTFBIn0="
  },
  "meta": {
    "request_id": "req_8a91b2c3-1111-4222-8333-445566778899",
    "timestamp": "2026-12-15T00:46:10Z"
  }
}
```

**Background Job Acceptance Response (`202 Accepted`):**
```json
{
  "data": {
    "job_id": "job_01JFB9Y9T4W",
    "job_type": "document_ingestion_and_generation",
    "status": "queued",
    "progress_percent": 0,
    "status_url": "/api/v1/jobs/job_01JFB9Y9T4W"
  },
  "meta": {
    "request_id": "req_9b02c3d4-2222-4333-8444-556677889900",
    "timestamp": "2026-12-15T00:47:00Z"
  }
}
```

### 4.3 Standard Error Object & Examples

Every error response uses a single predictable structure (`error.code`, `error.message`, optional `error.details`, `error.request_id`, `error.retryable`). **Never include stack traces, SQL/internal messages, API keys, upstream provider payloads, or private document excerpts.**

**Validation Error (`422 Unprocessable Entity`):**
```json
{
  "error": {
    "code": "VALIDATION_ERROR",
    "message": "One or more input fields failed validation.",
    "details": [
      {
        "field": "youtube_url",
        "code": "MAX_ONE_YOUTUBE_PER_CHAT",
        "message": "Only one YouTube video link can be attached per chat."
      },
      {
        "field": "output_language",
        "code": "UNSUPPORTED_VALUE",
        "message": "Output language must be 'en' or 'hi'."
      }
    ],
    "request_id": "req_1c2d3e4f-3333-4444-8555-667788990011",
    "retryable": false
  }
}
```

**Authentication Error (`401 Unauthorized`):**
```json
{
  "error": {
    "code": "AUTH_TOKEN_EXPIRED",
    "message": "Your session has expired. Please sign in again to continue.",
    "request_id": "req_2d3e4f5a-4444-4555-8666-778899001122",
    "retryable": false
  }
}
```

**Rate-Limit / Fair-Use Error (`429 Too Many Requests`):**
```json
{
  "error": {
    "code": "FAIR_USE_RATE_LIMIT_EXCEEDED",
    "message": "Daily AI generation quota reached. Please try again later.",
    "details": [
      {
        "field": "quota_scope",
        "code": "DAILY_AI_GENERATION",
        "message": "Retry available after cooldown window."
      }
    ],
    "retry_after_seconds": 3600,
    "request_id": "req_3e4f5a6b-5555-4666-8777-889900112233",
    "retryable": true
  }
}
```

---

## 5. Authentication & Authorization Communication

### 5.1 Authentication Flows & OAuth Security (Vendor-Neutral Pending Task 1.8)
- **Google OAuth 2.0 / OIDC with PKCE, `state` & `nonce`:**
  1. Frontend requests/initiates `GET /api/v1/auth/oauth/google/start` (or generates PKCE parameters and binds CSRF state through backend session initiation). Backend/client generates a cryptographic PKCE `code_verifier` + `code_challenge` (`S256`), a high-entropy anti-CSRF `state` token (stored in a short-lived `HttpOnly`, `SameSite=Lax`, `Secure` cookie), and an OIDC `nonce` bound to the auth transaction.
  2. Redirects exclusively to Google's authorization endpoint using a **strictly allowlisted `redirect_uri`** (no open redirect parameters).
  3. On callback, frontend sends `(code, state, code_verifier)` to `POST /api/v1/auth/oauth/google/callback`. Backend validates `state` against the bound cookie (rejecting mismatches with `403 AUTH_OAUTH_STATE_MISMATCH`), exchanges `code` + `code_verifier` with Google, verifies the OIDC ID token signature, issuer, audience, expiration, and **`nonce` claim**, upserts `USER`, and issues session credentials. If the user denies consent or an upstream OAuth error occurs, callback handles the error cleanly without issuing tokens.
- **Email/Password Authentication:** Frontend submits credentials over HTTPS to `POST /api/v1/auth/register` or `POST /api/v1/auth/login`. Backend validates password strength, hashes via Argon2/bcrypt (or candidate auth provider), supports email verification and single-use time-limited password-reset tokens.

### 5.2 Session Lifecycle, Cookie Security, CSRF, Refresh Rotation & Revocation
- **Token-Handling Responsibilities:**
  - *Frontend:* Holds short-lived signed access token in **JavaScript memory only** (never in `localStorage` or `sessionStorage`) and attaches it via `Authorization: Bearer <token>` on API requests.
  - *Backend:* Issues, verifies, rotates, and revokes the long-lived refresh credential inside an `HttpOnly`, `Secure`, `SameSite=Lax` (or `Strict`) cookie scoped to `Path=/api/v1/auth` with bounded `Max-Age`.
- **CSRF Protection for Cookie-Authenticated Requests:** State-changing endpoints that rely on cookies (`/api/v1/auth/refresh`, `/api/v1/auth/logout`, OAuth callback state cookie) require strict `Origin`/`Referer` header verification plus a double-submit CSRF token (`X-CSRF-Token` header matching a readable CSRF cookie) or equivalent custom-header enforcement.
- **Refresh-Token Rotation & Reuse Detection:** Every `POST /api/v1/auth/refresh` issues a **new refresh token** within the session's `token_family_id` and invalidates the previous token. **If a previously rotated or revoked refresh token is presented again (reuse detection), the backend immediately revokes the entire `token_family_id`, terminates active sessions/WebSockets for that family, and returns `401 AUTH_SESSION_REVOKED`.**
- **Expiration Handling:** On `401 AUTH_TOKEN_EXPIRED`, frontend performs a single-flight `POST /api/v1/auth/refresh`; if refresh fails or is revoked, frontend clears in-memory auth state and redirects to login while preserving unsent local draft text safely.
- **Logout & Session Revocation:** `POST /api/v1/auth/logout` (current session) or `POST /api/v1/auth/logout-all` (all sessions, also triggered on password reset and account deletion) revokes refresh token families server-side, closes active WebSocket connections, clears auth cookies, and wipes account-scoped IndexedDB offline caches.

### 5.3 Backend Auth Middleware & Workspace Authorization
Every protected endpoint runs backend middleware (`AuthMiddleware` -> `WorkspaceAuthzGuard`). **Frontend route guards are UX conveniences only and never trusted for security.**

**Workspace Membership vs. Individual AI vs. Group AI:**
- **Workspace Membership** grants access to a workspace's shared sources and generated artifacts according to the member's role (`Owner`, `Editor`, or `Viewer`).
- **Individual AI Mode (`ai_context: "individual"`)** is available to **any workspace member (`Owner`, `Editor`, or `Viewer`)** over sources they are authorized to read (and in their Personal Workspace, where they are `Owner`). Individual AI conversations remain **private to that requesting student** and may use their personal `USER_PREFERENCE` memory (if enabled).
- **Group AI Mode (`ai_context: "group"`)** creates or continues a **shared workspace AI conversation** visible to workspace members. **`Owner` and `Editor` can start and prompt Group AI sessions; `Viewer` can view Group AI sessions and responses** without initiating or mutating shared Group AI state. Private user preference memory and personal analytics are strictly excluded from Group AI (`MEM-004`).

| Role / Permission | Allowed Actions | Denied Actions |
| :--- | :--- | :--- |
| **Owner** | Full workspace control: invite/remove members, assign `Editor`/`Viewer` roles, toggle `can_comment`, upload/edit/delete folders & materials, generate shared study kits/flashcards/visuals/**quizzes**, **start & participate in Group AI**, use Individual AI, delete workspace. | Cannot view another member's private preference memory, Individual AI chats, or personal analytics (`MEM-004`). |
| **Editor** | Upload documents, edit shared AI-generated materials, restore versions, organize folders/materials, generate shared study kits/flashcards/visuals/**quizzes**, **start & participate in Group AI**, use Individual AI, rename/move authorized items. | Cannot remove Owner, manage workspace member roles/permissions, or delete the entire workspace. |
| **Viewer** | Read/study shared materials, download permitted PDF exports/sources, search permitted workspace content, **view Group AI** conversations, use private **Individual AI**, and **take quizzes/flashcards** (logging personal attempts privately). | **Cannot** upload, edit, move, or delete workspace materials; **cannot** generate shared quizzes, study kits, flashcards, or visuals; **cannot** start Group AI; cannot manage members. |
| **`can_comment` (Separate Flag)** | Post threaded comments, replies, `@mentions`, and receive comment notifications (grantable to `Viewer` or `Editor`; `Owner` always permitted). | Is **not** a workspace role and **never** grants edit, upload, quiz-generation, or Group AI initiation permissions. |

---

## 6. Backend ↔ AI Communication

### 6.1 AI Provider Adapter & Model Abstraction
All AI calls pass through the backend **AI Orchestration Service**—never directly from the browser. An abstract `AIProviderAdapter` exposes standardized methods:
- `generate_structured(prompt_bundle, json_schema, timeout_ms)` (LLM text/JSON)
- `embed_texts(chunks, model_profile)` (Embeddings)
- `extract_ocr(image_or_pdf_pages, languages=["en", "hi"])` (Scanned PDF/Image OCR)
- `extract_handwriting(image_bytes, scripts=["Devanagari", "Latin"])` (Handwriting Recognition)
- `analyze_multimodal(prompt_bundle, media_inputs, json_schema)` (Doubt Solver diagrams/equations)

Each registered provider adapter declares: supported modalities, max context tokens, Devanagari/math suitability, cost tier, **contractual no-training guarantee**, and **provider data-retention policy** (evaluated separately before selection).

### 6.2 Provider Selection, Fallback, Quotas & Cost Control
1. **Pre-Call Fair-Use Guard:** Before calling any external AI/OCR/HWR provider, backend checks user daily/monthly quotas and workspace rate limits (`429` if exceeded).
2. **Prompt Construction & Context Assembly:**
   - System policy + Teaching Mode rules + Output Language directive (`en`/`hi`) + retrieved `EXTRACTED_CHUNK` payloads wrapped in strict untrusted-data XML/JSON delimiters (`<source_chunk id="...">...</source_chunk>`).
   - **Privacy Filter:** If `ai_mode == "individual"`, optional `USER_PREFERENCE` memory is included (if enabled). If `ai_mode == "group"`, **all private user preference memory and personal analytics are strictly omitted**.
3. **Hybrid RAG Retrieval:** Queries Vector + Full-Text Search filtered strictly by `workspace_id` and permitted `source_asset_id`s (`Top-K` chunks bounded to context budget).
4. **Timeout, Retry & Fallback:** Interactive calls use strict timeouts (e.g., `15–30s`); transient `429`/`5xx` retry with bounded backoff; if primary provider trips the circuit breaker, orchestrator fails over to a configured secondary provider adapter (matching privacy requirements) or returns `503 AI_PROVIDER_UNAVAILABLE` (`retryable: true`).
5. **Cost Tracking:** Every call logs `(user_id, workspace_id, feature, provider_id, input_tokens, output_tokens, latency_ms)` without logging private document text.

### 6.3 Output Validation, Citations & Failure Handling

| Failure / Edge Scenario | Required System Behavior |
| :--- | :--- |
| **Insufficient Source Material** | If retrieval similarity/coverage is below threshold or extracted text is empty, return `generation_status: "insufficient_context"` with an explicit disclosure; do **not** fill gaps with outside hallucinations. |
| **Invalid Model Output** | Validate response against strict JSON schema; on malformed output, perform at most 1–2 schema-repair retries, then fail cleanly with `502 AI_OUTPUT_INVALID` (`retryable: true`). |
| **Hallucinated / Nonexistent Citations** | Post-processor checks every returned `chunk_id` against the exact set of `chunk_id`s supplied in that prompt. **Any fabricated or unverified `chunk_id` is stripped/rejected; if critical claims lack valid citations, reject or mark uncertain.** |
| **Low OCR / Handwriting Confidence** | When OCR/HWR confidence falls below threshold, mark `generation_status: "uncertain"`, attach low-confidence span warnings, and prompt the student to review/edit extracted text (`MVP-010`) before relying on answers. |
| **Provider Unavailability** | Circuit breaker opens after consecutive failures -> route to fallback provider (if privacy-compatible) -> otherwise return `503` (`retryable: true`) while preserving user input. |
| **Partial Generation Failure** | In multi-artifact kit generation (summary + flashcards + quiz), completed valid artifacts persist with `partial` status and failed sub-tasks record retryable job errors without wiping valid output. |

---

## 7. AI Request and Response Contracts

All AI contracts support `teaching_mode` (`explain`, `deep_learning`, `socratic`, `exam`, `quick_revision`), `output_language` (`en`, `hi`), `ai_context` (`individual` or `group`), `citations`, `generation_status`, and `metadata`.

### 7.1 Ask AI (Grounded Q&A — Individual vs. Group Context & Streaming)

Ask AI supports **two response modes** on the FastAPI Modular Monolith (while heavy multi-step generation uses `202` async jobs per Section 8):
- **Standard Synchronous JSON (`"stream": false`, default):** Returns a single canonical `200 OK` JSON envelope after full schema and citation validation.
- **Optional Server-Sent Events Streaming (`"stream": true` + `Accept: text/event-stream`, proposed for initial progressive UX without extra streaming infrastructure):** Streams partial text directly from FastAPI (`Content-Type: text/event-stream`, `Cache-Control: no-cache`, `X-Request-ID`).
  - *Partial Content Delivery:* Emits `event: delta` (`{ "sequence": 1, "delta_markdown": "..." }`) without unverified source links mid-stream.
  - *Citation Validation Before Final References:* Backend validates every candidate `chunk_id` against the permitted retrieved chunk set **before** emitting final references; unverified citations are stripped.
  - *Completion Event:* Emits `event: completed` containing the full canonical `{ "data": { ... }, "meta": { ... } }` payload with verified `citations`.
  - *Error Event:* Emits `event: error` carrying the canonical `{ "error": { "code", "message", "request_id", "retryable" } }` object and closes the stream cleanly.
  - *Cancellation & Recovery:* Browser `AbortController.abort()` closes the HTTP connection; FastAPI detects `request.is_disconnected()`, aborts the upstream provider call, skips persisting incomplete assistant turns, and logs partial tokens. Because `POST` requests do not use `EventSource` auto-reconnect, on unexpected stream drop the frontend checks `GET /api/v1/workspaces/{workspace_id}/ai/conversations/{conversation_id}/messages` before offering manual retry.

**Request (`POST /api/v1/workspaces/{workspace_id}/ai/ask`):**
```json
{
  "conversation_id": "conv_01JFBA1001",
  "ai_context": "group",
  "teaching_mode": "socratic",
  "output_language": "hi",
  "stream": false,
  "question": "Explain Gauss's Law symmetry conditions from our notes.",
  "source_scope": {
    "source_asset_ids": ["src_01JFB911", "src_yt_01JFB912"]
  }
}
```
*(Authorization & Privacy Rule: `Owner` and `Editor` may initiate or prompt `ai_context: "group"`; `Viewer` may view Group AI via conversation history or initiate private `ai_context: "individual"` over permitted sources. When `ai_context` is `"group"`, backend injects zero personal preference memory or personal analytics.)*

**Synchronous Response (`200 OK`):**
```json
{
  "data": {
    "message_id": "msg_01JFBA1009",
    "ai_context": "group",
    "teaching_mode": "socratic",
    "output_language": "hi",
    "generation_status": "completed",
    "content": {
      "answer_markdown": "गॉस के नियम (Gauss's Law) के लिए Gaussian surface चुनते समय **symmetry** सबसे महत्वपूर्ण है। आपके नोट्स के अनुसार, यदि हम एक spherical charge distribution लें, तो क्या आप बता सकते हैं कि विद्युत क्षेत्र (electric field $E$) सतह के हर बिंदु पर समान क्यों रहता है?",
      "follow_up_prompt": "Think about the angle between $\\vec{E}$ and $d\\vec{A}$ on a sphere."
    },
    "citations": [
      {
        "source_asset_id": "src_01JFB911",
        "chunk_id": "chk_01JFB911_p04_02",
        "location_label": "Physics_Notes.pdf — Page 4",
        "excerpt": "Spherical symmetry ensures E is constant in magnitude and parallel to dA."
      }
    ],
    "metadata": {
      "model_tier": "standard_reasoning",
      "tokens_used": 640,
      "latency_ms": 1420,
      "private_memory_applied": false
    }
  },
  "meta": {
    "request_id": "req_ai_001",
    "timestamp": "2026-12-15T00:55:00Z"
  }
}
```

**Optional SSE Stream Events (`stream: true`):**
```text
event: delta
data: {"sequence":1,"delta_markdown":"गॉस के नियम (Gauss's Law) के लिए "}

event: completed
data: {"data":{"message_id":"msg_01JFBA1009","ai_context":"group","teaching_mode":"socratic","output_language":"hi","generation_status":"completed","content":{"answer_markdown":"गॉस के नियम (Gauss's Law) के लिए Gaussian surface चुनते समय **symmetry** सबसे महत्वपूर्ण है..."},"citations":[{"source_asset_id":"src_01JFB911","chunk_id":"chk_01JFB911_p04_02","location_label":"Physics_Notes.pdf — Page 4"}],"metadata":{"model_tier":"standard_reasoning","tokens_used":640,"private_memory_applied":false}},"meta":{"request_id":"req_ai_002","timestamp":"2026-12-15T00:55:05Z"}}
```

### 7.2 Study Material Generation

**Request (`POST /api/v1/workspaces/{workspace_id}/study-kits/generate`):**
```json
{
  "source_asset_ids": ["src_01JFB911"],
  "output_language": "en",
  "teaching_mode": "explain",
  "artifacts": ["topic_summary", "notes", "definitions", "formulas"]
}
```
*(Initiation returns the canonical `202 Accepted` envelope from Section 4.2. Once `completed`, `GET /api/v1/study-kits/{study_kit_id}` returns the `200 OK` envelope below.)*

**Completed Result (`200 OK` via `GET /api/v1/study-kits/{study_kit_id}`):**
```json
{
  "data": {
    "study_kit_id": "kit_01JFBA2001",
    "teaching_mode": "explain",
    "output_language": "en",
    "generation_status": "completed",
    "content": {
      "topics": [
        {
          "topic_id": "top_01JFB7C1",
          "title": "Gauss's Law",
          "summary": "Relates total electric flux through a closed surface to enclosed charge.",
          "notes_markdown": "### Key Principle\nFlux depends only on $q_{\\text{enc}}$, not on surface shape.",
          "definitions": [
            { "term": "Electric Flux ($\\Phi_E$)", "definition": "Surface integral $\\oint \\vec{E} \\cdot d\\vec{A}$ over a closed Gaussian surface." }
          ],
          "formulas": [
            { "name": "Gauss's Law", "latex": "\\oint \\vec{E} \\cdot d\\vec{A} = \\frac{q_{\\text{enc}}}{\\varepsilon_0}" }
          ]
        }
      ]
    },
    "citations": [
      {
        "source_asset_id": "src_01JFB911",
        "chunk_id": "chk_01JFB911_p03_01",
        "location_label": "Physics_Notes.pdf — Page 3"
      }
    ],
    "metadata": {
      "editable": true,
      "version": 1,
      "tokens_used": 1890
    }
  },
  "meta": {
    "request_id": "req_kit_001",
    "timestamp": "2026-12-15T00:56:00Z"
  }
}
```

### 7.3 AI Doubt Solver (Multimodal, Workspace-Scoped)

**Request (`POST /api/v1/workspaces/{workspace_id}/doubt-solver/solve`):**
```json
{
  "ai_context": "individual",
  "input_type": "handwritten_image",
  "image_asset_id": "img_01JFBA3001",
  "source_asset_ids": ["src_01JFB911"],
  "typed_context": "Check my integration limits in step 2.",
  "teaching_mode": "deep_learning",
  "output_language": "en"
}
```
*(Backend Authorization & Privacy Rule: Verifies `WORKSPACE_MEMBER` role for `{workspace_id}` and read access to `image_asset_id` and every referenced `source_asset_id`. Private `USER_PREFERENCE` memory is applied only when `ai_context: "individual"` and memory is enabled; never in `ai_context: "group"`, which is restricted to `Owner`/`Editor` initiation.)*

**Response (`200 OK`):**
```json
{
  "data": {
    "doubt_id": "dbt_01JFBA3099",
    "workspace_id": "ws_01JFB8A1Z9Q",
    "ai_context": "individual",
    "teaching_mode": "deep_learning",
    "output_language": "en",
    "generation_status": "completed",
    "content": {
      "recognized_input": "\\int_0^R \\rho(r) 4\\pi r^2 \\, dr",
      "ocr_confidence": 0.91,
      "step_by_step_solution": [
        "Step 1: Express volume element as $dV = 4\\pi r^2 dr$ for spherical symmetry.",
        "Step 2: Integrate from $r = 0$ to $r = R$ (inside the sphere), not $\\infty$."
      ],
      "underlying_concepts": ["Spherical Shell Volume Element", "Enclosed Charge Integration"],
      "calculations": "Q_enc = 4 * pi * rho_0 * R^3 / 3",
      "simpler_explanation": "Because all charge sits inside radius R, only integrate up to R.",
      "similar_practice_prompt": "Find enclosed charge if $\\rho(r) = k \\cdot r$ from $0$ to $R$."
    },
    "citations": [
      {
        "source_asset_id": "src_01JFB911",
        "chunk_id": "chk_01JFB911_p05_01",
        "location_label": "Physics_Notes.pdf — Page 5"
      }
    ],
    "metadata": {
      "uncertainty_notice": null,
      "private_memory_applied": true,
      "tokens_used": 980
    }
  },
  "meta": {
    "request_id": "req_dbt_001",
    "timestamp": "2026-12-15T00:57:00Z"
  }
}
```

### 7.4 Quiz Generation

**Request (`POST /api/v1/workspaces/{workspace_id}/quizzes/generate`):**
```json
{
  "source_asset_ids": ["src_01JFB911"],
  "exam_pattern_id": "pat_gate_cs_2025",
  "output_language": "en",
  "teaching_mode": "exam",
  "question_formats": ["mcq", "nat", "short_answer"],
  "difficulty": "medium",
  "question_count": 5
}
```
*(Authorization Rule: Generating shared workspace quizzes requires `Owner` or `Editor` role; `Viewer` members may take existing workspace quizzes or generate quizzes inside their own Personal Workspace.)*

**Completed Result (`200 OK` via `GET /api/v1/quizzes/{quiz_id}`):**
```json
{
  "data": {
    "quiz_id": "qz_01JFBA4001",
    "teaching_mode": "exam",
    "output_language": "en",
    "generation_status": "completed",
    "content": {
      "questions": [
        {
          "question_id": "q_01JFBA4002",
          "provenance": "ai_generated",
          "question_format": "mcq",
          "difficulty": "medium",
          "stem": "If net electric flux through a closed surface is zero, what follows?",
          "options": ["E=0 everywhere", "Net enclosed charge is zero", "No charges exist outside", "Flux is constant"],
          "correct_answer": "Net enclosed charge is zero",
          "explanation": "By Gauss's Law, zero net flux implies $\\sum q_{\\text{enc}} = 0$.",
          "marking_rule": { "positive": 1.0, "negative": 0.33 }
        }
      ]
    },
    "citations": [
      {
        "source_asset_id": "src_01JFB911",
        "chunk_id": "chk_01JFB911_p03_01",
        "location_label": "Physics_Notes.pdf — Page 3"
      }
    ],
    "metadata": {
      "verified_pyq_warning": false,
      "pattern_confirmed": true
    }
  },
  "meta": {
    "request_id": "req_qz_001",
    "timestamp": "2026-12-15T00:58:00Z"
  }
}
```

### 7.5 Flashcard Generation

**Request (`POST /api/v1/workspaces/{workspace_id}/flashcards/generate`):**
```json
{
  "source_asset_ids": ["src_01JFB911"],
  "output_language": "hi",
  "teaching_mode": "quick_revision",
  "card_count": 10
}
```

**Completed Result (`200 OK` via `GET /api/v1/flashcard-decks/{deck_id}`):**
```json
{
  "data": {
    "deck_id": "dck_01JFBA5001",
    "teaching_mode": "quick_revision",
    "output_language": "hi",
    "generation_status": "completed",
    "content": {
      "cards": [
        {
          "flashcard_id": "fc_01JFBA5002",
          "topic_id": "top_01JFB7C1",
          "front": "विद्युत फ्लक्स (Electric Flux) का SI मात्रक क्या है?",
          "back": "$\\text{N}\\cdot\\text{m}^2/\\text{C}$ या $\\text{V}\\cdot\\text{m}$"
        }
      ]
    },
    "citations": [
      {
        "source_asset_id": "src_01JFB911",
        "chunk_id": "chk_01JFB911_p02_03",
        "location_label": "Physics_Notes.pdf — Page 2"
      }
    ],
    "metadata": { "card_count": 10, "tokens_used": 510 }
  },
  "meta": {
    "request_id": "req_fc_001",
    "timestamp": "2026-12-15T00:59:00Z"
  }
}
```

### 7.6 Visual Learning Generation

**Request (`POST /api/v1/workspaces/{workspace_id}/visuals/generate`):**
```json
{
  "source_asset_ids": ["src_01JFB911"],
  "visual_format": "flowchart",
  "topic_id": "top_01JFB7C1",
  "teaching_mode": "explain",
  "output_language": "en"
}
```
*(Supported `visual_format` enum: `flowchart`, `concept_map`, `mind_map`, `educational_diagram`, `timeline`, `process_illustration`, `step_by_step_visual`, `chart_graph`, `labeled_diagram`.)*

**Completed Result (`200 OK` via `GET /api/v1/materials/{material_id}`):**
```json
{
  "data": {
    "visual_id": "vis_01JFBA6001",
    "teaching_mode": "explain",
    "output_language": "en",
    "generation_status": "completed",
    "content": {
      "visual_format": "flowchart",
      "title": "Choosing a Gaussian Surface",
      "structured_spec": {
        "nodes": [
          { "id": "n1", "label": "Identify Charge Symmetry" },
          { "id": "n2", "label": "Spherical -> Concentric Sphere" },
          { "id": "n3", "label": "Cylindrical -> Coaxial Cylinder" }
        ],
        "edges": [
          { "from": "n1", "to": "n2", "label": "Point / Sphere" },
          { "from": "n1", "to": "n3", "label": "Line / Infinite Wire" }
        ]
      },
      "alt_text": "Flowchart mapping spherical and cylindrical charge symmetry to Gaussian surfaces."
    },
    "citations": [
      {
        "source_asset_id": "src_01JFB911",
        "chunk_id": "chk_01JFB911_p04_02",
        "location_label": "Physics_Notes.pdf — Page 4"
      }
    ],
    "metadata": { "renderer_hint": "graph_dag", "tokens_used": 430 }
  },
  "meta": {
    "request_id": "req_vis_001",
    "timestamp": "2026-12-15T01:00:00Z"
  }
}
```

---

## 8. Asynchronous Processing & Job Communication

### 8.1 Long-Running Operations & Job Status Model
Asynchronous jobs (`HTTP 202 Accepted`) govern: document ingestion, OCR & handwriting recognition, text extraction, chunking & embeddings, study material generation, quiz generation, PDF exports, and Google Calendar sync batches.

Consistent job status lifecycle:
- **`queued`**: Validated by API, persisted in DB, pushed to job queue.
- **`processing`**: Claimed by worker; reports sub-stage (`extracting`, `ocr`, `chunking`, `generating`, `rendering`) and `progress_percent` (`0–99`).
- **`completed`**: Output persisted, citations validated, `result_resource_url` populated (`100%`).
- **`failed`**: Exhausted bounded retries or encountered fatal validation error (e.g., unavailable YouTube transcript, corrupt file); error object saved without partial orphan data.
- **`cancelled`**: Cancelled by owning user via `POST /api/v1/jobs/{job_id}/cancel` (worker checks cancellation flag between stages and cleans up temporary buffers).

### 8.2 Retry, Completion & Result Retrieval
- **Worker Retry & DLQ:** Transient failures retry up to a bounded cap (`max_attempts`) using exponential backoff with jitter; permanently failing jobs move to a dead-letter log for operator triage without leaking private payloads.
- **Completion Notification:** Workers publish `job.progress` and `job.completed` / `job.failed` to Pub/Sub for WebSocket delivery; clients without active WebSockets poll `GET /api/v1/jobs/{job_id}` (with `Retry-After` guidance) and fetch the final artifact from `result_resource_url`.

### 8.3 Document Upload to Completed Study Materials Flow

```mermaid
sequenceDiagram
    actor Student
    participant FE as React Frontend
    participant API as FastAPI Backend
    participant Q as Job Queue & Pub/Sub
    participant W as Async Worker
    participant AI as OCR / HWR / LLM Adapters
    participant Store as DB, Search & Object Store

    Student->>FE: Upload Docs (+ Optional 1 YouTube URL) & Choose Output Lang
    FE->>API: POST /api/v1/workspaces/{id}/ingest (Idempotency-Key)
    API->>API: Validate Auth, Role, Magic Bytes, Size & Fair-Use Quotas
    API->>Store: Save Raw Files (or Temp) + Create Job (status=queued)
    API->>Q: Enqueue Ingestion & Generation Job
    API-->>FE: 202 Accepted (job_id, status_url)

    Q->>W: Dispatch job_id
    W->>Store: Set Job status=processing (stage=extracting)
    W->>Q: Publish job.progress (20%)
    alt Digital Docs / Accessible YouTube Transcript
        W->>W: Extract Text & Timestamps/Pages
    else Scanned PDF / Image / Handwriting
        W->>AI: Call OCR / Handwriting Adapter
        AI-->>W: Extracted Text + Confidence Scores
    end
    W->>Store: Store EXTRACTED_CHUNK & Index Embeddings/FTS
    opt Retain Original = False
        W->>Store: Purge Raw Binary from Object Storage
    end
    W->>Q: Publish job.progress (60%)
    W->>AI: Generate Study Kit (Summaries, Notes, Definitions, Formulas)
    AI-->>W: Structured Output + Cited chunk_ids
    W->>W: Validate Schema & Verify chunk_ids Exist
    W->>Store: Save GENERATED_MATERIAL + VERSION + Citations (status=completed)
    W->>Q: Publish job.completed (result_resource_url)
    Q-->>FE: Push via WebSocket (or FE Polls GET /api/v1/jobs/{job_id})
    FE->>API: GET /api/v1/study-kits/{study_kit_id}
    API-->>FE: 200 OK (Editable Study Material + Source References)
```

---

## 9. Real-Time Communication

### 9.1 Connection Authentication & Workspace Boundary Enforcement
1. **Handshake Auth:** Client requests a short-lived single-use WebSocket ticket via `POST /api/v1/ws/ticket` (authenticated via standard REST session) and connects to `wss://.../ws/v1?ticket=...` (never passing long-lived JWTs or passwords in URLs).
2. **Subscription & Authorization:** On `workspace.subscribe`, gateway verifies `WORKSPACE_MEMBER` status, role (`Owner`/`Editor`/`Viewer`), and `can_comment` permission. Edit deltas from `Viewer`, Group AI prompts from `Viewer`, or comment events when `can_comment = false` are rejected (`403` error frame) and never broadcast.
3. **Boundary Isolation:** Pub/Sub channels partition strictly by `workspace:{workspace_id}` and `user:{user_id}`; private notifications and Individual AI events publish only to `user:{user_id}`.

### 9.2 Standard Message Envelope & Event Payloads

**Standard Envelope:**
```json
{
  "event_id": "evt_01JFBB1001",
  "event_type": "comment.created",
  "workspace_id": "ws_01JFB8A1Z9Q",
  "sequence": 418,
  "timestamp": "2026-12-15T01:02:00Z",
  "payload": {}
}
```

**Supported Real-Time Events:**
- `doc.delta` / `doc.ack` (live CRDT/OT collaborative editing updates for `Owner`/`Editor`)
- `presence.update` (active workspace viewers/editors + cursor state)
- `chat.message` (workspace group chat messages)
- `comment.created` / `comment.replied` / `mention.alert` (threaded comments, replies, `@mentions` when `can_comment = true`)
- `notification.created` (in-app notifications respecting mute/pause rules)
- `job.progress` / `job.completed` / `job.failed` (async ingestion, OCR, generation, PDF, and calendar sync status)

**Example — `comment.created` Payload:**
```json
{
  "event_id": "evt_01JFBB2044",
  "event_type": "comment.created",
  "workspace_id": "ws_01JFB8A1Z9Q",
  "sequence": 419,
  "timestamp": "2026-12-15T01:03:12Z",
  "payload": {
    "material_id": "mat_01JFB9X2K8M",
    "thread_id": "thr_01JFBB2040",
    "comment_id": "cmt_01JFBB2041",
    "parent_comment_id": null,
    "author_user_id": "usr_01JFB111",
    "mentions": ["usr_01JFB222"],
    "body_preview": "@Meera please verify the sign in Gauss's Law example."
  }
}
```

### 9.3 Heartbeats, Ordering, Reconnection & Polling Fallback
- **Heartbeats:** Server sends/expects `ping`/`pong` every `25–30s`; missed heartbeats close the socket and remove stale presence within `60s`.
- **Ordering & Deduplication:** Workspace events carry monotonic `sequence` numbers; client deduplicates by `event_id` and requests gap fill (`GET /api/v1/workspaces/{id}/events?after_sequence=418`) on reconnect.
- **Reconnection & Polling Fallback:** Client retries WebSocket connection with exponential backoff + jitter. If WebSockets fail (corporate/campus firewall or transient outage), client automatically degrades to **REST Delta Polling** (`GET /api/v1/workspaces/{id}/events?after_sequence=...` and `GET /api/v1/jobs/{job_id}`) and displays a subtle "Live sync degraded — polling active" status while keeping collaboration functional.

---

## 10. Offline Communication & Synchronization

### 10.1 Offline Persistence & Explicit Connectivity Boundaries
- **IndexedDB Cache:** Saved study kits, notes, flashcards, and spaced-repetition queues persist in account-scoped IndexedDB (`gyaani_offline_{user_id}`), surviving connectivity loss and supported browser reloads (via standard browser caching + optional non-installable Service Worker, without PWA installation packaging).
- **Explicit Offline Restrictions:** When `navigator.onLine === false` or API health checks fail, the UI disables **Ask AI, AI Doubt Solver, Group AI, new file/YouTube uploads, and live collaborative editing**, displaying a clear badge: *"Offline — Saved materials and flashcards remain available; AI features and live collaboration require internet connectivity."*

### 10.2 Mutation Queue, Batch Sync & Conflict Resolution
1. **Local Mutation Queue:** Offline flashcard recall ratings, offline Pomodoro/custom study-timer logs, and local bookmarks append to IndexedDB with a unique `client_event_id` (UUIDv4), `entity_type`, `client_timestamp`, and `expected_version`.
2. **Reconnect Batch Sync (`POST /api/v1/sync/batch`):** Upon reconnection and valid session verification, client submits queued mutations chronologically:

```json
{
  "events": [
    {
      "client_event_id": "cevt_01JFBC0001",
      "event_type": "flashcard.reviewed",
      "entity_id": "fc_01JFBA5002",
      "client_timestamp": "2026-12-15T01:10:00Z",
      "payload": { "recall_rating": "good", "response_time_ms": 4200 }
    },
    {
      "client_event_id": "cevt_01JFBC0002",
      "event_type": "timer.session_logged",
      "entity_id": "tmr_01JFBC0002",
      "client_timestamp": "2026-12-15T01:35:00Z",
      "payload": { "topic_id": "top_01JFB7C1", "duration_sec": 1500, "status": "completed" }
    }
  ]
}
```

3. **Server Acknowledgement & Conflict Safety (`200 OK`):**
```json
{
  "data": {
    "results": [
      { "client_event_id": "cevt_01JFBC0001", "status": "applied" },
      { "client_event_id": "cevt_01JFBC0002", "status": "duplicate_ignored" }
    ],
    "conflicts": []
  },
  "meta": {
    "request_id": "req_sync_001",
    "timestamp": "2026-12-15T01:36:00Z"
  }
}
```
- **Conflict Prevention:** Append-only learning logs (flashcard reviews, timer sessions) merge safely by timestamp and deduplicate via `client_event_id`. If an offline edit targets an item modified concurrently on the server (`expected_version` mismatch), the server writes a `SYNC_CONFLICT_RECORD`, returns `status: "conflict"`, and **preserves both local and server versions** for manual student review—never silently overwriting server data.

---

## 11. Security and Privacy

1. **HTTPS/TLS & Transport:** Enforce TLS 1.2+ on REST, WebSockets (`wss://`), and external provider APIs; HSTS headers in production.
2. **Authentication & Resource Authorization:** Every protected REST and WebSocket action verifies session validity and server-side ownership or `WORKSPACE_MEMBER` role (`Owner`/`Editor`/`Viewer` + `can_comment`).
3. **Input, MIME & Size Guards:** Strict request-size limits, schema validation, magic-byte MIME verification (not trusting filename extensions), and filename sanitization before touching Object Storage.
4. **Rate Limiting & Fair-Use Quotas:** Enforce per-user and per-IP token-bucket rate limits and fair-use caps on uploads, OCR/HWR pages, AI chats, Doubt Solver images, and exports.
5. **Signed File URLs:** Original uploads and exported PDFs reside in private Object Storage; downloads use short-lived signed URLs issued only after backend authorization.
6. **AI Prompt Isolation & Prompt-Injection Defense:**
   - Never expose AI provider keys in frontend code or public repos.
   - Untrusted document text, OCR output, student short answers, and workspace chat are strictly separated from system instructions using structured delimiters and role separation; model output is parsed as data, schema-validated, and checked for valid `chunk_id` citations so uploaded documents cannot hijack system behavior or leak cross-workspace data.
   - Group AI prompts strictly exclude private user preference memory and personal analytics (`MEM-004`).
7. **Logging Redaction & Audit Trail:** Never log passwords, refresh/access tokens, OAuth secrets, raw private document contents, or sensitive AI prompts; emit structured security audit events for logins, role changes, workspace invites, deletions, and calendar link/unlink actions.
8. **Younger Student Privacy Hooks (`TU-OQ-06`):** Support age-appropriate plain-language privacy notices and optional age-band/guardian-consent metadata hooks without inventing finalized legal policies.

---

## 12. Error Handling, Reliability and Observability

### 12.1 HTTP Status Conventions
- `200 OK`, `201 Created`, `202 Accepted` (async job started), `204 No Content`.
- `400 Bad Request` (malformed syntax), `401 Unauthorized` (missing/expired auth), `403 Forbidden` (insufficient role/permission), `404 Not Found` (also returned instead of `403` where resource existence must not leak), `409 Conflict` (version/calendar/sync conflict), `413 Payload Too Large`, `415 Unsupported Media Type`, `422 Unprocessable Entity` (validation/YouTube-unavailable/uncertain-exam-pattern), `429 Too Many Requests` (rate/fair-use limit).
- `500 Internal Server Error`, `502 Bad Gateway` (invalid upstream AI/OCR output), `503 Service Unavailable` (circuit breaker open / provider down), `504 Gateway Timeout`.

### 12.2 Correlation IDs, Timeouts, Retries & Circuit Breakers
- **Correlation IDs:** `X-Request-ID` propagates from React API client -> FastAPI -> Job Queue payload -> Worker -> Structured Logs -> Error Response (`error.request_id`).
- **Timeouts & Retries:** Bounded timeouts (`5–10s` DB/cache, `15–30s` interactive AI, `60–180s` worker OCR/PDF). **Retry only idempotent reads or operations guarded by `Idempotency-Key` / `client_event_id`**; non-idempotent POSTs without an idempotency key—and dropped SSE Ask AI streams—are never auto-retried blindly without verifying server state first.
- **Backoff & Circuit Breaker:** Transient `429`/`5xx` provider errors use exponential backoff with full jitter; consecutive provider failures trip a circuit breaker (`open` for cooldown window -> `half_open` probe), triggering fallback provider routing or clean `503` (`retryable: true`).
- **Worker DLQ:** Jobs exceeding retry limits transition to `failed` in DB (notifying user) and push sanitized metadata (`job_id`, `error_code`, `request_id`) to a dead-letter queue for investigation.
- **Observability:** Structured JSON logs, latency/error/token-cost/queue-depth metrics, and alerts on elevated `5xx`, queue backlog spikes, or AI quota burn.

---

## 13. Communication Flow Diagrams

### 13.1 Authentication (Google OAuth PKCE, State/Nonce, CSRF & Refresh Reuse Detection)

```mermaid
sequenceDiagram
    actor Student
    participant FE as React Frontend
    participant AuthP as Auth Provider
    participant API as FastAPI Auth Middleware
    participant DB as Primary DB

    Student->>FE: Initiate Sign-In
    alt Google OAuth PKCE
        FE->>API: GET /api/v1/auth/oauth/google/start
        API-->>FE: Redirect + Set HttpOnly state Cookie (PKCE challenge + state + nonce)
        FE->>AuthP: Redirect with code_challenge, state & nonce
        AuthP-->>FE: Authorization code & state
        FE->>API: POST /api/v1/auth/oauth/google/callback (code, state, code_verifier + X-CSRF-Token)
        API->>API: Validate state Cookie & CSRF Header
        API->>AuthP: Exchange code + code_verifier + Verify ID Token & nonce
    else Email and Password
        FE->>API: POST /api/v1/auth/login (email, password)
        API->>AuthP: Verify Password Hash
    end
    AuthP-->>API: Verified Identity
    API->>DB: Upsert USER, Create token_family_id & Fetch Preferences
    API-->>FE: 200 OK (In-Memory Access Token + HttpOnly Refresh Cookie)

    Note over FE,API: Later on Access Token Expiry
    FE->>API: Protected Request -> 401 AUTH_TOKEN_EXPIRED
    FE->>API: POST /api/v1/auth/refresh (HttpOnly Cookie + X-CSRF-Token + Origin Check)
    alt Valid Unrotated Token
        API->>DB: Rotate Refresh Token Inside token_family_id
        API-->>FE: 200 OK (New Access Token + Rotated Refresh Cookie)
    else Reused / Already-Rotated Refresh Token
        API->>DB: Revoke Entire token_family_id & Active Sessions
        API-->>FE: 401 AUTH_SESSION_REVOKED (Force Re-Login)
    end
```

### 13.2 Ask AI with Source Grounding (Individual vs. Group & Optional SSE)

```mermaid
sequenceDiagram
    actor Student
    participant FE as React Frontend
    participant API as FastAPI Backend
    participant Search as Vector & FTS Index
    participant AI as AI Orchestrator & LLM
    participant DB as Primary DB

    Student->>FE: Submit Question + Teaching Mode + Output Lang (stream=false or true)
    FE->>API: POST /api/v1/workspaces/{workspace_id}/ai/ask
    API->>DB: Verify Auth & Role
    alt Group AI Mode (ai_context=group)
        API->>DB: Require Role = Owner or Editor (403 if Viewer)
        API->>API: Strip All Private User Memory & Analytics
    else Individual AI Mode (ai_context=individual)
        API->>DB: Allow Owner / Editor / Viewer + Load User Preference Memory
    end
    API->>Search: Hybrid Retrieve Top-K Chunks (Scoped by workspace_id)
    Search-->>API: Chunks + Real chunk_ids
    alt Retrieval Confidence Too Low
        API-->>FE: 200 OK (or SSE completed) with generation_status=insufficient_context
    else Context Sufficient
        API->>AI: Build Delimited Prompt + Mode Policy + Chunks
        opt Optional SSE Stream (stream=true)
            AI-->>API: Incremental Text Chunks
            API-->>FE: SSE event: delta (No Unverified Citations Yet)
        end
        AI-->>API: Final Output + Cited chunk_ids
        API->>API: Validate Every chunk_id Exists in Retrieved Set
        API->>DB: Persist AI_MESSAGE & Validated SOURCE_CITATION
        API-->>FE: 200 OK (or SSE event: completed) with Verified Citations
    end
```

### 13.3 Document Upload and AI Study Material Generation

```mermaid
sequenceDiagram
    actor Student
    participant FE as React Frontend
    participant API as FastAPI Backend
    participant Obj as Private Object Storage
    participant Q as Job Queue & Pub/Sub
    participant W as Async Worker
    participant AI as OCR / HWR / LLM Adapters
    participant DB as Primary DB & Search Index

    Student->>FE: Upload Batch Files + Select Retention & Output Lang
    FE->>API: POST /api/v1/workspaces/{id}/ingest (Idempotency-Key)
    API->>API: Check Auth, Editor/Owner Role, MIME, Size & Fair-Use Quota
    API->>Obj: Store Uploaded Binaries
    API->>DB: Create SOURCE_ASSET & Job (status=queued)
    API->>Q: Enqueue Ingestion Job
    API-->>FE: 202 Accepted (job_id, status_url)

    Q->>W: Consume Job
    W->>DB: Update status=processing (extracting)
    W->>AI: Parse Docs or Run OCR/HWR (if scanned/handwritten)
    AI-->>W: Extracted Text + Confidence
    W->>DB: Persist EXTRACTED_CHUNK & Index Vectors/FTS
    opt User Chose Do Not Retain Original
        W->>Obj: Delete Raw Binary Immediately
    end
    W->>AI: Generate Study Kit (Summary, Notes, Definitions, Formulas)
    AI-->>W: Structured Kit + Cited chunk_ids
    W->>W: Validate JSON Schema & Citations
    W->>DB: Save GENERATED_MATERIAL + VERSION + Citations (status=completed)
    W->>Q: Publish job.completed
    Q-->>FE: Push Completion via WebSocket (or Poll Fallback)
```

### 13.4 AI Doubt Solver

```mermaid
sequenceDiagram
    actor Student
    participant FE as React Frontend
    participant API as FastAPI Backend
    participant OCR as Vision / Math OCR Adapter
    participant Search as Workspace Search Index
    participant AI as Doubt Solver LLM Adapter
    participant DB as Primary DB

    Student->>FE: Submit Typed / Image / Handwritten / Equation / Diagram Doubt
    FE->>API: POST /api/v1/workspaces/{workspace_id}/doubt-solver/solve
    API->>DB: Verify Auth, Workspace Role & Access to Referenced Source Assets
    API->>API: Check Fair-Use Quota & Strip Private Memory if ai_context=group
    opt Image / Handwriting / Diagram Input
        API->>OCR: Extract Text, Equations & Diagram Context
        OCR-->>API: Normalized Problem + Confidence Score
    end
    alt Low Confidence or Unreadable Input
        API-->>FE: 200 OK (generation_status=uncertain + Edit/Clarify Prompt)
    else Readable Problem
        API->>Search: Retrieve Permitted Grounding Chunks in Workspace
        Search-->>API: Permitted Chunks
        API->>AI: Request Step-by-Step Solution, Concepts, Calcs, Simpler View & Similar Practice
        AI-->>API: Structured Response + Citations
        API->>API: Validate Citations Against Permitted Chunks
        API->>DB: Persist Doubt History & Citations
        API-->>FE: 200 OK (Structured Solution + Source Refs)
    end
```

### 13.5 Background Job Progress Updates

```mermaid
sequenceDiagram
    participant FE as React Frontend
    participant WS as WebSocket Gateway
    participant API as FastAPI REST API
    participant Q as Pub/Sub Broker
    participant W as Async Worker
    participant DB as Primary DB

    W->>DB: Update Job Progress (processing, 45%)
    W->>Q: Publish job.progress (user_id, job_id, 45%)
    alt WebSocket Connected
        Q-->>WS: Deliver Event to user:{user_id}
        WS-->>FE: Push job.progress Frame
    else WebSocket Disconnected / Blocked
        FE->>API: GET /api/v1/jobs/{job_id} (Polling Fallback)
        API->>DB: Verify Owner & Read Job Status
        API-->>FE: 200 OK (status=processing, progress_percent=45)
    end
    W->>DB: Finalize Result (status=completed, result_resource_url)
    W->>Q: Publish job.completed
    Q-->>WS: Deliver Completion
    WS-->>FE: Push job.completed Frame
```

### 13.6 Real-Time Collaboration

```mermaid
sequenceDiagram
    actor Editor
    actor Viewer as Viewer (can_comment=true)
    participant WS as WebSocket Gateway
    participant Q as Pub/Sub Broker
    participant DB as Primary DB

    Editor->>WS: Connect with Single-Use WS Ticket & Subscribe workspace_id
    WS->>DB: Verify Role = Editor
    Viewer->>WS: Connect with Single-Use WS Ticket & Subscribe workspace_id
    WS->>DB: Verify Role = Viewer, can_comment = true

    Editor->>WS: Send doc.delta (CRDT/OT update)
    WS->>WS: Authorize Editor Role
    WS->>Q: Publish doc.delta to workspace:{id}
    Q-->>WS: Fan Out to Authorized Subscribers
    WS-->>Viewer: Deliver Live Note Update
    WS->>DB: Persist Periodic MATERIAL_VERSION Snapshot

    Viewer->>WS: Send comment.created (@Editor)
    WS->>WS: Authorize can_comment = true
    WS->>DB: Store COMMENT_MESSAGE & NOTIFICATION
    WS->>Q: Publish comment.created & mention.alert
    Q-->>WS: Fan Out to Workspace Members
    WS-->>Editor: Live Comment Thread & Mention Notification
```

### 13.7 Offline Synchronization

```mermaid
sequenceDiagram
    actor Student
    participant FE as React Client (IndexedDB)
    participant API as FastAPI Sync Endpoint
    participant DB as Primary DB

    Note over Student,FE: Connectivity Lost (Survives Reload via Browser Cache)
    Student->>FE: Study Saved Kits & Rate Flashcards / Log Timer Offline
    FE->>FE: Queue Events with UUID client_event_id & expected_version
    FE-->>Student: Indicate Offline Mode (AI & Live Collab Disabled)

    Note over Student,DB: Connectivity Restored
    FE->>API: POST /api/v1/sync/batch (Idempotency-Key + queued events)
    API->>DB: Verify Auth & Deduplicate by client_event_id
    alt Append-Only Progress (Flashcards / Timer)
        API->>DB: Apply Events & Update Spaced Repetition / Focus Logs
        API-->>FE: 200 OK (applied / duplicate_ignored -> Clear Queue)
    else Version Conflict Detected
        API->>DB: Record SYNC_CONFLICT_RECORD (Preserve Server & Local)
        API-->>FE: 200 OK (status=conflict -> Prompt Student Resolution)
    end
```

---

## 14. API Endpoint Responsibility Map (Proposed Contracts)

> [!NOTE]
> All routes below are **proposed contracts**, not implemented endpoints. Every protected route enforces backend authentication and resource/workspace authorization.

### 14.1 Authentication & Users/Preferences

| Method | Proposed Route | Purpose | Auth / Role | Mode |
| :--- | :--- | :--- | :--- | :--- |
| `POST` | `/api/v1/auth/register` | Register email/password account | Public | Sync |
| `POST` | `/api/v1/auth/login` | Sign in with email/password | Public | Sync |
| `GET` | `/api/v1/auth/oauth/google/start` | Initiate Google OAuth PKCE + `state` + `nonce` cookie | Public | Redirect |
| `POST` | `/api/v1/auth/oauth/google/callback` | Validate `state`/`nonce` & complete PKCE exchange | Public + `state` Cookie + CSRF | Sync |
| `POST` | `/api/v1/auth/refresh` | Rotate refresh cookie (with reuse detection) & issue token | Refresh Cookie + CSRF | Sync |
| `POST` | `/api/v1/auth/logout` | Revoke current session tokens & close WS | Authenticated + CSRF | Sync |
| `POST` | `/api/v1/auth/logout-all` | Revoke all active user sessions & refresh families | Authenticated + CSRF | Sync |
| `POST` | `/api/v1/auth/password-reset` | Trigger/complete password reset (revokes sessions) | Public / Token | Sync |
| `GET` / `PATCH` | `/api/v1/users/me/preferences` | Manage theme, font, contrast, EN/HI, profile layout | Authenticated (`Self`) | Sync |
| `GET` / `PATCH` / `DELETE` | `/api/v1/users/me/memory` | Review, edit, disable, or reset preference memory | Authenticated (`Self`) | Sync |
| `DELETE` | `/api/v1/users/me` | Trigger full account & personal data deletion | Authenticated (`Self`) | Async (`202`) |

### 14.2 Workspaces, Documents & Global Search

| Method | Proposed Route | Purpose | Auth / Role | Mode |
| :--- | :--- | :--- | :--- | :--- |
| `GET` / `POST` | `/api/v1/workspaces` | List user workspaces or create personal/shared workspace | Authenticated | Sync |
| `PATCH` / `DELETE` | `/api/v1/workspaces/{workspace_id}` | Rename/update or delete workspace | `Owner` (or `Editor` update) | Sync |
| `POST` / `PATCH` / `DELETE` | `/api/v1/workspaces/{workspace_id}/folders` | Create, rename, move, or delete nested folders | `Owner` / `Editor` | Sync |
| `GET` | `/api/v1/search` | Global search across workspaces/docs/notes/kits/cards/chats | Authenticated (Permission-filtered) | Sync |
| `POST` | `/api/v1/workspaces/{workspace_id}/ingest` | Batch upload docs/images + optional 1 YouTube link | `Owner` / `Editor` | Async (`202`) |
| `GET` | `/api/v1/jobs/{job_id}` | Poll async job status, stage & progress | Authenticated (`Job Owner`/Member) | Sync |
| `POST` | `/api/v1/jobs/{job_id}/cancel` | Cancel in-progress async job where supported | Authenticated (`Job Owner`) | Sync |
| `GET` | `/api/v1/sources/{source_id}/download` | Issue short-lived signed URL for retained original file | `Owner` / `Editor` / `Viewer` | Sync |
| `DELETE` | `/api/v1/sources/{source_id}` | Delete retained original binary independently | `Owner` / `Editor` | Sync |

### 14.3 AI Conversations, Study Materials, PDF Exports & Doubt Solver

| Method | Proposed Route | Purpose | Auth / Role | Mode |
| :--- | :--- | :--- | :--- | :--- |
| `POST` | `/api/v1/workspaces/{workspace_id}/ai/ask` | Grounded Ask AI (`stream: false` JSON or optional `stream: true` SSE) | Individual: Member; Group: `Owner`/`Editor` | Sync / SSE |
| `GET` | `/api/v1/workspaces/{workspace_id}/ai/conversations/{conversation_id}/messages` | Read Individual (owner) or Group AI conversation history | Individual: `Self`; Group: Member (`Owner`/`Editor`/`Viewer`) | Sync |
| `POST` | `/api/v1/workspaces/{workspace_id}/study-kits/generate` | Generate compiled study kit (summaries, notes, definitions, formulas) | `Owner` / `Editor` | Async (`202`) |
| `GET` | `/api/v1/study-kits/{study_kit_id}` | Read compiled study kit bundle | `Owner` / `Editor` / `Viewer` | Sync |
| `GET` / `PATCH` / `DELETE` | `/api/v1/materials/{material_id}` | Read, edit, or delete individual generated material (preserving originals/shared sources) | Read: Member; Edit/Del: `Owner`/`Editor` | Sync |
| `GET` / `POST` | `/api/v1/materials/{material_id}/versions` | List version history or restore prior version | Read: Member; Restore: `Owner`/`Editor` | Sync |
| `POST` | `/api/v1/workspaces/{workspace_id}/visuals/generate` | Generate structured visual across 9 finalized formats | `Owner` / `Editor` | Async (`202`) |
| `POST` | `/api/v1/pdf-exports` | Initiate PDF export for a `study_kit` or individual `material` | Member (Permitted source scope) | Async (`202`) |
| `GET` | `/api/v1/pdf-exports/{export_id}/download` | Retrieve short-lived signed URL for completed PDF export | Member (Permitted source scope) | Sync |
| `POST` | `/api/v1/workspaces/{workspace_id}/doubt-solver/solve` | Workspace-scoped multimodal Doubt Solver (verifies source access & Group isolation) | Individual: Member; Group: `Owner`/`Editor` | Sync / Async (`202` heavy) |

### 14.4 Quizzes, Assessments, Flashcards, Planner & Gamification

| Method | Proposed Route | Purpose | Auth / Role | Mode |
| :--- | :--- | :--- | :--- | :--- |
| `GET` | `/api/v1/question-bank` | Filter PYQs, AI, and student questions (8 filters) | Authenticated (Permitted scope) | Sync |
| `POST` | `/api/v1/workspaces/{workspace_id}/quizzes/generate` | Generate shared workspace quiz or mock exam | `Owner` / `Editor` | Async (`202`) |
| `GET` | `/api/v1/quizzes/{quiz_id}` | Read generated quiz for study/practice | `Owner` / `Editor` / `Viewer` | Sync |
| `POST` | `/api/v1/exam-attempts` | Start timed exam simulation or practice attempt | Authenticated (Permitted quiz/PYQ) | Sync |
| `POST` | `/api/v1/exam-attempts/{attempt_id}/submit` | Submit section/full exam, trigger grading & 5-part feedback | Authenticated (`Self`) | Sync |
| `GET` | `/api/v1/analytics/overview` | Deterministic Preparation Score, weak topics & history | Authenticated (`Self`) | Sync |
| `POST` | `/api/v1/workspaces/{workspace_id}/flashcards/generate` | Generate shared workspace topic flashcards | `Owner` / `Editor` | Async (`202`) |
| `GET` | `/api/v1/flashcard-decks/{deck_id}` | Read generated flashcard deck | `Owner` / `Editor` / `Viewer` | Sync |
| `GET` / `POST` | `/api/v1/flashcards/due` & `.../review` | Fetch due spaced-repetition cards & submit recall ratings | Authenticated (`Self`) | Sync |
| `GET` / `POST` / `PATCH` | `/api/v1/learning-goals` | Manage multiple simultaneous goals & milestones | Authenticated (`Self`) | Sync |
| `POST` | `/api/v1/planner/proposals/{proposal_id}/decide` | Approve or edit AI-proposed schedule adjustments | Authenticated (`Self`) | Sync |
| `POST` / `PATCH` / `GET` | `/api/v1/study-timer/sessions` | Log Pomodoro/custom sessions, manual corrections & reports | Authenticated (`Self`) | Sync |
| `GET` / `PATCH` | `/api/v1/gamification/profile` | Fetch XP/streaks/badges/challenges & toggle leaderboard visibility | Authenticated (`Self`) | Sync |

### 14.5 Notifications, Calendar, Offline Sync & Collaboration

| Method | Proposed Route | Purpose | Auth / Role | Mode |
| :--- | :--- | :--- | :--- | :--- |
| `GET` / `PATCH` | `/api/v1/notifications` | Read inbox, mark read/unread, configure prefs & muting | Authenticated (`Self`) | Sync |
| `GET` / `POST` / `PATCH` | `/api/v1/reminders` | Manage daily/weekly/custom recurring reminders & pause/disable | Authenticated (`Self`) | Sync |
| `POST` | `/api/v1/integrations/google-calendar/connect` | Authorize Google Calendar OAuth & select event types | Authenticated (`Self`) | Sync |
| `POST` | `/api/v1/integrations/google-calendar/sync` | Trigger manual or delta two-way calendar sync | Authenticated (`Self`) | Async (`202`) |
| `POST` | `/api/v1/integrations/google-calendar/conflicts/{id}/resolve` | Apply student choice on calendar sync conflict | Authenticated (`Self`) | Sync |
| `GET` | `/api/v1/offline/bundle` | Fetch saved materials/flashcards for IndexedDB caching | Authenticated (`Self`) | Sync |
| `POST` | `/api/v1/sync/batch` | Replay offline `client_event_id` queue idempotently | Authenticated (`Self`) | Sync |
| `GET` / `POST` / `PATCH` / `DELETE` | `/api/v1/workspaces/{workspace_id}/members` | Manage workspace members, roles & `can_comment` | `Owner` (Read: Member) | Sync |
| `POST` | `/api/v1/ws/ticket` | Obtain single-use WebSocket handshake ticket | Authenticated | Sync |
| `GET` | `/api/v1/workspaces/{workspace_id}/events` | Polling fallback for missed chat/comment/edit/job events | Member | Sync |
| `POST` | `/api/v1/materials/{material_id}/comments` | Post threaded comment/reply/`@mention` | Member (`can_comment=true`) | Sync + WS |

---

## 15. Open Questions and Future Decisions

### 15.1 Confirmed Communication Decisions
- HTTPS/TLS + `/api/v1/` REST/JSON + `202 Accepted` async job model (`queued`, `processing`, `completed`, `failed`, `cancelled`).
- Authenticated WebSockets with REST delta polling fallback; strict workspace isolation on all broadcasts.
- Provider-agnostic backend AI adapter; zero frontend calls to AI providers; zero unverified citations.
- Private user memory/analytics strictly excluded from Group AI (`MEM-004`).
- Offline IndexedDB persistence + `client_event_id` idempotent sync; offline AI generation and live collaboration explicitly disabled.

### 15.2 Proposed Technical Decisions
- React + Vite frontend; Python + FastAPI Modular Monolith + separate async worker pool.
- Standard `{ data, meta }` / `{ error }` JSON envelopes with `X-Request-ID` and `Idempotency-Key`.
- Optional Ask AI SSE token streaming (`stream: true`) directly from the FastAPI Modular Monolith with server-side citation validation prior to final emission.
- Hybrid Vector + Full-Text RAG with strict permission predicates and chunk-ID verification.

### 15.3 Technology Choices Deferred to Task 1.8
- Primary relational database, vector search engine, and local 8 GB RAM Windows 11 DB setup.
- Job queue and Pub/Sub broker selection.
- Auth provider implementation (Supabase Auth candidate vs. backend OAuth/JWT).
- CRDT/OT real-time co-editing library, visual-diagram renderer, and bilingual+math+visual PDF engine.
- LLM, embedding, OCR, handwriting recognition (Hindi + English), email, and private object storage vendors.

### 15.4 Unresolved Questions Carried Forward
- **`MVP-UNR-02` / `MVP-UNR-03`:** Final AI/OCR/HWR provider choices after separate evaluation of **data-retention vs. model-training** terms.
- **`MVP-UNR-04`:** Legacy `.ppt`/`.doc` support and exact plain-text file extensions.
- **`MVP-UNR-05`:** Workspace invite token mechanics, member caps, and chat/comment moderation tooling.
- **`MVP-UNR-07`:** Initial PYQ, exam pattern, and syllabus catalog curation/verification pipeline.
- **`MVP-UNR-08`:** Whether full application UI chrome is localized into Hindi on Day One alongside finalized English/Hindi study features.
- **`MVP-UNR-09`:** Exact Preparation Score formula, minimum threshold, SM-2 vs. FSRS, anti-guessing XP algorithm, and material-deletion analytics behavior.
- **`MVP-UNR-15`:** Exact numerical fair-use quotas and metadata/log/backup retention durations.
- **`TU-OQ-06` / `TU-OQ-08` / `TU-OQ-10`:** Younger student privacy/guardian consent rules, goal-personalization granularity, and validation cohort criteria.
