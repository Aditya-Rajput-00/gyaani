# System Architecture Specification: Gyaani (ज्ञानी)

**Tagline:** *Learn Smarter. Remember Better.*  
**Roadmap Context:** Phase 1 — Product Planning & Architecture, **Task 1.4: Design Gyaani System Architecture**  
**Version:** `0.1.2` (Revised Architecture Draft — Pending Review)  
**Last Updated:** 2026-12-15  
**Authoritative Product Sources:** [PRD.md](file:///d:/Project/gyaani/PRD.md) (`v0.2.0`), [TARGET_USERS_AND_PROBLEMS.md](file:///d:/Project/gyaani/TARGET_USERS_AND_PROBLEMS.md), and [MVP_SCOPE.md](file:///d:/Project/gyaani/MVP_SCOPE.md) (`v0.1.4`).

> [!IMPORTANT]
> **Architecture Status & Scope Boundary:** All finalized Day-One capabilities in `MVP_SCOPE.md` (`v0.1.4`) are represented in this architecture. Specific technology stacks, database engines, package versions, and hosted vendors remain **proposed candidates pending Task 1.8** unless explicitly marked as a confirmed product/environment decision.

---

## A. Architecture Overview

### A.1 Overall System Architecture

Gyaani is designed as a **browser-first Modular Monolith paired with asynchronous background workers** and an **API-driven AI/OCR abstraction layer**. Rather than introducing premature microservices for an early-stage, free-for-students product, all core backend domain modules live inside a single cleanly modularized backend codebase, communicating internally over explicit service interfaces and externally via REST/JSON, WebSockets, and a lightweight job queue.

```mermaid
flowchart TD
    Browser["Student Browser (Responsive Web App + Offline Cache)"]

    subgraph Edge["Edge & Security Layer"]
        TLS["HTTPS / TLS Termination + Rate Limit + WAF"]
    end

    subgraph AppCore["Modular Backend Monolith"]
        API["REST API Gateway & Validation"]
        AuthMod["Auth & Session Module"]
        WSMod["Workspace, Permissions & Search Module"]
        CollabRT["Real-Time Sync, Chat & Comments Gateway"]
        AIOrch["AI Orchestration & Grounding Engine"]
        AnalyticsMod["Deterministic Analytics, Planner & Gamification"]
        SyncMod["Calendar, Notification & Offline Sync Service"]
    end

    subgraph Workers["Asynchronous Worker Pool"]
        IngestW["Document, OCR, Handwriting & YouTube Worker"]
        GenW["Study Kit, Quiz, Visual & PDF Export Worker"]
        SchedW["Reminders & Two-Way Calendar Sync Worker"]
    end

    subgraph DataLayer["Data & Storage Layer (Technology Pending Task 1.8)"]
        PrimaryDB["Primary Relational Database"]
        VectorIdx["Vector & Full-Text Search Index"]
        ObjStore["Private Object Storage (Files & Exports)"]
        QueueBroker["Job Queue & Pub/Sub Broker"]
    end

    subgraph External["External Integrations"]
        ExtAuth["Google OAuth / Candidate Auth Provider"]
        ExtAI["AI Inference, Embeddings & Vision/OCR Providers"]
        ExtYT["YouTube Transcript Access"]
        ExtCal["Google Calendar API"]
        ExtMail["Transactional Email Provider"]
    end

    Browser --> TLS
    TLS --> API
    TLS --> CollabRT
    API --> AuthMod
    API --> WSMod
    API --> AIOrch
    API --> AnalyticsMod
    API --> SyncMod

    API --> QueueBroker
    CollabRT --> QueueBroker
    QueueBroker --> IngestW
    QueueBroker --> GenW
    QueueBroker --> SchedW

    AppCore --> PrimaryDB
    AppCore --> VectorIdx
    AppCore --> ObjStore
    Workers --> PrimaryDB
    Workers --> VectorIdx
    Workers --> ObjStore

    AuthMod --> ExtAuth
    AIOrch --> ExtAI
    IngestW --> ExtAI
    IngestW --> ExtYT
    GenW --> ExtAI
    SyncMod --> ExtCal
    SchedW --> ExtCal
    SchedW --> ExtMail
```

### A.2 Major Components and Responsibilities

1. **Responsive Web Client (Frontend):** Delivers the study workspace, dashboard profiles, editor, exam simulator, timer, Doubt Solver, themes, accessibility controls, and browser-side offline cache.
2. **Modular Backend Monolith (API + Domain Services):** Handles authentication verification, role/permission checks, workspace/folder management, search, AI orchestration, deterministic analytics, planner/goal logic, notifications, and offline/calendar sync.
3. **Real-Time Collaboration Gateway:** Manages WebSocket channels for live co-editing, presence, workspace chat, and live comment updates, backed by Pub/Sub messaging for horizontal scaling.
4. **Asynchronous Worker Pool:** Executes long-running or bursty tasks (document parsing, OCR, handwriting recognition, chunking/embedding, AI kit generation, PDF rendering, scheduled reminders, and calendar sync) off the request path.
5. **Data & Storage Layer:** Stores relational domain entities, vector/full-text search indexes, private uploaded binaries/exports, and job/event queues.
6. **External Integration Adapters:** Isolates third-party dependencies (Google OAuth, Google Calendar, AI/OCR/HWR inference providers, YouTube transcript extraction, email delivery) behind swappable interfaces.

### A.3 Component Communication

- **Client to Backend:** HTTPS REST/JSON APIs for CRUD, uploads, analytics, and sync; authenticated WebSockets (with polling fallback) for real-time editing, workspace chat, and live job status/notifications.
- **Backend to Workers:** Persistent job queue messages carrying `job_id`, `user_id`, `workspace_id`, and task payload; workers write progress/results back to the database and publish completion events over Pub/Sub.
- **Internal Module Boundaries:** Domain modules communicate through well-defined internal Python service interfaces (`ingestion`, `ai_orchestration`, `analytics`, `collaboration`, `privacy`) so proprietary AI/personalization code stays cleanly isolated from open-source-eligible utilities and UI packages.

### A.4 Architecture Principles and Design Decisions

- **Modular Monolith First:** Avoids distributed-systems overhead (service meshes, distributed transactions) while preserving strict module boundaries for future service extraction if scale demands it.
- **No Local Heavy AI Assumption:** Compatible with the Windows 11, 8 GB RAM, 512 GB SSD development environment by routing heavy LLM, embedding, OCR, and handwriting workloads to swappable remote/cloud providers (or lightweight dev stubs).
- **Deterministic Core Around Probabilistic AI:** LLMs generate explanations, summaries, and rubric-assisted short-answer feedback, whereas **permissions, Preparation Scores, weak-topic thresholds, spaced-repetition intervals, negative marking, XP anti-abuse checks, and deletion rules** execute deterministically in backend code.
- **Provider Agnosticism:** AI, auth, database, object storage, and email providers sit behind adapter interfaces to mitigate free-tier exhaustion, vendor lock-in, and privacy-term mismatches.
- **Privacy & Source Traceability by Construction:** Every generated artifact links to source chunk IDs; every workspace query enforces `user_id` + workspace role checks; user personalization memory never crosses into shared workspace or Group AI contexts.

---

## B. Frontend Architecture

### B.1 Application Structure (Proposed: React + Vite Responsive Web)

The frontend is organized into feature-based modules backed by a shared design-system layer implementing Gyaani's official palette (`#F3EDDA`, `#171717`, `#F25623`, `#4D4D4D`), **Light Mode / Dark Mode / High-Contrast Mode**, adjustable text sizing, and WCAG 2.1 Level AA primitives.

- `app/` — Routing, global error boundaries, auth guard, theme/accessibility providers, offline banner/sync manager.
- `design-system/` — Brand tokens, accessible forms/buttons/modals, typography scales, Devanagari + LaTeX math/diagram renderers *(open-source-eligible candidate)*.
- `features/auth/` — Google OAuth flow, email/password login, registration, password reset, session refresh.
- `features/dashboard/` — **School / College / Competitive Exam profiles**, profile switcher, draggable/show-hide widget grid, Preparation Score widget, daily goals, due revisions.
- `features/workspaces/` — Multi-workspace switcher, nested folder tree, upload/YouTube ingestion modal, retention toggle, permission-filtered global search.
- `features/study-kit/` — AI Learning Assistant (5 teaching modes: Explain, Deep Learning, Socratic, Exam, Quick Revision), editable summaries/notes/definitions/formulas, version history diff/restore, source-reference drawer, 9 visual learning renderers, PDF export trigger.
- `features/doubt-solver/` — Multimodal Doubt Solver (typed text, image/handwritten upload, equation/diagram input) with step-by-step solutions, concepts, calculations, simpler explanations, similar practice, and citation drawer.
- `features/collaboration/` — Shared workspace member/role management (Owner/Editor/Viewer), real-time co-editor, workspace chat, threaded comments/replies/`@mentions`.
- `features/practice/` — Question Bank (8 filters + PYQ/AI/student separation), Practice Quizzes, 5-part wrong-answer remediation, Mock Exams, timed Exam Simulation (sections, mark-for-review, auto-submit, post-exam analysis), Flashcards & spaced-repetition queue.
- `features/planner-timer/` — Multi-goal Adaptive Study Planner (Flexible/Balanced/Intensive, conflict alerts, approve/edit AI proposals), Pomodoro (`25/5`) & custom Study Timer, reports, manual time corrections.
- `features/gamification-notifications/` — Streaks, XP, badges, daily/weekly challenges, milestones, optional/hideable individual & group leaderboards, notification center, muting, recurring reminder settings, Google Calendar sync controls.
- `features/settings-privacy/` — Language defaults (`EN`/`HI`), **Personalization & Memory Controls** (review/edit/reset/disable), retention preferences, granular deletion & account deletion flows.

### B.2 State Management Responsibilities

1. **Server & Cache State:** Remote API data (workspaces, documents, study kits, analytics, question banks, notifications) managed with query caching, optimistic updates where safe, and automatic invalidation.
2. **Offline Local Persistence State:** IndexedDB store holding pinned/saved study materials, flashcards, offline timer logs, and queued progress mutations across browser reloads.
3. **Real-Time Collaboration State:** Ephemeral WebSocket document state (CRDT/OT document model), cursor presence, chat stream, and comment threads isolated per active shared workspace.
4. **Local UI & Accessibility State:** Persisted theme (`light` / `dark` / `system`), high-contrast toggle, font-size scale, active dashboard profile, widget layout, and active study-timer tick state.

### B.3 API Communication, Auth Flow & Offline Content Handling

- **API Client:** Typed HTTP client with automatic TLS, auth token/cookie attachment, exponential backoff on transient `5xx`/`429`, structured error parsing (fair-use limits, unavailable YouTube transcripts, uncertain exam patterns), and request cancellation.
- **Auth Flow:** Redirect/PKCE flow for Google OAuth or credential submission for email/password -> short-lived access token + secure HTTP-only refresh mechanism -> client hydrates user profile, theme/accessibility preferences, and workspace list.
- **Offline Content Handling:** When a student marks or saves study materials/flashcards for offline access (or visits saved kits), content payloads are persisted in **IndexedDB** (with static app-shell assets cached via non-installable Service Worker / browser cache if needed for reload survival). When offline, AI generation, Doubt Solver, Group AI, and live co-editing controls are cleanly disabled with clear UI status; flashcard reviews and offline timer logs write to an encrypted/account-scoped **Offline Mutation Queue** for reconnect sync.

---

## C. Backend Architecture

### C.1 Modular Monolith Service Layers (Proposed: Python + FastAPI)

1. **API Layer:** Versioned REST controllers (`/api/v1/...`), strict schema validation, magic-byte MIME verification, upload size guards, and OpenAPI documentation.
2. **Authentication & Authorization Middleware:** Validates session tokens/JWTs (from candidate auth provider or backend auth), attaches `current_user`, and enforces resource-level RBAC (`Owner` / `Editor` / `Viewer` + separate `can_comment` permission) on every workspace, folder, document, search, comment, and AI endpoint.
3. **Domain Business Services:**
   - *Workspace & Organization Service:* Multi-workspace CRUD, nested folders, rename/move/delete, invite tokens, permission-scoped global search.
   - *Ingestion & File Management Service:* Multi-file batch upload, user-selected original-file retention policy, signed object-storage URLs, YouTube link validation (1 link per chat rule), job dispatch.
   - *AI Orchestration Service:* Manages the 5 teaching modes, Individual vs. Group AI context assembly, preference memory injection/isolation, Doubt Solver multimodal routing, source-citation binding, and visual learning generation.
   - *Content & Versioning Service:* Stores editable AI-generated content, immutable version snapshots, editor attribution, and rollback/restore.
   - *Assessment & Exam Service:* Question Bank filtering, verified PYQ vs. AI vs. student-created provenance checks, official exam-pattern verification/confirmation flags, simulation timer/section auto-submit, deterministic + rubric grading, 5-part wrong-answer remediation.
   - *Analytics, Planner & Gamification Service:* Deterministic Preparation Score (with neutral insufficient-data gate), weak-topic detector, 4-signal revision recommender, SM-2/FSRS scheduler, adaptive planner conflict detector (requiring student approval), timer session tracker, anti-guessing XP/challenge evaluator, optional hideable leaderboards.
   - *Notification & Integration Service:* Notification preferences, read/unread state, workspace/conversation muting, recurring reminder scheduler, two-way Google Calendar sync orchestrator, email dispatcher.
   - *Privacy & Deletion Service:* Independent deletion of original files, generated materials (preserving separately retained originals and shared sources), preference memory, and cascading account deletion.
4. **Background Processing Layer:** Consumes queued tasks for extraction, OCR/handwriting, embeddings, AI generation, PDF export, reminder dispatch, and calendar sync, updating job status tables and notifying connected clients via Pub/Sub.
5. **Real-Time Communication Layer:** WebSocket connection manager authenticating workspace membership on handshake, routing CRDT/OT edit deltas, presence heartbeats, chat messages, and live comment notifications.

---

## D. Database Architecture

> [!NOTE]
> **Technology Constraint:** Per Task 1.4 rules, exact database software, vector extensions, and package versions are **not finalized** here (PostgreSQL is a proposed production candidate; local dev DB options remain open for Task 1.8).

### D.1 Major Entities and Relationships

1. **Users & Preferences:** `USER` (identity, auth linkage, optional age-band/guardian-consent status hook pending `TU-OQ-06`), `USER_PREFERENCE` (theme, font size, high-contrast, EN/HI defaults, original-file retention default, dashboard profile/widget layout, active preference memory + opt-in/disable flags).
2. **Workspaces, Members & Folders:** `WORKSPACE` (`personal` or `shared`; category: subject/semester/course/exam), `WORKSPACE_MEMBER` (role: `Owner`/`Editor`/`Viewer`, `can_comment` flag, mute settings), `FOLDER` (self-referencing `parent_folder_id` for nested folders/subfolders).
3. **Syllabus Hierarchy (Subjects, Chapters & Topics):** `SYLLABUS` (linked to workspace/user/exam framework via manual entry, AI detection, or board/university/exam selection), `SUBJECT`, `CHAPTER`, and `TOPIC` (forming a strict `SYLLABUS -> SUBJECT -> CHAPTER -> TOPIC` hierarchy linked to chunks, generated materials, flashcards, question banks, and topic-level mastery).
4. **Documents, Extracted Content & Source References:** `SOURCE_ASSET` (uploaded `.pdf`/`.pptx`/`.docx`/image or YouTube source, retention policy, deletion flag), `EXTRACTED_CHUNK` (text, page/slide/timestamp/coordinates, OCR confidence, topic mapping, search/vector index reference).
5. **AI Conversations, Visibility, Generated Materials & Versioning:** `AI_CONVERSATION` (`ai_mode`: `individual` or `group`; `visibility_scope`: `private_to_user` or `shared_workspace`; teaching mode; 1-YouTube-link association; workspace/document scope), `AI_MESSAGE` (author + visibility boundary), `GENERATED_MATERIAL` (summary, notes, definitions, formulas, visual diagram spec, topic linkage), `MATERIAL_VERSION` (editable snapshots + editor attribution), `SOURCE_CITATION` (links generated items/messages to `EXTRACTED_CHUNK`).
6. **Flashcards, Question Bank, Quizzes & Assessment History:** `FLASHCARD` (topic-linked), `QUESTION_BANK_ITEM` (provenance: `verified_pyq` / `ai_generated` / `student_created`; exam/board/subject/chapter/topic/year/difficulty/format tags), `EXAM_PATTERN` (verified official/sample marking & negative-marking rules), `EXAM_ATTEMPT` & `ATTEMPT_RESPONSE` (persistent assessment history, section states, timing, negative marks, score comparisons, 5-part remediation links).
7. **Topic-Level Performance, Revision & Gamification:** `TOPIC_MASTERY` (topic-level accuracy, attempt counts, weak-concept flags, last assessed timestamp), `PREPARATION_SNAPSHOT` (deterministic metrics, insufficient-data state), `REVISION_SCHEDULE` (spaced-repetition state per user/item), `STUDY_TIMER_SESSION` (Pomodoro/custom, completed vs. interrupted, subject/topic tracking, manual corrections), `GAMIFICATION_PROFILE` (XP, streaks, badges, challenges, optional individual/group leaderboard opt-in/hide setting).
8. **Goals, Milestones & Adaptive Study Planner:** `LEARNING_GOAL` (multiple simultaneous goals, target date, Flexible/Balanced/Intensive style), `GOAL_MILESTONE` (per-goal milestone targets and completion tracking), `STUDY_PLAN_TASK` (scheduled tasks linked to goals/topics and optional calendar mappings), `PLAN_ADJUSTMENT_PROPOSAL` (conflict detection + pending student approval/edit state).
9. **Collaboration, Notifications & Delivery History:** `COMMENT_THREAD` & `COMMENT_MESSAGE` (replies, `@mentions`), `CHAT_MESSAGE` (workspace group chat), `NOTIFICATION_PREFERENCE` (in-app/email toggles, per-workspace/conversation muting, global pause), `NOTIFICATION` (read/unread in-app inbox), `REMINDER_RULE` (daily/weekly/custom, pause/disable), `REMINDER_DELIVERY_LOG` (channel, delivery status, timestamp, failure reason).
10. **Offline Sync & Conflict Records:** `OFFLINE_SYNC_EVENT` (`client_event_id` idempotency key, entity type, offline timestamp, sync status), `SYNC_CONFLICT_RECORD` (server vs. client version/state, resolution status, user prompt flag).
11. **Calendar Ownership & Synchronization State:** `CALENDAR_CONNECTION` (`owner_user_id`, encrypted OAuth tokens, user-selected sync event types, `sync_token`, connection status), `CALENDAR_SYNC_MAPPING` (`calendar_connection_id`, `owner_user_id`, local entity reference, `external_calendar_id`, `external_event_id`, `etag`, `local_version`, `sync_state` [`synced`/`pending_push`/`conflict`/`deleted`], `idempotency_key`, `last_synced_at`; enforcing a uniqueness constraint on `(calendar_connection_id, idempotency_key)` to prevent duplicate outbound event creation).

### D.2 Entity Relationship Diagram

```mermaid
erDiagram
    USER ||--|| USER_PREFERENCE : "has"
    USER ||--|| NOTIFICATION_PREFERENCE : "configures"
    USER ||--o{ WORKSPACE_MEMBER : "joins"
    WORKSPACE ||--o{ WORKSPACE_MEMBER : "contains"
    WORKSPACE ||--o{ FOLDER : "organizes"
    FOLDER ||--o{ FOLDER : "nests"

    WORKSPACE ||--o{ SYLLABUS : "organizes"
    SYLLABUS ||--o{ SUBJECT : "contains"
    SUBJECT ||--o{ CHAPTER : "contains"
    CHAPTER ||--o{ TOPIC : "contains"

    WORKSPACE ||--o{ SOURCE_ASSET : "hosts"
    FOLDER ||--o{ SOURCE_ASSET : "contains"
    SOURCE_ASSET ||--o{ EXTRACTED_CHUNK : "produces"
    TOPIC ||--o{ EXTRACTED_CHUNK : "tags"

    WORKSPACE ||--o{ AI_CONVERSATION : "scopes"
    USER ||--o{ AI_CONVERSATION : "owns_or_starts"
    AI_CONVERSATION ||--o{ AI_MESSAGE : "contains"
    WORKSPACE ||--o{ GENERATED_MATERIAL : "stores"
    FOLDER ||--o{ GENERATED_MATERIAL : "groups"
    TOPIC ||--o{ GENERATED_MATERIAL : "covers"
    GENERATED_MATERIAL ||--o{ MATERIAL_VERSION : "tracks"
    GENERATED_MATERIAL ||--o{ SOURCE_CITATION : "cites"
    AI_MESSAGE ||--o{ SOURCE_CITATION : "cites"
    EXTRACTED_CHUNK ||--o{ SOURCE_CITATION : "grounds"

    TOPIC ||--o{ FLASHCARD : "linked_to"
    USER ||--o{ REVISION_SCHEDULE : "reviews"
    FLASHCARD ||--o{ REVISION_SCHEDULE : "scheduled_in"

    TOPIC ||--o{ QUESTION_BANK_ITEM : "categorizes"
    EXAM_PATTERN ||--o{ QUESTION_BANK_ITEM : "governs"
    USER ||--o{ EXAM_ATTEMPT : "takes"
    EXAM_PATTERN ||--o{ EXAM_ATTEMPT : "configures"
    EXAM_ATTEMPT ||--o{ ATTEMPT_RESPONSE : "records"
    QUESTION_BANK_ITEM ||--o{ ATTEMPT_RESPONSE : "answered_in"

    USER ||--o{ TOPIC_MASTERY : "tracks"
    TOPIC ||--o{ TOPIC_MASTERY : "measured_in"
    USER ||--o{ PREPARATION_SNAPSHOT : "computes"
    USER ||--o{ LEARNING_GOAL : "sets"
    LEARNING_GOAL ||--o{ GOAL_MILESTONE : "tracks"
    LEARNING_GOAL ||--o{ STUDY_PLAN_TASK : "schedules"
    TOPIC ||--o{ STUDY_PLAN_TASK : "targets"
    LEARNING_GOAL ||--o{ PLAN_ADJUSTMENT_PROPOSAL : "proposes"
    USER ||--o{ STUDY_TIMER_SESSION : "logs"
    TOPIC ||--o{ STUDY_TIMER_SESSION : "focused_on"
    USER ||--|| GAMIFICATION_PROFILE : "earns"

    GENERATED_MATERIAL ||--o{ COMMENT_THREAD : "discusses"
    COMMENT_THREAD ||--o{ COMMENT_MESSAGE : "has"
    WORKSPACE ||--o{ CHAT_MESSAGE : "streams"

    USER ||--o{ NOTIFICATION : "receives"
    USER ||--o{ REMINDER_RULE : "configures"
    REMINDER_RULE ||--o{ REMINDER_DELIVERY_LOG : "records"

    USER ||--o{ OFFLINE_SYNC_EVENT : "submits"
    OFFLINE_SYNC_EVENT ||--o| SYNC_CONFLICT_RECORD : "flags"

    USER ||--o{ CALENDAR_CONNECTION : "owns"
    CALENDAR_CONNECTION ||--o{ CALENDAR_SYNC_MAPPING : "maps"
    STUDY_PLAN_TASK ||--o| CALENDAR_SYNC_MAPPING : "synced_as"
```

---

## E. AI Architecture

### E.1 Logical AI Services

Rather than a single monolithic prompt, Gyaani's AI Orchestration layer defines **10 specialized logical services** behind a unified **AI Provider Abstraction**:

1. **Content Understanding & Summarization Service:** Segments extracted source text into logical syllabus topics, generating structured notes, topic-wise summaries, important definitions, and preserved key formulas in English or Hindi.
2. **Grounded Ask AI Service:** Performs hybrid retrieval (semantic vector + keyword) over authorized workspace chunks and synthesizes cited answers constrained strictly to retrieved context.
3. **AI Doubt Solver Service:** Handles multimodal student queries (typed text, uploaded images, handwritten questions, equations, diagrams), routing image/math inputs through vision/OCR normalization before producing step-by-step solutions, underlying concepts, calculations, simpler explanations, and similar practice suggestions.
4. **Quiz & Question Generation Service:** Generates MCQs, True/False, and Short Answer items (with expected answers/rubrics and post-answer explanations) tagged by topic, difficulty (`Easy`/`Medium`/`Hard`), and verified exam patterns—always tagged `ai_generated` and never `verified_pyq`. Also evaluates Short Answer responses using rubric-anchored, prompt-injection-hardened grading.
5. **Flashcard Generation Service:** Produces concise front/back active-recall flashcards mapped to topic IDs and source citations.
6. **Teaching Mode Controller:** Applies distinct pedagogical system policies and response schemas for the **5 finalized modes**:
   - *Explain Mode* (clear step-by-step conceptual clarity),
   - *Deep Learning Mode* (rigorous first-principles depth and edge cases),
   - *Socratic Mode* (guided questioning rather than immediate answer reveal),
   - *Exam Mode* (concise exam-oriented framing, marking-scheme focus, key takeaways),
   - *Quick Revision Mode* (high-yield bullet recall and formula/definition density).
7. **Personalized Recommendation Service:** Combines deterministic telemetry (quiz accuracy, topic coverage, revision recency, spaced-repetition due dates) with lightweight AI ranking/rationale to suggest "What to Revise Next."
8. **Adaptive Revision & Spaced-Repetition Service:** Schedules flashcard and weak-topic reviews deterministically (candidate algorithm: SM-2 or FSRS) and triggers targeted follow-up drills for wrong-answer remediation.
9. **Learning Performance Analysis Service:** Computes **deterministic** Preparation Scores (hidden behind neutral insufficient-data state below minimum threshold), detects weak concepts/topics, and identifies planner schedule/workload conflicts—without LLM score invention.
10. **Visual Learning Generation Service:** Outputs structured, machine-validated diagram/chart specifications (e.g., graph/node JSON or declarative diagram syntax) for all **9 finalized visual formats** (flowcharts, concept maps, mind maps, educational diagrams, timelines, process illustrations, step-by-step visual explanations, charts/graphs, labeled diagrams) so the frontend renders clean, accessible visuals and PDFs can embed them reliably.

### E.2 Grounding, Citations, Uncertainty & Provider Abstraction

- **Source Grounding & Citation Binding:** Every retrieved chunk carries `(source_asset_id, chunk_id, page_or_slide_or_timestamp, text_span)`. Prompts require structured output referencing real `chunk_id`s; post-processing strips or rejects invalid chunk IDs that do not exist in the retrieval set.
- **Uncertainty & Refusal Handling:** When retrieval confidence falls below threshold, OCR/handwriting confidence is low, or an exam pattern is uncertain/outdated, the AI service returns an explicit uncertainty/insufficiency notice or prompts the student for pattern confirmation rather than fabricating facts.
- **AI Provider Abstraction:** A unified internal interface (`generate_structured()`, `embed()`, `analyze_image()`, `grade_short_answer()`) decouples orchestration from specific model vendors. Each provider adapter declares capabilities, token limits, rate limits, and **contractual data-retention / no-training metadata** so privacy policies remain verifiable.

---

## F. Document Processing Architecture

### F.1 Multi-Input Ingestion Pipeline

1. **Multi-Document Batch Ingestion (`.pdf`, `.pptx`, `.docx`, pasted text):**
   - Validates magic bytes, file sizes, page/slide counts, and fair-use quotas prior to queueing.
   - Extracts reading-order text, headings, tables, and speaker notes using proposed parsers (`PyMuPDF`, `python-docx`, `python-pptx`).
   - Multiple documents uploaded together enter a shared ingestion batch inside the target workspace/folder.
2. **Scanned PDF & Image OCR:**
   - If PDF text extraction yields insufficient extractable characters per page, the page is rasterized (at bounded DPI to protect memory) and routed to the OCR adapter.
3. **Handwritten Hindi & English Recognition:**
   - Uploaded handwritten note images/PDFs and Doubt Solver handwriting images route to a vision/handwriting-capable OCR adapter supporting both **Devanagari (Hindi)** and **Latin (English)** scripts, including mixed Hindi-English (*Hinglish*) notes where supported by the chosen engine.
   - Extracts confidence metadata; low-confidence regions flag an editable warning in the UI (`MVP-006`, `MVP-010`) so students can fix misrecognized words.
4. **Formula & Diagram Extraction:**
   - Where technically supported by layout/vision parsers, inline/block equations are normalized into structured math notation (e.g., LaTeX candidate) and diagram bounding regions are tagged with captions/alt descriptions. *(Note: High-fidelity complex math/diagram extraction from dense scans is technically challenging and carries accuracy limits; see Section N.)*
5. **YouTube Transcript Processing:**
   - Enforces **one YouTube video link per chat** (`MVP-007`).
   - Queries accessible captions/transcripts via a legitimate, technically supported method; if unavailable/disabled, fails cleanly without promising universal processing.
   - Accessible transcripts are chunked with timestamps and indexed alongside uploaded documents in the same workspace so students can query YouTube + multi-document sources together.

### F.2 Chunking, Indexing, Source Preservation & Retries

- **Structure-Aware Chunking:** Preserves section headings, page/slide boundaries, or transcript timestamp windows, keeping formulas intact across chunk boundaries.
- **Embeddings & Indexing:** Chunks are stored in the relational store (`EXTRACTED_CHUNK`) and indexed into both full-text search (for exact technical terms/Hindi words) and vector embeddings (for semantic retrieval), scoped by `workspace_id` and `source_asset_id`.
- **Source Reference Preservation:** Because `GENERATED_MATERIAL` and `SOURCE_CITATION` reference `EXTRACTED_CHUNK` IDs (not raw uploaded binaries), **deleting an original uploaded binary preserves citations and Ask AI grounding**, while deleting an individual generated material leaves separately retained originals and shared source chunks intact (`MVP-041`).
- **Failures & Retries:** Transient provider timeouts/rate-limits retry with bounded exponential backoff and jitter; permanent failures (corrupt file, disabled YouTube captions, quota exceeded) mark the job `Failed` with an actionable user message and zero orphan index records.

---

## G. Collaboration Architecture

### G.1 Workspace Roles & Separate Comment Permissions

- **Role Matrix (`MVP-014`):**
  - **Owner:** Full control — invite/remove members, assign/change roles and comment permissions, rename/move/delete workspace/folders/materials, delete workspace.
  - **Editor:** Create, upload, rename, move, and edit authorized shared study materials, folders, and versioned notes.
  - **Viewer:** Read, study, search, and take practice quizzes on shared materials without editing.
- **Separate Comment Permissions:** Commenting (`can_comment`) is a distinct permission flag rather than a workspace role (e.g., a Viewer may be granted comment rights without edit rights). Supports threaded comments, nested replies, `@mentions`, and targeted notifications.

### G.2 Real-Time Editing, Conflict Resolution, Chat & AI Modes

- **Real-Time Co-Editing & Conflict Resolution:** Shared editable materials use conflict-free replicated state / operational transformation (CRDT/OT candidate) over WebSockets with server-persisted checkpoints into `MATERIAL_VERSION`. Concurrent edits merge deterministically without silent overwrites; offline-to-online edits on shared documents are blocked offline (`MVP-047`) to avoid unresolvable stale-branch overwrites.
- **Workspace Group Chat:** Dedicated workspace channel supporting persistent chat history, `@mentions`, and workspace-level muting controls.
- **Individual AI Mode vs. Group AI Mode:**
  - *Individual AI Mode:* Uses only the requesting student's permitted workspace sources + their private preference memory (if enabled) and personal performance context. Conversations remain private to that student.
  - *Group AI Mode:* Executes inside a shared workspace context visible to participating members. **Context assembly strictly excludes every member's private preference memory, Preparation Score, weak-topic profile, wrong-answer history, and personal planner data (`MEM-004`).**

---

## H. Offline and Synchronization Architecture

### H.1 Browser-Based Offline Persistence (Without PWA Installation)

- **Capability Boundary:** Gyaani excludes downloadable mobile apps and installable PWA packaging, **while allowing browser caching (IndexedDB + non-installable Service Worker if needed for reload survival)** so previously saved materials and flashcards remain accessible across connectivity loss and supported browser reloads (`MVP-029`).
- **Account-Scoped Cache Isolation:** Cached materials, flashcards, and pending mutations in IndexedDB are keyed by `user_id` and cleared cleanly on explicit user logout to protect shared devices.
- **Explicit Offline Restrictions:** Offline mode disables AI Doubt Solver, new AI study-kit generation, YouTube/file ingestion, and real-time shared workspace editing/chat (`MVP-047`).

### H.2 Queued Progress Updates, Reconnection & Conflict Safety

- **Queueable Offline Actions:** Flashcard spaced-repetition review ratings, offline study-timer sessions, and local bookmark toggles append immutable, timestamped, UUID-keyed events (`client_event_id`) to an IndexedDB **Sync Queue**.
- **Reconnection & Idempotent Replay:** Upon `online` event detection and valid session verification, the client replays queued events in chronological order to `/api/v1/sync/batch`. Server deduplicates by `client_event_id`.
- **Conflict Detection & Overwrite Prevention:**
  - Flashcard review logs and study-timer sessions merge append-only/chronologically by event timestamp without clobbering server-side quiz attempts.
  - Versioned document edits from another device/collaborator use server revision numbers (`expected_version`)—if stale, the server rejects blind overwrites and surfaces a manual merge/review prompt rather than silently overwriting newer data.

---

## I. External Integrations

| Integration | Purpose | Architecture & Guardrails |
| :--- | :--- | :--- |
| **Google Authentication** | User registration & sign-in (`AAR-001`) | OAuth 2.0 / OIDC flow; verifies Google identity token; links to `USER` account; candidate implementation may use Supabase Auth or direct backend OAuth. |
| **Google Calendar (Two-Way Sync)** | Sync study sessions, revision schedules, exam dates, deadlines | Explicit incremental OAuth consent for calendar scope; stores encrypted refresh tokens; uses `CALENDAR_SYNC_MAPPING` (`calendar_connection_id`, `external_event_id`, `etag`, `local_version`, `idempotency_key`, `sync_state`) with unique `(calendar_connection_id, idempotency_key)` and student-controlled event selection (detailed in Section I.1). |
| **Email Notifications** | Optional alerts, reminders, password resets | Provider-agnostic SMTP/API adapter with per-user opt-in/disable controls and unsubscribe links; respects pause/mute settings. |
| **AI Inference, OCR & Handwriting** | Generation, Doubt Solver, grading, OCR, HWR, embeddings | Adapter layer supporting free/open-source or hosted API providers; enforces per-user fair-use quotas, timeout fallbacks, and separate privacy/retention verification before provider selection. |
| **File Storage** | Private original uploads & generated PDF packs | S3-compatible private object storage (or local filesystem abstraction in dev) accessed exclusively via backend-generated short-lived signed URLs after ownership/RBAC checks. |
| **YouTube Transcript Access** | Extract transcripts for 1 link per chat | Legitimate transcript-access client/library with rate-limit handling and graceful failure when captions are unavailable. |

### I.1 Two-Way Google Calendar Synchronization Mechanics

Because two-way external calendar synchronization involves inherently distributed state, Gyaani does **not** promise perfect automatic reconciliation in all edge cases. Instead, synchronization follows deterministic safeguards:

1. **Duplicate Prevention & Idempotency:** Every outbound event stores a deterministic `idempotency_key` (derived from `local_entity_id` and user/connection ID) in `CALENDAR_SYNC_MAPPING`—enforced by a uniqueness constraint on `(calendar_connection_id, idempotency_key)`—and in Google Calendar extended properties. Before creating a new remote event on retry, the sync worker checks existing mappings and remote extended properties to avoid duplicate calendar entries.
2. **Concurrent Modification Conflict Handling:** `CALENDAR_SYNC_MAPPING` tracks both Google's `etag` and Gyaani's `local_version`/`last_synced_at`. If an event is modified in both Gyaani and Google Calendar between sync cycles, the worker transitions `sync_state` to `conflict` instead of blindly overwriting either copy.
3. **User-Controlled Conflict Resolution:** When `sync_state = conflict` (or when an inbound Google Calendar change clashes with an existing study block), Gyaani notifies the student and lets them explicitly choose: *Keep Gyaani Version*, *Apply Google Calendar Version*, or *Edit Manually*.
4. **Event Deletion Propagation:**
   - *Outbound:* Removing or disabling sync for an event in Gyaani issues a remote delete using `external_event_id` (ignoring `404`/`410` if already deleted remotely) and marks the mapping `deleted`.
   - *Inbound:* When Google Calendar delta sync returns `status = cancelled` for a mapped `external_event_id`, Gyaani marks the local mapping deleted and updates or flags the linked study-plan task for student confirmation rather than silently erasing unrelated learning history.
5. **Timezones & Recurring Events:** Events persist canonical UTC timestamps alongside explicit IANA timezone identifiers (user profile timezone and event timezone) to prevent Daylight Saving Time or travel-offset drift. Recurring reminder/study series map parent series IDs separately from single-instance exceptions, prompting manual review if complex external recurrence edits cannot map cleanly to planner rules.
6. **Retry & Failure Handling:** Transient `429`/`5xx` API errors retry with bounded exponential backoff and jitter; expired `syncToken` responses (`410 Gone`) trigger a bounded time-window re-sync; revoked OAuth tokens (`401`/`invalid_grant`) pause sync cleanly (`connection_status = revoked`) and notify the student to re-authorize.

---

## J. Security and Privacy Architecture

1. **Authentication & Session Security:** Short-lived access tokens, secure HTTP-only refresh rotation, password hashing via modern KDF (Argon2/bcrypt), and strict session revocation on logout or account deletion.
2. **Role-Based & Resource-Level Authorization:** Every endpoint validates `user_id` ownership (personal resources) or `WORKSPACE_MEMBER` role + `can_comment` permission (shared resources). Global search queries push permission predicates directly into database/search queries so unauthorized documents never reach application memory.
3. **Personalization & Workspace Isolation:** `USER_PREFERENCE` (including preference memory) and `PREPARATION_SNAPSHOT` / `TOPIC_MASTERY` tables are never joined into shared workspace views or Group AI prompt builders (`MEM-004`).
4. **Encryption & File Security:** HTTPS/TLS 1.2+ in transit; encryption at rest for DB, object storage, and OAuth/Calendar tokens; magic-byte MIME validation, file-size caps, and XSS/HTML sanitization on editable notes, chat, and comments.
5. **Granular Deletion Architecture:**
   - *Retain Original Toggle:* If "Do not retain original file" is selected, worker deletes raw binary from object storage immediately after text extraction completes.
   - *Delete Individual Generated Material:* Soft-deletes/purges ONLY that `GENERATED_MATERIAL`, its `MATERIAL_VERSION` rows, and its dedicated material-level citations/indexes—**never** auto-deleting separately retained `SOURCE_ASSET` binaries, `EXTRACTED_CHUNK` rows used by other materials, or unrelated workspace items.
   - *Delete Account:* Revokes OAuth/Calendar tokens, purges active user records, personal workspaces, private files, memory, and search/vector entries immediately/near-immediately; infrastructure backups and raw-payload-free operational logs expire on scheduled lifecycle rotation (exact periods unresolved in `MVP-UNR-15`).
6. **AI Provider Privacy & Auditability:** Separate evaluation of **no-training** vs. **data-retention** policies before provider selection; never promise zero-data-retention unless contractually verified; automated pre-commit secret scanning and audit logs for permission changes, logins, and deletions.
7. **Younger Student Privacy & Age-Appropriate Guardrails (Unresolved Scope — `TU-OQ-06`):**
   - *Age-Appropriate Onboarding & Privacy Notices:* Onboarding and privacy surfaces should support clear, readable, plain-language explanations accessible to school learners (including younger students in Classes 6–8, as well as Classes 9–12).
   - *Guardian Consent Hooks (Unresolved Policy):* The `USER` / `USER_PREFERENCE` data model reserves optional age-band and guardian-consent status metadata hooks so age-gating or parental/guardian consent workflows can be enforced if required by final policy/legal review (`TU-OQ-06`), without inventing a finalized legal or consent policy here.
   - *Enhanced Default Protection for Minors:* Younger student accounts retain strict private-by-default workspaces, default hidden/opt-out public leaderboard visibility (`MVP-046`), zero model training on student content without explicit valid consent, minimal personal data collection, and workspace muting/moderation safeguards (`MVP-045`, `MVP-UNR-05`).
   - *Secure Account & Data Handling:* All student credentials, sessions, and OAuth tokens follow the same strict encryption, RBAC isolation, and granular deletion guarantees regardless of age cohort.

---

## K. Deployment Architecture

To respect the **Windows 11, 8 GB RAM, 512 GB SSD** development machine constraint and free-first cost model, deployment separates lightweight local execution from scalable production hosting without requiring paid-only lock-in:

| Environment / Layer | Architecture & Free / Open-Source Options (Pending Task 1.8) | Limitations / Trade-offs |
| :--- | :--- | :--- |
| **Local Development** | Backend API + Frontend dev server + lightweight worker running locally on Windows 11 (8 GB RAM); local lightweight DB (e.g., SQLite or single local Postgres instance) + local folder mock for object storage; remote/free-tier API or mock adapters for LLM/OCR/HWR (no large local models). | Cannot benchmark full production concurrency or multi-worker Redis/Postgres throughput locally without cloud staging. |
| **Testing / Staging** | Automated CI test suite (unit, deterministic scoring, RBAC/isolation, adversarial prompt/security tests) + low-cost/free-tier cloud staging mirroring production topology. | Free-tier staging instances may sleep on idle or restrict background worker concurrency. |
| **Production Web & API** | **Frontend:** Static CDN hosting (e.g., Cloudflare Pages, Vercel, Netlify free tiers). **Backend & Workers:** Containerized modular monolith + worker processes on free/low-cost PaaS or VPS (e.g., Render, Fly.io, Railway, or self-managed Linux VPS). | Free-tier PaaS services often enforce cold starts, RAM caps (512 MB–1 GB), and limited WebSocket/worker uptime. |
| **Database & File Storage** | **Database:** Managed PostgreSQL free/starter tier (e.g., Supabase, Neon) or self-hosted PostgreSQL + vector extension. **Object Storage:** Cloudflare R2 / Backblaze B2 / Supabase Storage free tiers or MinIO (open-source). | Free-tier DB/storage quotas cap active row counts, egress, and vector index RAM; backups on free tiers may have short retention or manual triggers. |
| **Monitoring, Logging & Backups** | Open-source observability/structured JSON logs (e.g., OpenTelemetry + Grafana/Loki or free-tier Sentry/Axiom) + automated scheduled encrypted DB snapshots. | Diagnostic logs must strip document payloads and PII; free-tier log retention is typically brief. |

---

## L. Key Data Flows

### L.1 User Authentication Flow

```mermaid
sequenceDiagram
    actor Student
    participant UI as Web Frontend
    participant API as Backend API
    participant Auth as Auth Provider (Google / Email)
    participant DB as Primary Database

    Student->>UI: Select Google Login or Email/Password
    alt Google OAuth
        UI->>Auth: Redirect with PKCE OAuth Request
        Auth-->>UI: Authorization Code
        UI->>API: POST /auth/oauth/callback (code)
        API->>Auth: Exchange Code & Verify ID Token
    else Email and Password
        UI->>API: POST /auth/login (email, password)
        API->>Auth: Verify Credentials / Password Hash
    end
    Auth-->>API: Verified Identity (sub, email)
    API->>DB: Upsert USER & Load USER_PREFERENCE
    DB-->>API: User Profile, Theme, Language & Memory Settings
    API-->>UI: Issue Session Tokens + Hydrated Preferences
```

### L.2 Document Upload to AI-Generated Study Material

```mermaid
sequenceDiagram
    actor Student
    participant UI as Web Frontend
    participant API as Backend API
    participant Store as Object Storage
    participant Queue as Job Queue
    participant Worker as Ingestion & AI Worker
    participant AI as OCR / HWR / LLM Provider
    participant DB as DB & Search Index

    Student->>UI: Select Files / Notes + Retention Choice + Output Lang
    UI->>API: POST /materials/ingest (metadata + files)
    API->>API: Validate MIME, Size & Fair-Use Quota
    API->>Store: Store Original Files (temporary or retained)
    API->>DB: Create SOURCE_ASSET & Processing Job (Queued)
    API->>Queue: Enqueue Ingestion Task
    API-->>UI: 202 Accepted (job_id)

    Queue->>Worker: Dispatch Job
    Worker->>DB: Update Status (Extracting)
    alt Extractable Text (PDF/PPTX/DOCX/Text)
        Worker->>Worker: Parse Text, Formulas & Structure
    else Scanned PDF / Image / Handwriting
        Worker->>AI: Run OCR / Handwriting Recognition
        AI-->>Worker: Extracted Text + Confidence Scores
    end
    Worker->>DB: Persist EXTRACTED_CHUNK & Vector/FTS Index
    opt Retain Original = False
        Worker->>Store: Delete Original Binary Immediately
    end
    Worker->>DB: Update Status (Generating)
    Worker->>AI: Generate Summary, Notes, Definitions, Formulas, Flashcards
    AI-->>Worker: Grounded Outputs + Chunk Citations
    Worker->>DB: Save GENERATED_MATERIAL + VERSION + SOURCE_CITATION (Completed)
    Worker-->>UI: Notify Job Completed (WebSocket / Poll)
```

### L.3 Grounded Ask AI Flow

```mermaid
sequenceDiagram
    actor Student
    participant UI as Web Frontend
    participant API as Backend API
    participant DB as DB & Vector/FTS Index
    participant AI as AI Orchestrator & LLM

    Student->>UI: Ask Question in Workspace (Select Teaching Mode)
    UI->>API: POST /ai/ask (workspace_id, mode, question)
    API->>DB: Verify User Role & Permitted Workspace Sources
    alt Individual AI Mode
        API->>DB: Load User Preference Memory (if enabled)
    else Group AI Mode
        API->>API: Exclude All Private User Memory & Analytics
    end
    API->>DB: Hybrid Search Top-K EXTRACTED_CHUNK (scoped by permissions)
    DB-->>API: Ranked Chunks + Source Metadata
    alt Insufficient Context Found
        API-->>UI: Disclose Answer Not Found in Provided Material
    else Context Available
        API->>AI: Prompt with Teaching Mode + Chunks + Valid chunk_ids
        AI-->>API: Answer + Cited chunk_ids
        API->>API: Validate Citations Against Retrieved chunk_ids
        API->>DB: Persist AI_MESSAGE & SOURCE_CITATION
        API-->>UI: Grounded Answer with Clickable Source References
    end
```

### L.4 AI Doubt Solver Flow

```mermaid
sequenceDiagram
    actor Student
    participant UI as Web Frontend
    participant API as Backend API
    participant OCR as Vision / Math OCR
    participant DB as DB & Workspace Index
    participant AI as Doubt Solver LLM

    Student->>UI: Submit Doubt (Text / Image / Handwriting / Equation / Diagram)
    UI->>API: POST /doubt-solver/solve
    API->>API: Check Fair-Use Quota & Workspace Permissions
    opt Image or Handwritten Input
        API->>OCR: Extract Text, Equations & Diagram Structure
        OCR-->>API: Normalized Problem + Confidence Score
    end
    alt Low OCR Confidence or Ambiguous Input
        API-->>UI: Uncertainty Warning + Prompt Student to Clarify/Edit
    else Sufficient Problem Context
        API->>DB: Retrieve Related Workspace EXTRACTED_CHUNK (optional grounding)
        API->>AI: Request Step-by-Step Solution, Concepts, Calcs, Simpler View & Practice
        AI-->>API: Structured Multimodal Solution + Citations
        API->>DB: Save Doubt Interaction & Citations
        API-->>UI: Render Solution, Underlying Concepts & Similar Practice
    end
```

### L.5 Adaptive Revision Flow

```mermaid
sequenceDiagram
    actor Student
    participant UI as Web Frontend
    participant API as Backend API
    participant Engine as Deterministic Analytics & SR Engine
    participant DB as Primary Database

    Student->>UI: Complete Quiz / Exam / Flashcard Review
    UI->>API: POST /attempts/submit (answers or recall_rating)
    API->>Engine: Grade Deterministically (or Rubric AI for Short Answer)
    Engine->>DB: Record ATTEMPT_RESPONSE & Update REVISION_SCHEDULE
    Engine->>Engine: Recompute TOPIC_MASTERY & Weak Concepts
    alt Below Minimum Assessment Threshold
        Engine->>DB: Keep PREPARATION_SNAPSHOT in Insufficient-Data State
    else Threshold Met
        Engine->>DB: Update Deterministic Preparation Score
    end
    Engine->>Engine: Rank Next Revisions (Score + Coverage + History + Due Dates)
    Engine->>DB: Check Goal Conflicts & Generate Plan Adjustment Proposal
    API-->>UI: Return 5-Part Feedback, Updated Recommendations & Approval Prompt
```

### L.6 Real-Time Collaboration Flow

```mermaid
sequenceDiagram
    actor EditorA as Editor A
    actor ViewerB as Viewer B (with Comment Perm)
    participant GW as WebSocket Gateway
    participant Broker as Pub/Sub Broker
    participant DB as Primary Database

    EditorA->>GW: Connect WebSocket (workspace_id, token)
    GW->>DB: Verify Membership & Role (Editor)
    ViewerB->>GW: Connect WebSocket (workspace_id, token)
    GW->>DB: Verify Membership & Role (Viewer + can_comment)

    EditorA->>GW: Send CRDT/OT Edit Delta on Note
    GW->>GW: Verify Editor Permission
    GW->>Broker: Broadcast Edit Delta to Workspace Channel
    Broker-->>GW: Deliver to Connected Members
    GW-->>ViewerB: Render Live Note Update
    GW->>DB: Checkpoint MATERIAL_VERSION Periodically

    ViewerB->>GW: Post Threaded Comment with @EditorA
    GW->>GW: Verify can_comment Permission
    GW->>DB: Save COMMENT_MESSAGE & NOTIFICATION
    GW->>Broker: Broadcast Comment & Mention Alert
    Broker-->>EditorA: Live Comment & Notification Badge
```

### L.7 Offline Synchronization Flow

```mermaid
sequenceDiagram
    actor Student
    participant UI as Web App (IndexedDB)
    participant API as Backend Sync API
    participant DB as Primary Database

    Note over Student,UI: Device Loses Internet Connectivity
    Student->>UI: Study Saved Materials & Rate Flashcards Offline
    UI->>UI: Read Cached Materials from IndexedDB (survives reload)
    UI->>UI: Append Flashcard/Timer Events to Sync Queue (client_event_id)
    UI-->>Student: Show Offline Status (AI & Live Collab Disabled)

    Note over Student,DB: Connectivity Restored
    UI->>API: POST /sync/batch (queued events + auth token)
    API->>DB: Deduplicate by client_event_id & Verify Ownership
    alt Non-Conflicting Progress Events (Flashcards / Timer)
        API->>DB: Apply Chronologically & Update SR / Focus Logs
        API-->>UI: Sync Acknowledged (Clear Applied Queue Items)
    else Stale Version Conflict on Editable Item
        API-->>UI: Return Conflict State (Preserve Server & Local Versions for Review)
    end
```

### L.8 Google Calendar Two-Way Synchronization Flow

```mermaid
sequenceDiagram
    actor Student
    participant UI as Web Frontend
    participant API as Backend Sync Service
    participant DB as Primary Database
    participant GCal as Google Calendar API

    Student->>UI: Enable Sync & Select Event Types (Study/Revision/Exam/Deadlines)
    UI->>API: Initiate Explicit Google Calendar OAuth Consent
    API->>GCal: Exchange Auth Code for Encrypted Refresh Token
    API->>DB: Save CALENDAR_CONNECTION (owner_user_id, timezone, scopes)

    Note over API,GCal: Outbound Sync with Idempotency & Deletion Propagation
    API->>DB: Read Pending Creates, Updates & Deletions (idempotency_key)
    API->>GCal: Create / Update / Delete Events (with etag & UTC+IANA TZ)
    alt Transient Error (429 / 5xx)
        API->>API: Retry with Bounded Exponential Backoff
    else Success
        GCal-->>API: Return external_event_id & new etag
        API->>DB: Update CALENDAR_SYNC_MAPPING (sync_state = synced)
    end

    Note over API,GCal: Inbound Delta Sync & Conflict Detection
    API->>GCal: Fetch Incremental Changes via syncToken
    alt Token Expired (410 Gone)
        API->>GCal: Perform Bounded Window Re-Sync & Refresh syncToken
    else Delta Events Received
        GCal-->>API: Modified / Cancelled Remote Events (etag, status)
        API->>DB: Compare Remote etag vs. Local Version
        alt Concurrent Modification Detected
            API->>DB: Mark sync_state = conflict (Preserve Both Versions)
            API-->>UI: Prompt Student to Choose (Keep Gyaani / Keep Calendar / Edit)
        else Clean Update or Remote Cancellation
            API->>DB: Update Mapping or Propose Planner Adjustment for Approval
            API-->>UI: Notify Student of Synced Changes / Proposals
        end
    end
```

---

## M. Scalability and Reliability

- **Background Jobs:** Offloading parsing, OCR, handwriting recognition, LLM generation, PDF rendering, and email/calendar sync to decoupled workers keeps API latency predictable and prevents HTTP timeouts.
- **Caching:** Multi-layer caching for extracted text (reused across `EN`/`HI` outputs and new quizzes without re-parsing files), deterministic analytics snapshots, Question Bank metadata, and frequent Doubt Solver/search queries.
- **Rate Limiting & Fair-Use Enforcement:** Per-user and per-IP token-bucket rate limits on auth, uploads, OCR/HWR pages, AI chats, Doubt Solver images, and Group AI messages protect free-tier budgets before invoking paid APIs.
- **Retry Handling & Circuit Breakers:** Exponential backoff with jitter for transient AI/OCR/Calendar failures; circuit breakers fail fast and surface clear retry UX when an upstream AI provider degrades.
- **Failure Isolation:** Worker queues separate heavy OCR/PDF-export jobs from interactive Ask AI/Doubt Solver calls so a large batch upload never starves real-time chat or quiz grading.
- **Database Optimization:** Composite indexes on `(workspace_id, folder_id)`, `(user_id, next_review_at)`, `(exam_id, subject, topic, difficulty, provenance)`, and pagination/cursor queries on logs, version history, and Question Banks.
- **AI Inference Cost Control:** Hybrid retrieval limits prompt context size; prompt caching/deduplication avoids regenerating identical summaries; rubric-backed short-answer grading uses compact, single-turn structured prompts; and smaller/cheaper models handle routing/classification while stronger models handle complex Doubt Solver reasoning.
- **Modular Scaling:** The Modular Monolith scales horizontally behind a stateless load balancer (shared DB, object storage, and Pub/Sub), while heavy workers scale independently by queue depth—with clean code boundaries allowing future extraction of AI Orchestration or Real-Time Sync if needed.

---

## N. Architecture Decisions and Open Questions

### N.1 Confirmed Product Decisions (Locked by Authoritative Docs)

- **Day-One Launch Gate:** All finalized requirements (`MVP-001`–`MVP-053`, `MEM-001`–`MEM-005`) must be production-ready before public launch; development proceeds incrementally internally.
- **Languages:** **English and Hindi** finalized for Day One with independent input/output selection (`EN`/`HI`), canonical term/formula preservation, and Hindi/English content & handwriting recognition.
- **Five Teaching Modes:** Explain Mode, Deep Learning Mode, Socratic Mode, Exam Mode, Quick Revision Mode.
- **Collaboration & Roles:** Personal & Shared workspaces; **Owner, Editor, Viewer** roles; comments as separate permissions (threaded comments, replies, `@mentions`); real-time editing, workspace chat, Individual & Group AI modes.
- **Personalization Memory Privacy:** Cross-workspace automatic preference memory with review/edit/reset/disable controls, strictly isolated from shared workspace members and Group AI.
- **Exam Practice & Provenance:** Full-length mock exams, timed exams, verified PYQs (strictly separated and never mislabeled as AI-generated), student-created questions, pattern-dependent formats (School, College, JEE/NEET, UPSC, GATE, CAT), confirmation prompt when exam pattern is uncertain/outdated, 5-part wrong-answer feedback.
- **Deterministic Analytics:** Preparation Score computed deterministically, hidden behind neutral insufficient-data state until threshold met, no exam guarantee claims.
- **PWA & Mobile Scope:**
  - **PWA installation is excluded from the initial release.**
  - **Browser caching and service workers are permitted for offline access** (keeping previously saved materials and flashcards accessible offline with safe reconnect synchronization).
  - **PWA installation or a dedicated mobile application may be considered in a future phase.**
  - *(Audio features, voice interaction, and text-to-speech remain excluded from the initial release; finalized Day-One offline requirements remain unchanged.)*
- **Free Access, Branding & Dev Environment:** Free for students with fair-use limits; partially open-source; official palette (`#F3EDDA`, `#171717`, `#F25623`, `#4D4D4D`) + Light/Dark/High-Contrast modes; Windows 11 / 8 GB RAM / 512 GB SSD dev constraint.

### N.2 Proposed Architecture Decisions (Pending Task 1.8 / Engineering Sign-Off)

- **Modular Monolith + Separate Worker Pool:** Avoids microservice complexity while isolating ingestion, AI, collaboration, and analytics modules.
- **Browser Offline Cache via IndexedDB (+ Non-Installable Service Worker if Required for Reloads) + Idempotent Sync Queue:** Satisfies Day-One offline access without violating the no-PWA exclusion.
- **AI Provider Adapter + Hybrid Vector/FTS Retrieval + Server-Validated Chunk Citations:** Enforces grounding and avoids single-vendor lock-in.
- **CRDT/OT Co-Editing with Periodic Version Snapshots:** Supports real-time collaboration and version restore without silent overwrites.

### N.3 Technology Choices Pending Task 1.8

- **Frontend Framework & State/Editor Libraries:** React + Vite proposed; CRDT/OT library, diagram/chart renderer (for the 9 visual formats), and offline storage wrapper pending selection.
- **Backend Framework & Worker/Broker Stack:** Python + FastAPI proposed; task queue and WebSocket Pub/Sub broker (e.g., Redis/Valkey vs. DB-backed queue) pending selection.
- **Database, Vector Search & Local Dev DB:** PostgreSQL proposed for production (plus vector/FTS extension vs. external vector store); local 8 GB RAM dev DB option pending selection.
- **Document, OCR, Handwriting & PDF Export Engines:** `PyMuPDF`, `python-docx`, `python-pptx` proposed for digital files; OCR/handwriting engine (especially Devanagari + math equations) and bilingual+math+visual PDF export library pending prototyping.
- **Auth & Hosting Providers:** Supabase Auth candidate vs. backend OAuth/JWT; object storage, email provider, and free/low-cost cloud hosting choices pending evaluation.

### N.4 Unresolved Product & Technical Questions (Carried Forward)

- **`MVP-UNR-02` / `MVP-UNR-03`:** Exact AI, embedding, OCR, and handwriting provider selection balancing Devanagari/math accuracy, free/low-cost quotas, and **separate contractual data-retention vs. model-training terms**.
- **`MVP-UNR-04`:** Legacy `.ppt` / `.doc` compatibility and exact supported plain-text extensions.
- **`MVP-UNR-05`:** Workspace invite mechanics, max member limits, and chat/comment moderation tooling.
- **`MVP-UNR-07`:** Initial PYQ, exam pattern, and syllabus catalog list plus verification/curation pipeline.
- **`MVP-UNR-08`:** Whether full UI chrome navigation is localized into Hindi on Day One alongside finalized English/Hindi study features.
- **`MVP-UNR-09`:** Exact Preparation Score weighting formula, minimum assessment threshold, active-timer idle rules, SM-2 vs. FSRS choice, anti-guessing XP heuristics, and material-deletion analytics behavior.
- **`MVP-UNR-15`:** Exact numerical fair-use limits (file size, OCR pages, daily AI/Doubt Solver queries) and exact retention/expiration durations for processing metadata, operational logs, and backups.
- **`TU-OQ-06` (Younger Student Privacy & Guardian Consent):** Age-appropriate UX, plain-language privacy notice readability, and applicable guardian-consent or age-gating requirements for younger school students (e.g., Classes 6–8).
- **`TU-OQ-08` (Goal-Based Personalization Granularity):** Initial supported goal types (daily time/question targets, target exam/test dates, syllabus completion) and how missed daily goals adjust planner recommendations without causing student burnout.
- **`TU-OQ-10` (Validation Cohort Recruitment & Success Thresholds):** How V1–V3 student participants will be recruited across Classes 6–12, UG/PG, and competitive exams, and what qualitative/quantitative signals will gate expansion into Phase V4.

### N.5 Honest Technical Risks & Costly/Difficult Features

1. **Handwritten Hindi/English & Math/Diagram Recognition:** Mixed-script handwriting and complex multi-line equations/diagrams frequently produce OCR errors; mitigating hallucinations requires confidence gating, manual editability, and costly vision-capable APIs.
2. **Real-Time Co-Editing + Two-Way Google Calendar Sync:** Both introduce non-trivial distributed state, conflict handling, and Google OAuth app verification overhead on an early-stage free-tier budget.
3. **Bilingual Devanagari + LaTeX Math + 9 Visual Formats in PDF Export:** Generating crisp, accessible PDFs combining Devanagari conjuncts, mathematical formulas, and rendered diagrams reliably without heavy headless-browser RAM spikes requires early prototyping.
4. **Free-Tier Unit Economics:** Day-One OCR, handwriting recognition, mock exam generation, multimodal Doubt Solver, and Group AI can rapidly exhaust free API quotas unless fair-use limits, aggressive chunk/text caching, and tiered model routing are enforced from Day One.
