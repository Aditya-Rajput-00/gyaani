# Database Schema and Relationships: Gyaani (ज्ञानी)

**Tagline:** *Learn Smarter. Remember Better.*

---

## 1. Document Information

| Attribute | Value |
| :--- | :--- |
| **Product Name** | Gyaani (ज्ञानी) |
| **Document Title** | Logical Database Schema and Relationships Specification — Phase 1, Task 1.6 |
| **Roadmap Phase** | Phase 1: Product Planning & Architecture (14-Phase Project Roadmap) |
| **Version** | `0.1.2` (Approved — Awaiting Git Commit/Push) |
| **Status** | Approved — Awaiting Git Commit/Push |
| **Last Updated** | 2026-12-15 |
| **Technology Boundary** | **Technology-Neutral Logical Model** (Database, vector/search, queue, and ORM selection deferred to Task 1.8) |

### 1.1 Document Purpose

This document defines Gyaani's complete, production-ready, technology-neutral **logical database schema and entity-relationship architecture**. Every entity, relationship, ownership boundary, versioning rule, lifecycle behavior, integrity constraint, and indexing requirement is derived directly from Gyaani's approved product, scope, system architecture, and communication specifications.

### 1.2 Scope

This specification covers:
- **13 logical data domains** encompassing **70 logical entities** required for all finalized Day-One capabilities (`MVP-001`–`MVP-053`, `MEM-001`–`MEM-005`).
- Strict separation between **workspace-owned collaborative content** and **user-owned private analytics, assessment history, and preference memory**.
- Two-tier **canonical topic identity** supporting cross-workspace personal mastery aggregation without cross-workspace data leakage.
- Differentiated **versioning strategies** across generated materials, flashcards, quizzes/questions, exam attempts, and collaborative editing checkpoints.
- Complete **data lifecycle and deletion semantics** protecting shared source data and personal privacy.
- **Database-enforceable integrity constraints** separated cleanly from **application-level authorization checks**.
- Logical **indexing and query patterns** for high-volume entities.

All **70 logical entities** required across the **13 domains** are documented in full below without omitting any domain requirement.

### 1.3 Authoritative Source Documents

| Source Document | Version / State | Role in Schema Design |
| :--- | :--- | :--- |
| [PRD.md](file:///d:/Project/gyaani/PRD.md) | `v0.2.0` | Baseline functional (`FR`), AI (`AIR`), language (`LR`), analytics (`APR`), auth (`AAR`), privacy (`PDR`), and NFR requirements; `OQ-01`–`OQ-14`. |
| [TARGET_USERS_AND_PROBLEMS.md](file:///d:/Project/gyaani/TARGET_USERS_AND_PROBLEMS.md) | Initial approved version | Student segments, 3-mode syllabus handling, 5-part wrong-answer feedback loop, `TU-OQ-01`–`TU-OQ-10`. |
| [MVP_SCOPE.md](file:///d:/Project/gyaani/MVP_SCOPE.md) | `v0.1.4` | Authoritative Day-One scope (`MVP-001`–`MVP-053`, `MEM-001`–`MEM-005`), Day-One Launch Gate, deletion rules, `MVP-UNR-02`–`MVP-UNR-15`. |
| [SYSTEM_ARCHITECTURE.md](file:///d:/Project/gyaani/SYSTEM_ARCHITECTURE.md) | `v0.1.2` | Modular Monolith + async workers topology, initial Section D entity model, two-way Google Calendar safeguards, younger-student hooks. |
| [FRONTEND_BACKEND_AI_COMMUNICATION.md](file:///d:/Project/gyaani/FRONTEND_BACKEND_AI_COMMUNICATION.md) | `v0.1.1` | REST/JSON resource boundaries, OAuth PKCE/refresh rotation (`token_family_id`), RBAC + `can_comment`, Study Kits vs. Materials, Doubt Solver, `202` jobs, PDF exports, WS events/polling, offline `client_event_id` sync. |
| [PROJECT_CONTEXT.md](file:///d:/Project/gyaani/PROJECT_CONTEXT.md) | Updated `2026-12-15` | Living synthesis of confirmed vs. pending decisions. |
| [PROJECT_ROADMAP.md](file:///d:/Project/gyaani/PROJECT_ROADMAP.md) | Updated `2026-12-15` | Phase 1 task status tracking. |
| [CURRENT_TASK.md](file:///d:/Project/gyaani/CURRENT_TASK.md) | Updated `2026-12-15` | Task 1.6 scope and deferred technology boundary. |
| [DECISIONS.md](file:///d:/Project/gyaani/DECISIONS.md) | Updated `2026-12-15` | Approved vs. pending architectural and technology register. |

### 1.4 Decision Classification Taxonomy

Throughout this document, statements are explicitly classified as:
- **Confirmed Requirement:** Finalized in `PRD.md`, `TARGET_USERS_AND_PROBLEMS.md`, `MVP_SCOPE.md`, `SYSTEM_ARCHITECTURE.md`, or `FRONTEND_BACKEND_AI_COMMUNICATION.md`.
- **Approved Task 1.6 Decisions:** The shared-workspace attribution and account-deletion policy (Sec. 8.3), canonical topic identity and private cross-workspace mastery (Sec. 6), and lightweight flashcard revision history (Sec. 7) have passed independent technical review and are approved; their Git commit/push remains pending.
- **Unresolved Decision:** Open product, legal, algorithmic, or infrastructure question preserved from upstream specs (`OQ-*`, `TU-OQ-*`, `MVP-UNR-*`) or deferred to Task 1.8.

### 1.5 Technology-Neutral Boundary

PostgreSQL has been identified as the preferred primary relational database direction for **Task 1.8**. However, **Task 1.6 remains strictly technology-neutral**:
- No database engine (PostgreSQL, SQLite, MongoDB, etc.), vector database vendor, search engine, or queue/Pub/Sub broker is locked in here.
- No engine-specific DDL, SQL `CREATE TABLE` statements, vendor-specific data types, physical index syntax, ORM models, or migration scripts appear in this document.
- Attributes use vendor-neutral logical types: `Opaque Identifier`, `Text`, `Structured Text`, `Boolean`, `Integer`, `Decimal`, `Timestamp (UTC)`, `Date`, `Enum`, and `Structured Document`.

---

## 2. Conceptual Database Architecture

### 2.1 Overview of the 13 Logical Domains

Gyaani's persistent data model is partitioned into **13 logical domains** aligned with the Modular Monolith service boundaries in `SYSTEM_ARCHITECTURE.md` (Sec. A.1, C.1):

1. **Identity, Authentication & Sessions (3 entities):** Manages student accounts (`USER`), Google OAuth and Email/Password credentials (`AUTH_IDENTITY`), and refresh-token rotation families with reuse detection (`AUTH_TOKEN_FAMILY`).
2. **User Preferences & Private Preference Memory (2 entities):** Separates account UI/accessibility/language/dashboard settings (`USER_PREFERENCE`) from inspectable, editable, resettable automatic preference memory items (`USER_MEMORY_ENTRY`).
3. **Workspaces, Memberships, Invitations & Folder Hierarchy (4 entities):** Models personal and shared study workspaces (`WORKSPACE`), role and independent comment permissions (`WORKSPACE_MEMBER`), pending invites (`WORKSPACE_INVITATION`), and nested folders (`FOLDER`).
4. **Syllabus & Curriculum Taxonomy (6 entities):** Implements a two-tier taxonomy pairing global curated templates (`EXAM_CURRICULUM_TEMPLATE`, `CANONICAL_TOPIC`) with workspace-specific syllabi (`SYLLABUS` -> `SUBJECT` -> `CHAPTER` -> `TOPIC`).
5. **Source Assets, Extracted Chunks & Index References (3 entities):** Tracks uploaded documents, handwritten/doubt images, pasted notes, and YouTube transcript references (`SOURCE_ASSET`), normalized location-tagged chunks (`EXTRACTED_CHUNK`), and vector/full-text synchronization state (`INDEX_SYNC_RECORD`).
6. **Study Kits, Editable Materials, Version History & Citations (6 entities):** Separates compiled generation bundles (`STUDY_KIT`) from individually editable artifacts (`GENERATED_MATERIAL`), protects shared source lineage (`STUDY_KIT_SOURCE`, `MATERIAL_SOURCE_ASSET`), persists immutable snapshots (`MATERIAL_VERSION`), and anchors every claim to verified chunks (`SOURCE_CITATION`).
7. **AI Conversations, Doubt Solver & Usage Accounting (5 entities):** Isolates private Individual AI from shared Group AI (`AI_CONVERSATION`, `AI_CONVERSATION_SOURCE`, `AI_MESSAGE`), records multimodal Doubt Solver interactions (`DOUBT_INTERACTION`), and logs token/OCR fair-use telemetry without raw document text (`AI_USAGE_LOG`).
8. **Question Bank, Exam Patterns, Quizzes & Assessment History (8 entities):** Separates verified PYQs, AI-generated items, and student-created questions (`QUESTION_BANK_ITEM`, `EXAM_PATTERN`), models shared/custom quizzes and mock sections (`QUIZ`, `QUIZ_SECTION`, `QUIZ_QUESTION`), and isolates private student bookmarks, attempts, and attempt-time question snapshots (`QUESTION_BOOKMARK`, `EXAM_ATTEMPT`, `ATTEMPT_RESPONSE`).
9. **Flashcards & Spaced Repetition (5 entities):** Separates workspace-shared decks and cards (`FLASHCARD_DECK`, `FLASHCARD`, `FLASHCARD_REVISION`) from user-private spaced-repetition schedules and append-only review logs (`REVISION_SCHEDULE`, `FLASHCARD_REVIEW_LOG`).
10. **Analytics, Mastery, Goals, Adaptive Planner, Timer & Gamification (12 entities):** Stores strictly user-private deterministic mastery (`TOPIC_MASTERY`, `CANONICAL_TOPIC_MASTERY`), readiness snapshots (`PREPARATION_SNAPSHOT`), multi-goal adaptive planning (`LEARNING_GOAL`, `GOAL_MILESTONE`, `STUDY_PLAN_TASK`, `PLAN_ADJUSTMENT_PROPOSAL`), auditable focus timers (`STUDY_TIMER_SESSION`, `TIMER_CORRECTION_AUDIT`), and anti-guessing gamification (`GAMIFICATION_PROFILE`, `USER_BADGE_AND_CHALLENGE`, `XP_LEDGER_EVENT`).
11. **Collaboration, Events, Notifications & Reminders (8 entities):** Supports monotonic real-time/polling event replay (`WORKSPACE_EVENT`), persistent workspace chat (`CHAT_MESSAGE`), threaded comments with `@mentions` (`COMMENT_THREAD`, `COMMENT_MESSAGE`), and user-private notifications/reminders (`NOTIFICATION_PREFERENCE`, `NOTIFICATION`, `REMINDER_RULE`, `REMINDER_DELIVERY_LOG`).
12. **Two-Way Google Calendar Integration (2 entities):** Stores explicit OAuth calendar connections (`CALENDAR_CONNECTION`) and bidirectional conflict-safe event mappings (`CALENDAR_SYNC_MAPPING`).
13. **Background Jobs, PDF Exports, Offline Sync, Idempotency & Audit (6 entities):** Tracks `202 Accepted` async jobs (`BACKGROUND_JOB`), generated PDF revision packs (`PDF_EXPORT`), `client_event_id` offline batch replay and conflicts (`OFFLINE_SYNC_EVENT`, `SYNC_CONFLICT_RECORD`), API `Idempotency-Key` records (`IDEMPOTENCY_RECORD`), and sanitized security audit trails (`SECURITY_AUDIT_LOG`).

### 2.2 Domain Interaction Model

- **Workspace Content Backbone (Domains 3–6, 8–9, 11):** `WORKSPACE` acts as the multi-tenant isolation boundary for folders, syllabi, uploaded sources, extracted chunks, study kits, editable materials, shared quizzes, flashcard decks, Group AI conversations, chat, and comments. Access is governed exclusively via `WORKSPACE_MEMBER`.
- **User-Private Learning & Continuity Overlay (Domains 1–2, 7–12):** `USER` owns private credentials, preference memory, Individual AI conversations, exam attempts, flashcard schedules, topic mastery, readiness scores, study goals, timers, notifications, calendar connections, and offline sync queues. Even when these entities reference a shared workspace's `QUIZ`, `FLASHCARD`, or `TOPIC`, read/write access remains locked to the owning `USER`.
- **Cross-Domain Grounding & Governance (Domains 4–7, 13):** `EXTRACTED_CHUNK` and `CANONICAL_TOPIC` serve as structural bridges: `SOURCE_CITATION` anchors AI outputs and study artifacts to verified chunks without locking raw binaries, while `CANONICAL_TOPIC` allows private mastery rollup across workspaces without sharing workspace content. `BACKGROUND_JOB`, `INDEX_SYNC_RECORD`, and `SECURITY_AUDIT_LOG` coordinate asynchronous ingestion, deletion, and observability across all domains.

### 2.3 High-Level Backbone ER Diagram

*(This high-level diagram shows the core domain anchors and primary cross-domain relationships; complete entity details appear in Section 3 and Section 4.)*

```mermaid
erDiagram
    USER ||--|| USER_PREFERENCE : "configures"
    USER ||--o{ USER_MEMORY_ENTRY : "controls"
    USER ||--o{ WORKSPACE_MEMBER : "participates via"
    WORKSPACE ||--o{ WORKSPACE_MEMBER : "grants access via"
    WORKSPACE ||--o{ FOLDER : "organizes"

    EXAM_CURRICULUM_TEMPLATE ||--o{ CANONICAL_TOPIC : "defines"
    CANONICAL_TOPIC ||--o{ TOPIC : "optionally anchors"
    WORKSPACE ||--o{ SYLLABUS : "contains"
    SYLLABUS ||--o{ TOPIC : "organizes via chapters"

    WORKSPACE ||--o{ SOURCE_ASSET : "stores"
    SOURCE_ASSET ||--o{ EXTRACTED_CHUNK : "segments into"
    WORKSPACE ||--o{ STUDY_KIT : "compiles"
    STUDY_KIT ||--o{ GENERATED_MATERIAL : "bundles"
    GENERATED_MATERIAL ||--o{ MATERIAL_VERSION : "snapshots"
    EXTRACTED_CHUNK ||--o{ SOURCE_CITATION : "grounds"

    WORKSPACE ||--o{ AI_CONVERSATION : "scopes"
    USER ||--o{ AI_CONVERSATION : "owns or initiates"
    AI_CONVERSATION ||--o{ AI_MESSAGE : "records"

    WORKSPACE ||--o{ QUIZ : "hosts"
    QUIZ ||--o{ EXAM_ATTEMPT : "attempted in"
    USER ||--o{ EXAM_ATTEMPT : "privately owns"
    EXAM_ATTEMPT ||--o{ ATTEMPT_RESPONSE : "records"

    WORKSPACE ||--o{ FLASHCARD_DECK : "contains"
    FLASHCARD_DECK ||--o{ FLASHCARD : "groups"
    USER ||--o{ REVISION_SCHEDULE : "privately schedules"
    FLASHCARD ||--o{ REVISION_SCHEDULE : "tracked in"

    USER ||--o{ TOPIC_MASTERY : "tracks per workspace"
    USER ||--o{ CANONICAL_TOPIC_MASTERY : "aggregates privately"
    USER ||--o{ PREPARATION_SNAPSHOT : "computes"
    USER ||--o{ LEARNING_GOAL : "sets"
    USER ||--o{ CALENDAR_CONNECTION : "authorizes"
    USER ||--o{ BACKGROUND_JOB : "triggers"
```

---

## 3. Complete Entity Specifications

All **70 logical entities** are specified below by domain using vendor-neutral logical types.

---

### Domain 1: Identity, Authentication & Sessions (3 Entities)

#### 1.1 `USER`
- **Purpose & Responsibilities:** Represents an authenticated student account, its lifecycle status, and reserved metadata hooks for younger-student privacy.
- **Primary Identifier:** `user_id` (`Opaque Identifier`)
- **Logical Attributes:**

| Attribute | Logical Type | Req / Opt | Description |
| :--- | :--- | :--- | :--- |
| `user_id` | `Opaque Identifier` | Required | Unique immutable user identifier. |
| `email` | `Text` | Required | Canonical case-normalized email address. |
| `display_name` | `Text` | Required | Student display name shown in profile and shared workspaces. |
| `student_segment` | `Enum` | Optional | Self-selected segment (`school`, `college`, `competitive_exam`), nullable. |
| `account_status` | `Enum` | Required | Account lifecycle state (`active`, `deleting`). Upon purge completion, the `USER` row is physically deleted rather than kept as a tombstone. |
| `age_band` | `Enum` | Optional | Reserved metadata hook pending `TU-OQ-06` (`under_13`, `13_to_15`, `16_to_17`, `18_plus`, `unspecified`). |
| `guardian_consent_status` | `Enum` | Optional | Reserved hook pending `TU-OQ-06` (`not_required`, `pending`, `verified`, `revoked`). |
| `created_at` | `Timestamp (UTC)` | Required | Account creation timestamp. |
| `updated_at` | `Timestamp (UTC)` | Required | Last profile update timestamp. |
| `deletion_initiated_at` | `Timestamp (UTC)` | Optional | Timestamp when `DELETE /api/v1/users/me` transitioned `account_status` from `active` to `deleting` (`NULL` while `active`). |

- **Relationships & Foreign References:** Parent to `AUTH_IDENTITY`, `AUTH_TOKEN_FAMILY`, `USER_PREFERENCE`, `USER_MEMORY_ENTRY`, `WORKSPACE_MEMBER`, `EXAM_ATTEMPT`, `REVISION_SCHEDULE`, `LEARNING_GOAL`, `CALENDAR_CONNECTION`, `BACKGROUND_JOB`.
- **Ownership Scope:** Self (`user_id`).
- **Access & Privacy Classification:** Private PII; only `user_id` and `display_name` (never private `email`, `age_band`, or `guardian_consent_status`) are surfaced to collaborators inside shared workspaces.
- **Integrity Constraints:** Unique `email` (case-normalized); `account_status IN ('active', 'deleting')`; `(account_status = 'active' AND deletion_initiated_at IS NULL) OR (account_status = 'deleting' AND deletion_initiated_at IS NOT NULL)`; deletion blocked (`RESTRICT`) while sole `Owner` of an active multi-member shared workspace; upon async purge completion, the `USER` row is **physically deleted** from active storage (`ON DELETE CASCADE` for private tables/personal workspaces; `ON DELETE SET NULL` for shared-workspace attributions), and deletion completion is recorded durably in `SECURITY_AUDIT_LOG` (`event_type = 'account.deleted'`).
- **Source References:** `PRD.md` `AAR-001`–`005`, `PDR-005`; `MVP_SCOPE.md` `MVP-040`; `SYSTEM_ARCHITECTURE.md` Sec. D.1, J.7; `TARGET_USERS_AND_PROBLEMS.md` `TU-OQ-06`.

#### 1.2 `AUTH_IDENTITY`
- **Purpose & Responsibilities:** Links one or more authentication mechanisms (Google OAuth 2.0 / OIDC or Email & Password) to a single `USER`.
- **Primary Identifier:** `auth_identity_id` (`Opaque Identifier`)
- **Logical Attributes:**

| Attribute | Logical Type | Req / Opt | Description |
| :--- | :--- | :--- | :--- |
| `auth_identity_id` | `Opaque Identifier` | Required | Unique identity-linkage ID. |
| `user_id` | `Opaque Identifier` | Required | FK -> `USER.user_id`. |
| `provider` | `Enum` | Required | Identity provider (`google`, `email_password`). |
| `provider_subject` | `Text` | Required | Google OIDC `sub` claim or normalized email identifier. |
| `password_hash` | `Text` | Optional | KDF-hashed password (Argon2/bcrypt); required iff `provider = 'email_password'`. |
| `email_verified_at` | `Timestamp (UTC)` | Optional | Timestamp of email verification completion. |
| `last_authenticated_at` | `Timestamp (UTC)` | Optional | Most recent successful login timestamp. |
| `created_at` | `Timestamp (UTC)` | Required | Creation timestamp. |

- **Relationships & Foreign References:** `N:1` to `USER`.
- **Ownership Scope:** Self (`user_id`).
- **Access & Privacy Classification:** Strictly Private Security Credential; never returned in API responses or logs.
- **Integrity Constraints:** Unique `(provider, provider_subject)`; `password_hash IS NOT NULL` when `provider = 'email_password'`, `NULL` when `provider = 'google'`.
- **Source References:** `PRD.md` `AAR-001`–`003`, `PDR-008`; `FRONTEND_BACKEND_AI_COMMUNICATION.md` Sec. 5.1.

#### 1.3 `AUTH_TOKEN_FAMILY`
- **Purpose & Responsibilities:** Tracks refresh-token rotation families to detect token reuse and enable immediate server-side session revocation.
- **Primary Identifier:** `token_family_id` (`Opaque Identifier`)
- **Logical Attributes:**

| Attribute | Logical Type | Req / Opt | Description |
| :--- | :--- | :--- | :--- |
| `token_family_id` | `Opaque Identifier` | Required | Unique session/rotation family identifier. |
| `user_id` | `Opaque Identifier` | Required | FK -> `USER.user_id`. |
| `current_token_hash` | `Text` | Required | Cryptographic hash of the currently valid refresh token. |
| `previous_token_hash` | `Text` | Optional | Hash of immediately superseded token (or rotated-token history reference) for reuse detection. |
| `issued_at` | `Timestamp (UTC)` | Required | Family creation timestamp. |
| `last_rotated_at` | `Timestamp (UTC)` | Required | Most recent token rotation timestamp. |
| `expires_at` | `Timestamp (UTC)` | Required | Absolute family expiration timestamp. |
| `revoked_at` | `Timestamp (UTC)` | Optional | Non-null when revoked via logout, password reset, reuse detection, or account deletion. |
| `revoke_reason` | `Enum` | Optional | Reason (`logout`, `logout_all`, `password_reset`, `reuse_detected`, `account_deleted`). |

- **Relationships & Foreign References:** `N:1` to `USER`.
- **Ownership Scope:** Self (`user_id`).
- **Access & Privacy Classification:** Strictly Private Security State; tokens never stored in plaintext or logged.
- **Integrity Constraints:** Unique `current_token_hash`; when `revoked_at IS NOT NULL`, `revoke_reason IS NOT NULL`.
- **Source References:** `FRONTEND_BACKEND_AI_COMMUNICATION.md` Sec. 5.2, 13.1; `SYSTEM_ARCHITECTURE.md` Sec. J.1.

---

### Domain 2: User Preferences & Private Preference Memory (2 Entities)

#### 2.1 `USER_PREFERENCE`
- **Purpose & Responsibilities:** Persists a student's UI theme, accessibility settings, default output language, original-file retention default, dashboard profile/layout, memory toggle, leaderboard opt-in, and AI training consent flag.
- **Primary Identifier:** `user_id` (`Opaque Identifier`, 1:1 with `USER`)
- **Logical Attributes:**

| Attribute | Logical Type | Req / Opt | Description |
| :--- | :--- | :--- | :--- |
| `user_id` | `Opaque Identifier` | Required | PK & FK -> `USER.user_id`. |
| `theme_mode` | `Enum` | Required | Theme setting (`light`, `dark`, `system`). |
| `high_contrast_enabled` | `Boolean` | Required | High-contrast accessibility toggle (`MVP-038`). |
| `font_scale` | `Decimal` | Required | Adjustable UI text size multiplier (`MVP-038`). |
| `default_output_language` | `Enum` | Required | Default study output language (`en`, `hi`). |
| `default_retain_original` | `Boolean` | Required | Default upload retention choice (`PDR-002`). |
| `dashboard_profile` | `Enum` | Required | Active dashboard profile (`school`, `college`, `competitive_exam`). |
| `widget_layout_spec` | `Structured Document` | Required | Widget visibility and arrangement per dashboard profile (`MVP-039`). |
| `memory_enabled` | `Boolean` | Required | Master enable/disable switch for automatic preference memory (`MEM-003`). |
| `leaderboard_opt_in` | `Boolean` | Required | Controls public/group leaderboard visibility (default `false`; `MVP-046`). |
| `ai_training_opt_in` | `Boolean` | Required | Explicit opt-in consent for model training (default `false`; `PDR-006`, `MEM-005`). |
| `updated_at` | `Timestamp (UTC)` | Required | Last updated timestamp. |

- **Relationships & Foreign References:** `1:1` with `USER`.
- **Ownership Scope:** Strictly Private (`user_id`).
- **Access & Privacy Classification:** Strictly Private; never joined into shared workspace views or Group AI prompts (`MEM-004`).
- **Integrity Constraints:** `theme_mode IN ('light', 'dark', 'system')`; `default_output_language IN ('en', 'hi')`; `dashboard_profile IN ('school', 'college', 'competitive_exam')`.
- **Source References:** `PRD.md` `AAR-004`, `LR-002`, `PDR-002`, `PDR-006`; `MVP_SCOPE.md` `MVP-038`, `MVP-039`, `MVP-042`, `MVP-046`, `MEM-003`–`005`.

#### 2.2 `USER_MEMORY_ENTRY`
- **Purpose & Responsibilities:** Stores atomic, plain-language automatic preference memory attributes (e.g., preferred explanation depth, teaching mode, bilingual style) that students can inspect, edit, or reset independently of UI preferences.
- **Primary Identifier:** `memory_entry_id` (`Opaque Identifier`)
- **Logical Attributes:**

| Attribute | Logical Type | Req / Opt | Description |
| :--- | :--- | :--- | :--- |
| `memory_entry_id` | `Opaque Identifier` | Required | Unique memory entry ID. |
| `user_id` | `Opaque Identifier` | Required | FK -> `USER.user_id`. |
| `memory_key` | `Text` | Required | Canonical key identifying the preference dimension. |
| `memory_category` | `Enum` | Required | Category (`language`, `teaching_mode`, `difficulty`, `explanation_style`, `pacing`). |
| `plain_label` | `Text` | Required | Human-readable label shown in Personalization & Memory Settings (`MEM-002`). |
| `memory_value` | `Text` | Required | Human-readable preference value editable by the student (`MEM-003`). |
| `source_origin` | `Enum` | Required | Whether learned automatically or edited manually (`inferred`, `user_edited`). |
| `updated_at` | `Timestamp (UTC)` | Required | Last updated timestamp. |

- **Relationships & Foreign References:** `N:1` to `USER`.
- **Ownership Scope:** Strictly Private (`user_id`).
- **Access & Privacy Classification:** Strictly Private (`MEM-004`); accessible only to `user_id` and Individual AI (`ai_context = 'individual'`, when `USER_PREFERENCE.memory_enabled = true`). Never exposed in Group AI or shared workspaces.
- **Integrity Constraints:** Unique `(user_id, memory_key)`; `source_origin IN ('inferred', 'user_edited')`; hard-deleted immediately on user reset (`MEM-003`) or account deletion (`PDR-005`).
- **Source References:** `MVP_SCOPE.md` `MVP-020`, `MEM-001`–`MEM-005`; `FRONTEND_BACKEND_AI_COMMUNICATION.md` Sec. 14.1 (`/users/me/memory`).

---

### Domain 3: Workspaces, Memberships, Invitations & Folder Hierarchy (4 Entities)

#### 3.1 `WORKSPACE`
- **Purpose & Responsibilities:** Represents a personal or shared study container organized by subject, semester, course, or exam.
- **Primary Identifier:** `workspace_id` (`Opaque Identifier`)
- **Logical Attributes:**

| Attribute | Logical Type | Req / Opt | Description |
| :--- | :--- | :--- | :--- |
| `workspace_id` | `Opaque Identifier` | Required | Unique workspace ID. |
| `owner_user_id` | `Opaque Identifier` | Required | FK -> `USER.user_id` (primary/current workspace owner). |
| `workspace_type` | `Enum` | Required | `personal` or `shared`. |
| `category` | `Enum` | Required | Organization type (`subject`, `semester`, `course`, `exam`, `general`). |
| `title` | `Text` | Required | Workspace display name. |
| `description` | `Text` | Optional | Optional workspace summary. |
| `default_output_language` | `Enum` | Required | Workspace default output language (`en`, `hi`). |
| `deletion_state` | `Enum` | Required | Async deletion state (`active`, `pending_purge`, `purged`). |
| `created_at` | `Timestamp (UTC)` | Required | Creation timestamp. |
| `updated_at` | `Timestamp (UTC)` | Required | Last updated timestamp. |
| `deleted_at` | `Timestamp (UTC)` | Optional | Timestamp when workspace deletion was initiated. |

- **Relationships & Foreign References:** `N:1` to `USER` (`owner_user_id`); `1:N` to `WORKSPACE_MEMBER`, `WORKSPACE_INVITATION`, `FOLDER`, `SYLLABUS`, `SOURCE_ASSET`, `STUDY_KIT`, `GENERATED_MATERIAL`, `AI_CONVERSATION`, `QUIZ`, `FLASHCARD_DECK`, `CHAT_MESSAGE`, `WORKSPACE_EVENT`.
- **Ownership Scope:** `owner_user_id` (`personal`: single owner only; `shared`: governed by `WORKSPACE_MEMBER` `Owner` role).
- **Access & Privacy Classification:** `personal` is strictly private to `owner_user_id`; `shared` is private to active `WORKSPACE_MEMBER`s.
- **Integrity Constraints:** `workspace_type IN ('personal', 'shared')`; `deletion_state IN ('active', 'pending_purge', 'purged')`; composite unique `(workspace_id, owner_user_id)` and `(workspace_id, workspace_type)` available for downstream constraints.
- **Source References:** `MVP_SCOPE.md` `MVP-012`, `MVP-013`, `MVP-050`; `SYSTEM_ARCHITECTURE.md` Sec. D.1.

#### 3.2 `WORKSPACE_MEMBER`
- **Purpose & Responsibilities:** Associates users with workspaces, enforcing the three finalized roles (`Owner`, `Editor`, `Viewer`), independent `can_comment` permission, and per-workspace muting.
- **Primary Identifier:** `workspace_member_id` (`Opaque Identifier`)
- **Logical Attributes:**

| Attribute | Logical Type | Req / Opt | Description |
| :--- | :--- | :--- | :--- |
| `workspace_member_id` | `Opaque Identifier` | Required | Unique membership ID. |
| `workspace_id` | `Opaque Identifier` | Required | FK -> `WORKSPACE.workspace_id`. |
| `user_id` | `Opaque Identifier` | Required | FK -> `USER.user_id`. |
| `role` | `Enum` | Required | Workspace role (`owner`, `editor`, `viewer`). |
| `can_comment` | `Boolean` | Required | Independent flag enabling threaded comments, replies, and `@mentions` (`MVP-014`, `MVP-016`). |
| `notifications_muted` | `Boolean` | Required | Per-workspace notification/chat mute preference (`MVP-045`). |
| `joined_at` | `Timestamp (UTC)` | Required | Membership start timestamp. |

- **Relationships & Foreign References:** Junction between `WORKSPACE` (`N:1`) and `USER` (`N:1`).
- **Ownership Scope:** Managed by workspace `Owner` (except `notifications_muted`, which is controlled by `user_id`).
- **Access & Privacy Classification:** Workspace-scoped membership list visible to active members (`notifications_muted` private to `user_id`).
- **Integrity Constraints:** Unique `(workspace_id, user_id)`; `role IN ('owner', 'editor', 'viewer')`; if `role = 'owner'`, `can_comment` must be `true`; `personal` workspaces allow only one member (`role = 'owner'` matching `WORKSPACE.owner_user_id`); active `shared` workspaces must retain at least one `owner`.
- **Source References:** `MVP_SCOPE.md` `MVP-014`, `MVP-016`, `MVP-045`; `FRONTEND_BACKEND_AI_COMMUNICATION.md` Sec. 5.3.

#### 3.3 `WORKSPACE_INVITATION`
- **Purpose & Responsibilities:** Tracks pending and resolved invitations (token-based or email-based) to join a shared workspace. *(Exact invite link mechanics and member caps remain open in `MVP-UNR-05`.)*
- **Primary Identifier:** `invitation_id` (`Opaque Identifier`)
- **Logical Attributes:**

| Attribute | Logical Type | Req / Opt | Description |
| :--- | :--- | :--- | :--- |
| `invitation_id` | `Opaque Identifier` | Required | Unique invitation ID. |
| `workspace_id` | `Opaque Identifier` | Required | FK -> `WORKSPACE.workspace_id`. |
| `invited_by_user_id` | `Opaque Identifier` | Optional | FK -> `USER.user_id` (nullable if inviter account deleted). |
| `invite_token_hash` | `Text` | Required | Cryptographic hash of single-use/bounded invite token. |
| `invited_email` | `Text` | Optional | Optional email target for directed invites. |
| `assigned_role` | `Enum` | Required | Role granted upon acceptance (`editor`, `viewer`). |
| `assigned_can_comment` | `Boolean` | Required | Comment permission granted upon acceptance. |
| `status` | `Enum` | Required | State (`pending`, `accepted`, `revoked`, `expired`). |
| `expires_at` | `Timestamp (UTC)` | Required | Expiration timestamp. |
| `created_at` | `Timestamp (UTC)` | Required | Creation timestamp. |

- **Relationships & Foreign References:** `N:1` to `WORKSPACE`; `N:1` to `USER` (`invited_by_user_id`).
- **Ownership Scope:** Workspace `Owner`.
- **Access & Privacy Classification:** Visible only to workspace `Owner` (and the invitee validating a token).
- **Integrity Constraints:** Unique `invite_token_hash`; `assigned_role IN ('editor', 'viewer')`; disallowed on `personal` workspaces.
- **Source References:** `MVP_SCOPE.md` `MVP-014`, `MVP-UNR-05`.

#### 3.4 `FOLDER`
- **Purpose & Responsibilities:** Provides arbitrary-depth nested folder/subfolder organization inside a workspace (`MVP-050`).
- **Primary Identifier:** `folder_id` (`Opaque Identifier`)
- **Logical Attributes:**

| Attribute | Logical Type | Req / Opt | Description |
| :--- | :--- | :--- | :--- |
| `folder_id` | `Opaque Identifier` | Required | Unique folder ID. |
| `workspace_id` | `Opaque Identifier` | Required | FK -> `WORKSPACE.workspace_id`. |
| `parent_folder_id` | `Opaque Identifier` | Optional | Self-FK -> `FOLDER.folder_id` (`NULL` at workspace root). |
| `name` | `Text` | Required | Folder name. |
| `sort_order` | `Integer` | Required | Display ordering index within parent. |
| `created_by_user_id` | `Opaque Identifier` | Optional | FK -> `USER.user_id` (nullable if creator deleted in shared workspace). |
| `created_at` | `Timestamp (UTC)` | Required | Creation timestamp. |
| `updated_at` | `Timestamp (UTC)` | Required | Last updated timestamp. |

- **Relationships & Foreign References:** `N:1` to `WORKSPACE`; `N:1` self-reference via `(workspace_id, parent_folder_id)`; `1:N` to `SOURCE_ASSET`, `STUDY_KIT`, `GENERATED_MATERIAL`, `FLASHCARD_DECK`.
- **Ownership Scope:** Workspace (`workspace_id`).
- **Access & Privacy Classification:** Readable by all `WORKSPACE_MEMBER`s; mutable by `Owner` / `Editor` only.
- **Integrity Constraints:** Composite key `(workspace_id, folder_id)` enforces same-workspace parent/child nesting; `parent_folder_id != folder_id` (acyclic hierarchy enforced by app/validation); unique sibling name `(workspace_id, parent_folder_id, name)` recommended.
- **Source References:** `MVP_SCOPE.md` `MVP-050`; `SYSTEM_ARCHITECTURE.md` Sec. D.1.

---

### Domain 4: Syllabus & Curriculum Taxonomy (6 Entities)

#### 4.1 `EXAM_CURRICULUM_TEMPLATE`
- **Purpose & Responsibilities:** Global curated catalog of school boards, university curricula, and competitive exam syllabi (`MVP-021`). *(Initial catalog scope pending `MVP-UNR-07` / `TU-OQ-01`.)*
- **Primary Identifier:** `template_id` (`Opaque Identifier`)
- **Logical Attributes:**

| Attribute | Logical Type | Req / Opt | Description |
| :--- | :--- | :--- | :--- |
| `template_id` | `Opaque Identifier` | Required | Unique curriculum template ID. |
| `category` | `Enum` | Required | `school_board`, `university`, or `competitive_exam`. |
| `code` | `Text` | Required | Stable identifier code (e.g., board/exam code). |
| `name` | `Text` | Required | Display name of board, university, or exam. |
| `is_verified_official` | `Boolean` | Required | Indicates official curated syllabus verification. |
| `effective_year` | `Integer` | Optional | Applicable academic/exam year. |
| `metadata_spec` | `Structured Document` | Optional | Optional descriptive metadata. |

- **Relationships & Foreign References:** `1:N` to `CANONICAL_TOPIC`; `1:N` (optional) to `SYLLABUS`.
- **Ownership Scope:** System / Global Reference Catalog.
- **Access & Privacy Classification:** Global read-only to authenticated users.
- **Integrity Constraints:** Unique `(code, effective_year)`.
- **Source References:** `TARGET_USERS_AND_PROBLEMS.md` Sec. 5.3, `TU-OQ-01`; `MVP_SCOPE.md` `MVP-021`, `MVP-UNR-07`.

#### 4.2 `CANONICAL_TOPIC`
- **Purpose & Responsibilities:** Curated or canonical topic/subtopic tree providing stable cross-workspace topic identity without leaking workspace-private data.
- **Primary Identifier:** `canonical_topic_id` (`Opaque Identifier`)
- **Logical Attributes:**

| Attribute | Logical Type | Req / Opt | Description |
| :--- | :--- | :--- | :--- |
| `canonical_topic_id` | `Opaque Identifier` | Required | Unique canonical topic ID. |
| `template_id` | `Opaque Identifier` | Optional | FK -> `EXAM_CURRICULUM_TEMPLATE.template_id` (`NULL` if system-wide domain node). |
| `parent_canonical_topic_id` | `Opaque Identifier` | Optional | Self-FK -> `CANONICAL_TOPIC.canonical_topic_id`. |
| `node_level` | `Enum` | Required | Hierarchy level (`subject`, `chapter`, `topic`, `subtopic`). |
| `title` | `Text` | Required | Canonical topic title. |
| `title_hi` | `Text` | Optional | Optional Hindi canonical label. |
| `sort_order` | `Integer` | Required | Ordering within parent node. |

- **Relationships & Foreign References:** `N:1` to `EXAM_CURRICULUM_TEMPLATE`; `N:1` self-FK; referenced optionally by `TOPIC`, `QUESTION_BANK_ITEM`, and `CANONICAL_TOPIC_MASTERY`.
- **Ownership Scope:** System / Global Reference Catalog.
- **Access & Privacy Classification:** Global read-only reference; **must never** link back to private user workspaces when queried globally.
- **Integrity Constraints:** `parent_canonical_topic_id != canonical_topic_id`; `node_level IN ('subject', 'chapter', 'topic', 'subtopic')`.
- **Source References:** `MVP_SCOPE.md` `MVP-021`, `MVP-034`, `MEM-004`; Task 1.6 Approved Architectural Decision (Refinement Area 4).

#### 4.3 `SYLLABUS`
- **Purpose & Responsibilities:** Workspace-scoped syllabus structure created via manual entry, AI detection, or template selection (`MVP-021`).
- **Primary Identifier:** `syllabus_id` (`Opaque Identifier`)
- **Logical Attributes:**

| Attribute | Logical Type | Req / Opt | Description |
| :--- | :--- | :--- | :--- |
| `syllabus_id` | `Opaque Identifier` | Required | Unique workspace syllabus ID. |
| `workspace_id` | `Opaque Identifier` | Required | FK -> `WORKSPACE.workspace_id`. |
| `source_template_id` | `Opaque Identifier` | Optional | FK -> `EXAM_CURRICULUM_TEMPLATE.template_id`. |
| `creation_mode` | `Enum` | Required | `manual`, `ai_detected`, or `template_selected`. |
| `title` | `Text` | Required | Syllabus title. |
| `created_at` | `Timestamp (UTC)` | Required | Creation timestamp. |

- **Relationships & Foreign References:** `N:1` to `WORKSPACE`; `N:1` (optional) to `EXAM_CURRICULUM_TEMPLATE`; `1:N` to `SUBJECT`.
- **Ownership Scope:** Workspace (`workspace_id`).
- **Access & Privacy Classification:** Readable by all `WORKSPACE_MEMBER`s; mutable by `Owner` / `Editor`.
- **Integrity Constraints:** Composite unique `(workspace_id, syllabus_id)`; `creation_mode IN ('manual', 'ai_detected', 'template_selected')`.
- **Source References:** `TARGET_USERS_AND_PROBLEMS.md` Sec. 5.3; `MVP_SCOPE.md` `MVP-021`; `SYSTEM_ARCHITECTURE.md` Sec. D.1.

#### 4.4 `SUBJECT`
- **Purpose & Responsibilities:** Subject grouping within a workspace `SYLLABUS`.
- **Primary Identifier:** `subject_id` (`Opaque Identifier`)
- **Logical Attributes:**

| Attribute | Logical Type | Req / Opt | Description |
| :--- | :--- | :--- | :--- |
| `subject_id` | `Opaque Identifier` | Required | Unique subject ID. |
| `workspace_id` | `Opaque Identifier` | Required | FK -> `WORKSPACE.workspace_id`. |
| `syllabus_id` | `Opaque Identifier` | Required | Composite FK -> `SYLLABUS(workspace_id, syllabus_id)`. |
| `title` | `Text` | Required | Subject name. |
| `sort_order` | `Integer` | Required | Ordering within syllabus. |

- **Relationships & Foreign References:** `N:1` to `SYLLABUS`; `1:N` to `CHAPTER`, `STUDY_TIMER_SESSION`.
- **Ownership Scope:** Workspace (`workspace_id`).
- **Access & Privacy Classification:** Workspace-scoped (`Owner`/`Editor`/`Viewer` read; `Owner`/`Editor` write).
- **Integrity Constraints:** Composite unique `(workspace_id, subject_id)`; same-workspace constraint via `(workspace_id, syllabus_id)`.
- **Source References:** `SYSTEM_ARCHITECTURE.md` Sec. D.1–D.2; `MVP_SCOPE.md` `MVP-030`, `MVP-034`.

#### 4.5 `CHAPTER`
- **Purpose & Responsibilities:** Chapter or module grouping within a `SUBJECT`.
- **Primary Identifier:** `chapter_id` (`Opaque Identifier`)
- **Logical Attributes:**

| Attribute | Logical Type | Req / Opt | Description |
| :--- | :--- | :--- | :--- |
| `chapter_id` | `Opaque Identifier` | Required | Unique chapter ID. |
| `workspace_id` | `Opaque Identifier` | Required | FK -> `WORKSPACE.workspace_id`. |
| `subject_id` | `Opaque Identifier` | Required | Composite FK -> `SUBJECT(workspace_id, subject_id)`. |
| `title` | `Text` | Required | Chapter/module title. |
| `sort_order` | `Integer` | Required | Ordering within subject. |

- **Relationships & Foreign References:** `N:1` to `SUBJECT`; `1:N` to `TOPIC`.
- **Ownership Scope:** Workspace (`workspace_id`).
- **Access & Privacy Classification:** Workspace-scoped.
- **Integrity Constraints:** Composite unique `(workspace_id, chapter_id)`; same-workspace constraint via `(workspace_id, subject_id)`.
- **Source References:** `SYSTEM_ARCHITECTURE.md` Sec. D.1–D.2; `MVP_SCOPE.md` `MVP-034`.

#### 4.6 `TOPIC`
- **Purpose & Responsibilities:** Granular topic or subtopic inside a workspace `CHAPTER`, supporting user-created, AI-detected, and template-imported topics plus optional canonical topic anchoring.
- **Primary Identifier:** `topic_id` (`Opaque Identifier`)
- **Logical Attributes:**

| Attribute | Logical Type | Req / Opt | Description |
| :--- | :--- | :--- | :--- |
| `topic_id` | `Opaque Identifier` | Required | Unique workspace topic ID. |
| `workspace_id` | `Opaque Identifier` | Required | FK -> `WORKSPACE.workspace_id`. |
| `chapter_id` | `Opaque Identifier` | Required | Composite FK -> `CHAPTER(workspace_id, chapter_id)`. |
| `parent_topic_id` | `Opaque Identifier` | Optional | Self-FK -> `TOPIC(workspace_id, topic_id)` for subtopics (`MVP-034`). |
| `canonical_topic_id` | `Opaque Identifier` | Optional | FK -> `CANONICAL_TOPIC.canonical_topic_id` for cross-workspace personal rollup. |
| `origin_type` | `Enum` | Required | `user_created`, `ai_detected`, or `template_imported`. |
| `created_by_user_id` | `Opaque Identifier` | Optional | FK -> `USER.user_id` (`NULL` if AI-detected or creator deleted). |
| `title` | `Text` | Required | Topic/subtopic title. |
| `sort_order` | `Integer` | Required | Ordering within chapter/parent topic. |

- **Relationships & Foreign References:** `N:1` to `CHAPTER`; optional `N:1` self-FK; optional `N:1` to `CANONICAL_TOPIC`; referenced by `EXTRACTED_CHUNK`, `GENERATED_MATERIAL`, `FLASHCARD`, `QUESTION_BANK_ITEM`, `TOPIC_MASTERY`, `REVISION_SCHEDULE`, `STUDY_PLAN_TASK`, `STUDY_TIMER_SESSION`.
- **Ownership Scope:** Workspace (`workspace_id`).
- **Access & Privacy Classification:** Workspace-scoped (`Owner`/`Editor`/`Viewer` read; `Owner`/`Editor` write).
- **Integrity Constraints:** Composite unique `(workspace_id, topic_id)`; `parent_topic_id != topic_id`; `origin_type IN ('user_created', 'ai_detected', 'template_imported')`.
- **Source References:** `PRD.md` `FR-009`; `MVP_SCOPE.md` `MVP-021`, `MVP-034`; `SYSTEM_ARCHITECTURE.md` Sec. D.1–D.2.

---

### Domain 5: Source Assets, Extracted Chunks & Index References (3 Entities)

#### 5.1 `SOURCE_ASSET`
- **Purpose & Responsibilities:** Tracks every uploaded source document (`.pdf`, `.pptx`, `.docx`), pasted text/note, image/handwritten note, Doubt Solver image, or YouTube video reference, along with its binary retention preference and extraction status.
- **Primary Identifier:** `source_asset_id` (`Opaque Identifier`)
- **Logical Attributes:**

| Attribute | Logical Type | Req / Opt | Description |
| :--- | :--- | :--- | :--- |
| `source_asset_id` | `Opaque Identifier` | Required | Unique source asset ID. |
| `workspace_id` | `Opaque Identifier` | Required | FK -> `WORKSPACE.workspace_id`. |
| `folder_id` | `Opaque Identifier` | Optional | Composite FK -> `FOLDER(workspace_id, folder_id)`. |
| `uploaded_by_user_id` | `Opaque Identifier` | Optional | FK -> `USER.user_id` (`NULL` if uploader account deleted in shared workspace). |
| `asset_kind` | `Enum` | Required | `pdf`, `pptx`, `docx`, `pasted_text`, `image`, `handwritten_image`, `doubt_image`, `youtube_video`. |
| `title` | `Text` | Required | Display title of the source. |
| `original_filename` | `Text` | Optional | Sanitized original filename for file uploads. |
| `mime_type` | `Text` | Optional | Verified magic-byte MIME type (`NFR-004`). |
| `file_size_bytes` | `Integer` | Optional | Binary size in bytes. |
| `content_sha256` | `Text` | Optional | Content hash for integrity/deduplication checks. |
| `youtube_url` | `Text` | Optional | Normalized YouTube URL when `asset_kind = 'youtube_video'`. |
| `retain_original` | `Boolean` | Required | Student choice to keep or purge raw binary post-extraction (`PDR-002`). |
| `object_storage_key` | `Text` | Optional | Private Object Storage key (`NULL` if pasted text, YouTube, or purged). |
| `original_purged_at` | `Timestamp (UTC)` | Optional | Timestamp when raw binary was deleted from Object Storage. |
| `extraction_status` | `Enum` | Required | `queued`, `extracting`, `completed`, `failed`. |
| `ocr_applied` | `Boolean` | Required | True if OCR/HWR pipeline executed. |
| `avg_ocr_confidence` | `Decimal` | Optional | Aggregate OCR/HWR confidence score (`0.0`–`1.0`). |
| `deletion_state` | `Enum` | Required | `active`, `pending_purge`, `purged`. |
| `created_at` | `Timestamp (UTC)` | Required | Creation timestamp. |
| `deleted_at` | `Timestamp (UTC)` | Optional | Timestamp when source deletion was initiated. |

- **Relationships & Foreign References:** `N:1` to `WORKSPACE` and optional `FOLDER`; `1:N` to `EXTRACTED_CHUNK`; `M:N` to `STUDY_KIT` (`STUDY_KIT_SOURCE`), `GENERATED_MATERIAL` (`MATERIAL_SOURCE_ASSET`), and `AI_CONVERSATION` (`AI_CONVERSATION_SOURCE`).
- **Ownership Scope:** Workspace (`workspace_id`).
- **Access & Privacy Classification:** Readable by `WORKSPACE_MEMBER`s; upload/delete by `Owner`/`Editor`; raw binary downloads use short-lived signed URLs only (`PDR-001`, `COMM` Sec. 3.3).
- **Integrity Constraints:** Composite unique `(workspace_id, source_asset_id)`; if `retain_original = false` and `extraction_status = 'completed'`, `object_storage_key IS NULL` and `original_purged_at IS NOT NULL`; `ON DELETE RESTRICT` while active `MATERIAL_SOURCE_ASSET` links exist (outside workspace/account cascade).
- **Source References:** `PRD.md` `FR-001`–`008`, `PDR-002`–`003`, `NFR-004`; `MVP_SCOPE.md` `MVP-004`–`008`, `MVP-041`; `SYSTEM_ARCHITECTURE.md` Sec. D.1, F.1, J.5.

#### 5.2 `EXTRACTED_CHUNK`
- **Purpose & Responsibilities:** Stores normalized extracted text segments (from parsers, OCR, HWR, or YouTube transcripts) with exact location coordinates so grounding citations survive raw binary deletion.
- **Primary Identifier:** `chunk_id` (`Opaque Identifier`)
- **Logical Attributes:**

| Attribute | Logical Type | Req / Opt | Description |
| :--- | :--- | :--- | :--- |
| `chunk_id` | `Opaque Identifier` | Required | Unique chunk ID (`chk_...`) validated in AI outputs (`AIR-002`). |
| `source_asset_id` | `Opaque Identifier` | Required | Composite FK -> `SOURCE_ASSET(workspace_id, source_asset_id)`. |
| `workspace_id` | `Opaque Identifier` | Required | FK -> `WORKSPACE.workspace_id`. |
| `topic_id` | `Opaque Identifier` | Optional | Composite FK -> `TOPIC(workspace_id, topic_id)`. |
| `chunk_index` | `Integer` | Required | Deterministic sequential position inside source asset. |
| `text_content` | `Structured Text` | Required | Extracted UTF-8 text (preserving formulas/Devanagari). |
| `token_count` | `Integer` | Required | Estimated token count for prompt budgeting. |
| `page_number` | `Integer` | Optional | Page number for PDF/DOCX/images. |
| `slide_number` | `Integer` | Optional | Slide number for PPTX decks. |
| `timestamp_start_sec` | `Integer` | Optional | Start offset in seconds for YouTube transcripts. |
| `timestamp_end_sec` | `Integer` | Optional | End offset in seconds for YouTube transcripts. |
| `location_label` | `Text` | Required | Human-readable citation label (e.g., `Notes.pdf — Page 4`). |
| `ocr_confidence` | `Decimal` | Optional | Per-chunk OCR/HWR confidence (`MVP-006`). |
| `has_low_confidence_warning` | `Boolean` | Required | Flags illegible handwriting/scan regions for user review. |
| `source_language` | `Enum` | Required | Detected/declared source script (`en`, `hi`, `mixed`). |

- **Relationships & Foreign References:** `N:1` to `SOURCE_ASSET`; optional `N:1` to `TOPIC`; `1:N` to `SOURCE_CITATION`.
- **Ownership Scope:** Workspace (`workspace_id`).
- **Access & Privacy Classification:** Workspace-scoped; never exposed to non-members or logged in operational logs.
- **Integrity Constraints:** Composite unique `(workspace_id, chunk_id)`, `(workspace_id, source_asset_id, chunk_id)`, and `(source_asset_id, chunk_index)`; `chunk_index >= 0`.
- **Source References:** `PRD.md` `FR-009`, `AIR-002`; `MVP_SCOPE.md` `MVP-006`, `MVP-009`; `SYSTEM_ARCHITECTURE.md` Sec. D.1, E.2, F.2; `FRONTEND_BACKEND_AI_COMMUNICATION.md` Sec. 6.3, 7.1.

#### 5.3 `INDEX_SYNC_RECORD`
- **Purpose & Responsibilities:** Tracks synchronization state between primary database entities (`EXTRACTED_CHUNK`, `GENERATED_MATERIAL`, `QUESTION_BANK_ITEM`, `AI_CONVERSATION`) and the Vector/Full-Text search indexes without coupling to any search vendor.
- **Primary Identifier:** `index_sync_id` (`Opaque Identifier`)
- **Logical Attributes:**

| Attribute | Logical Type | Req / Opt | Description |
| :--- | :--- | :--- | :--- |
| `index_sync_id` | `Opaque Identifier` | Required | Unique index tracking ID. |
| `workspace_id` | `Opaque Identifier` | Optional | FK -> `WORKSPACE.workspace_id` (`NULL` for global PYQs). |
| `target_type` | `Enum` | Required | `chunk`, `material`, `question`, or `conversation`. |
| `target_id` | `Opaque Identifier` | Required | Logical ID of indexed entity. |
| `vector_index_status` | `Enum` | Required | `pending`, `indexed`, `delete_pending`, `deleted`, `failed`. |
| `fts_index_status` | `Enum` | Required | `pending`, `indexed`, `delete_pending`, `deleted`, `failed`. |
| `content_version` | `Integer` | Required | Version counter preventing stale index overwrites. |
| `last_indexed_at` | `Timestamp (UTC)` | Optional | Last successful index write timestamp. |
| `deleted_from_index_at` | `Timestamp (UTC)` | Optional | Timestamp confirming removal from active search/vector stores (`PDR-010`). |

- **Relationships & Foreign References:** Logical reference to `WORKSPACE` and target entity `(target_type, target_id)`.
- **Ownership Scope:** Workspace (`workspace_id`) or Global Catalog.
- **Access & Privacy Classification:** Internal infrastructure metadata; search queries always enforce `workspace_id` + membership filters (`MVP-051`).
- **Integrity Constraints:** Unique `(target_type, target_id)`; `target_id` is a polymorphic reference (not enforced by a standard single-target FK; existence and same-workspace scoping are verified by application/worker logic prior to indexing).
- **Source References:** `MVP_SCOPE.md` `MVP-051`, `PDR-004`, `PDR-010`; `SYSTEM_ARCHITECTURE.md` Sec. A.1, F.2, J.2.

---

### Domain 6: Study Kits, Editable Materials, Version History & Citations (6 Entities)

#### 6.1 `STUDY_KIT`
- **Purpose & Responsibilities:** Compiled workspace revision bundle grouping generated artifacts from a multi-document/YouTube generation run (`POST /api/v1/workspaces/{id}/study-kits/generate`).
- **Primary Identifier:** `study_kit_id` (`Opaque Identifier`)
- **Logical Attributes:**

| Attribute | Logical Type | Req / Opt | Description |
| :--- | :--- | :--- | :--- |
| `study_kit_id` | `Opaque Identifier` | Required | Unique study kit ID (`kit_...`). |
| `workspace_id` | `Opaque Identifier` | Required | FK -> `WORKSPACE.workspace_id`. |
| `folder_id` | `Opaque Identifier` | Optional | Composite FK -> `FOLDER(workspace_id, folder_id)`. |
| `created_by_user_id` | `Opaque Identifier` | Optional | FK -> `USER.user_id` (`NULL` if creator deleted in shared workspace). |
| `title` | `Text` | Required | Study kit title. |
| `output_language` | `Enum` | Required | `en` or `hi`. |
| `teaching_mode` | `Enum` | Required | `explain`, `deep_learning`, `socratic`, `exam`, `quick_revision`. |
| `generation_status` | `Enum` | Required | `queued`, `processing`, `completed`, `partial`, `failed`. |
| `deletion_state` | `Enum` | Required | `active`, `pending_purge`, `purged`. |
| `created_at` | `Timestamp (UTC)` | Required | Creation timestamp. |
| `updated_at` | `Timestamp (UTC)` | Required | Last updated timestamp. |
| `deleted_at` | `Timestamp (UTC)` | Optional | Timestamp when Study Kit deletion was initiated. |

- **Relationships & Foreign References:** `N:1` to `WORKSPACE` and optional `FOLDER`; `M:N` to `SOURCE_ASSET` via `STUDY_KIT_SOURCE`; `1:N` to `GENERATED_MATERIAL` and `FLASHCARD_DECK`.
- **Ownership Scope:** Workspace (`workspace_id`).
- **Access & Privacy Classification:** Readable by `WORKSPACE_MEMBER`s; created/deleted by `Owner`/`Editor`.
- **Integrity Constraints:** Composite unique `(workspace_id, study_kit_id)`.
- **Source References:** `FRONTEND_BACKEND_AI_COMMUNICATION.md` Sec. 3.3, 6.3, 7.2, 14.3; `MVP_SCOPE.md` `MVP-001`–`004`.

#### 6.2 `STUDY_KIT_SOURCE`
- **Purpose & Responsibilities:** Many-to-many junction linking a `STUDY_KIT` to the batch of `SOURCE_ASSET`s (documents + optional YouTube transcript) used to compile it.
- **Primary Identifier:** `(study_kit_id, source_asset_id)` (Composite PK)
- **Logical Attributes:**

| Attribute | Logical Type | Req / Opt | Description |
| :--- | :--- | :--- | :--- |
| `workspace_id` | `Opaque Identifier` | Required | FK -> `WORKSPACE.workspace_id`. |
| `study_kit_id` | `Opaque Identifier` | Required | Composite FK -> `STUDY_KIT(workspace_id, study_kit_id)`. |
| `source_asset_id` | `Opaque Identifier` | Required | Composite FK -> `SOURCE_ASSET(workspace_id, source_asset_id)`. |

- **Relationships & Foreign References:** Junction between `STUDY_KIT` and `SOURCE_ASSET` within the same `workspace_id`.
- **Ownership Scope:** Workspace (`workspace_id`).
- **Access & Privacy Classification:** Inherits `STUDY_KIT` workspace access.
- **Integrity Constraints:** Composite PK `(study_kit_id, source_asset_id)`; composite FKs forbid cross-workspace source attachment.
- **Source References:** `MVP_SCOPE.md` `MVP-004`, `MVP-007`, `MVP-041`.

#### 6.3 `GENERATED_MATERIAL`
- **Purpose & Responsibilities:** Individual editable AI-generated study artifact (topic summary, structured notes, important definitions, key formulas, or 1 of 9 finalized visual learning formats) with independent version history and live co-editing support.
- **Primary Identifier:** `material_id` (`Opaque Identifier`)
- **Logical Attributes:**

| Attribute | Logical Type | Req / Opt | Description |
| :--- | :--- | :--- | :--- |
| `material_id` | `Opaque Identifier` | Required | Unique material ID (`mat_...` / `vis_...`). |
| `workspace_id` | `Opaque Identifier` | Required | FK -> `WORKSPACE.workspace_id`. |
| `folder_id` | `Opaque Identifier` | Optional | Composite FK -> `FOLDER(workspace_id, folder_id)`. |
| `study_kit_id` | `Opaque Identifier` | Optional | Composite FK -> `STUDY_KIT(workspace_id, study_kit_id)`. |
| `topic_id` | `Opaque Identifier` | Optional | Composite FK -> `TOPIC(workspace_id, topic_id)`. |
| `created_by_user_id` | `Opaque Identifier` | Optional | FK -> `USER.user_id` (`NULL` if creator deleted in shared workspace). |
| `material_type` | `Enum` | Required | `summary`, `notes`, `definitions`, `formulas`, `visual`. |
| `visual_format` | `Enum` | Optional | Required iff `material_type = 'visual'`: `flowchart`, `concept_map`, `mind_map`, `educational_diagram`, `timeline`, `process_illustration`, `step_by_step_visual`, `chart_graph`, `labeled_diagram`. |
| `title` | `Text` | Required | Artifact title. |
| `output_language` | `Enum` | Required | `en` or `hi`. |
| `teaching_mode` | `Enum` | Required | Active teaching mode used for generation. |
| `current_version_number` | `Integer` | Required | Monotonic version counter used for optimistic concurrency & snapshots (`>= 1`). |
| `current_content_payload` | `Structured Document` | Required | Latest editable Markdown/LaTeX/structured-visual payload (rendered cleanly for `no_formulas` empty states per `FR-013`). |
| `crdt_state_snapshot` | `Structured Document` | Optional | Deferred opaque CRDT/OT collaborative state checkpoint (`MVP-UNR-06`). |
| `generation_status` | `Enum` | Required | `queued`, `processing`, `completed`, `uncertain`, `failed`. |
| `deletion_state` | `Enum` | Required | `active`, `pending_purge`, `purged`. |
| `created_at` | `Timestamp (UTC)` | Required | Creation timestamp. |
| `updated_at` | `Timestamp (UTC)` | Required | Last updated timestamp. |
| `deleted_at` | `Timestamp (UTC)` | Optional | Timestamp when deletion was initiated. |

- **Relationships & Foreign References:** `N:1` to `WORKSPACE`, optional `FOLDER`, optional `STUDY_KIT`, optional `TOPIC`; `M:N` to `SOURCE_ASSET` (`MATERIAL_SOURCE_ASSET`); `1:N` to `MATERIAL_VERSION`, `COMMENT_THREAD`, `SOURCE_CITATION`.
- **Ownership Scope:** Workspace (`workspace_id`).
- **Access & Privacy Classification:** Readable by `WORKSPACE_MEMBER`s; editable/deletable/restorable by `Owner` / `Editor` (`Viewer` read-only).
- **Integrity Constraints:** Composite unique `(workspace_id, material_id)`; `visual_format IS NOT NULL` iff `material_type = 'visual'`; `current_version_number >= 1`; deleting this record **must never** cascade to `SOURCE_ASSET` or shared `EXTRACTED_CHUNK`.
- **Source References:** `PRD.md` `FR-010`–`013`; `MVP_SCOPE.md` `MVP-001`, `MVP-010`, `MVP-011`, `MVP-036`, `MVP-041`; `FRONTEND_BACKEND_AI_COMMUNICATION.md` Sec. 3.3, 7.6, 14.3.

#### 6.4 `MATERIAL_SOURCE_ASSET`
- **Purpose & Responsibilities:** Many-to-many junction mapping each `GENERATED_MATERIAL` to its contributing `SOURCE_ASSET`s so shared source data is protected when one derived material is deleted (`MVP-041`).
- **Primary Identifier:** `(material_id, source_asset_id)` (Composite PK)
- **Logical Attributes:**

| Attribute | Logical Type | Req / Opt | Description |
| :--- | :--- | :--- | :--- |
| `workspace_id` | `Opaque Identifier` | Required | FK -> `WORKSPACE.workspace_id`. |
| `material_id` | `Opaque Identifier` | Required | Composite FK -> `GENERATED_MATERIAL(workspace_id, material_id)`. |
| `source_asset_id` | `Opaque Identifier` | Required | Composite FK -> `SOURCE_ASSET(workspace_id, source_asset_id)`. |

- **Relationships & Foreign References:** Junction between `GENERATED_MATERIAL` and `SOURCE_ASSET` inside `workspace_id`.
- **Ownership Scope:** Workspace (`workspace_id`).
- **Access & Privacy Classification:** Inherits `GENERATED_MATERIAL` workspace access.
- **Integrity Constraints:** Composite PK `(material_id, source_asset_id)`; deleting `GENERATED_MATERIAL` removes only these link rows (`CASCADE` on `material_id`, `RESTRICT` on `source_asset_id`).
- **Source References:** `MVP_SCOPE.md` `MVP-041`; `SYSTEM_ARCHITECTURE.md` Sec. F.2, J.5.

#### 6.5 `MATERIAL_VERSION`
- **Purpose & Responsibilities:** Immutable snapshot history for `GENERATED_MATERIAL`, recording timestamps, editor attribution, and prior states for diffing and rollback (`MVP-011`).
- **Primary Identifier:** `material_version_id` (`Opaque Identifier`)
- **Logical Attributes:**

| Attribute | Logical Type | Req / Opt | Description |
| :--- | :--- | :--- | :--- |
| `material_version_id` | `Opaque Identifier` | Required | Unique version snapshot ID. |
| `material_id` | `Opaque Identifier` | Required | FK -> `GENERATED_MATERIAL.material_id`. |
| `workspace_id` | `Opaque Identifier` | Required | FK -> `WORKSPACE.workspace_id`. |
| `version_number` | `Integer` | Required | Sequential version number (`1, 2, 3...`). |
| `content_payload` | `Structured Document` | Required | Complete immutable snapshot of material content at this version. |
| `edited_by_user_id` | `Opaque Identifier` | Optional | FK -> `USER.user_id` (`NULL` if system AI-generated or editor account deleted). |
| `change_origin` | `Enum` | Required | `ai_generated`, `user_edit`, `collab_checkpoint`, `restore`. |
| `restored_from_version_id` | `Opaque Identifier` | Optional | Self-FK -> `MATERIAL_VERSION.material_version_id` when `change_origin = 'restore'`. |
| `created_at` | `Timestamp (UTC)` | Required | Snapshot creation timestamp. |

- **Relationships & Foreign References:** `N:1` to `GENERATED_MATERIAL`; optional self-FK `restored_from_version_id`.
- **Ownership Scope:** Workspace via `GENERATED_MATERIAL`.
- **Access & Privacy Classification:** Readable by `WORKSPACE_MEMBER`s; restore allowed for `Owner`/`Editor`.
- **Integrity Constraints:** Unique `(material_id, version_number)`; append-only/immutable once written (deleted only when parent `GENERATED_MATERIAL` is deleted).
- **Source References:** `MVP_SCOPE.md` `MVP-011`; `SYSTEM_ARCHITECTURE.md` Sec. G.2; `FRONTEND_BACKEND_AI_COMMUNICATION.md` Sec. 14.3.

#### 6.6 `SOURCE_CITATION`
- **Purpose & Responsibilities:** Links generated outputs, AI answers, Doubt Solver solutions, questions, and flashcards to verified `EXTRACTED_CHUNK` IDs (`AIR-002`, `MVP-009`).
- **Primary Identifier:** `citation_id` (`Opaque Identifier`)
- **Logical Attributes:**

| Attribute | Logical Type | Req / Opt | Description |
| :--- | :--- | :--- | :--- |
| `citation_id` | `Opaque Identifier` | Required | Unique citation ID. |
| `workspace_id` | `Opaque Identifier` | Required | FK -> `WORKSPACE.workspace_id`. |
| `target_type` | `Enum` | Required | `material`, `ai_message`, `doubt_query`, `quiz_question`, `flashcard`. |
| `target_id` | `Opaque Identifier` | Required | Polymorphic ID of the citing artifact (`GENERATED_MATERIAL`, `AI_MESSAGE`, `DOUBT_INTERACTION`, `QUESTION_BANK_ITEM`, or `FLASHCARD`). |
| `chunk_id` | `Opaque Identifier` | Optional | Part of composite FK `(workspace_id, source_asset_id, chunk_id)` -> `EXTRACTED_CHUNK` (`NULL` only if source text was explicitly purged while parent artifact kept). |
| `source_asset_id` | `Opaque Identifier` | Optional | Part of composite FK `(workspace_id, source_asset_id, chunk_id)` -> `EXTRACTED_CHUNK` (guarantees chunk and source asset match in the same workspace). |
| `excerpt_snapshot` | `Text` | Optional | Short verified snippet from the source chunk (cleared/`NULL` when `source_unavailable = true` so purged private source text is not retained). |
| `location_label` | `Text` | Required | Human-readable source pointer (page, slide, timestamp, or `"Source removed"` indicator if `source_unavailable = true`). |
| `source_unavailable` | `Boolean` | Required | True if underlying chunk was explicitly deleted while parent artifact was kept. |
| `verified_by_backend` | `Boolean` | Required | Must be `true` (confirms `chunk_id` existed in retrieved prompt set per `COMM` Sec. 6.3). |

- **Relationships & Foreign References:** Composite `N:1` to `EXTRACTED_CHUNK` (and transitively `SOURCE_ASSET`) inside `workspace_id`; polymorphic link to parent `target_type`/`target_id`.
- **Ownership Scope:** Workspace (`workspace_id`), inheriting private visibility when `target_type` is an Individual `ai_message` or Individual `doubt_query`.
- **Access & Privacy Classification:** Inherits parent `target_type` visibility (citations on Individual AI or Individual Doubt queries are strictly private to `user_id` and must never surface in shared workspace views).
- **Integrity Constraints:** `verified_by_backend = true`; if `source_unavailable = false`, `chunk_id IS NOT NULL`, `source_asset_id IS NOT NULL`, and `excerpt_snapshot IS NOT NULL`; if `source_unavailable = true`, `chunk_id IS NULL`, `source_asset_id IS NULL`, and `excerpt_snapshot IS NULL`; DB-enforceable composite FK `(workspace_id, source_asset_id, chunk_id)` guarantees chunk/source consistency; polymorphic `target_id` is **not** enforced by a standard DB foreign key and must be validated by the application service in the same transaction (and purged immediately when the target artifact is deleted).
- **Source References:** `PRD.md` `FR-025`, `AIR-002`; `MVP_SCOPE.md` `MVP-009`, `MVP-049`; `FRONTEND_BACKEND_AI_COMMUNICATION.md` Sec. 6.3, 7.1–7.6.

---

### Domain 7: AI Conversations, Doubt Solver & Usage Accounting (5 Entities)

#### 7.1 `AI_CONVERSATION`
- **Purpose & Responsibilities:** Represents a grounded Ask AI session in either `individual` (private to student) or `group` (shared workspace) mode, enforcing the 1-YouTube-link-per-chat rule (`MVP-007`).
- **Primary Identifier:** `conversation_id` (`Opaque Identifier`)
- **Logical Attributes:**

| Attribute | Logical Type | Req / Opt | Description |
| :--- | :--- | :--- | :--- |
| `conversation_id` | `Opaque Identifier` | Required | Unique conversation ID (`conv_...`). |
| `workspace_id` | `Opaque Identifier` | Required | FK -> `WORKSPACE.workspace_id`. |
| `owner_user_id` | `Opaque Identifier` | Optional | FK -> `USER.user_id` (required for `individual`; nullable if initiator deleted in `group`). |
| `ai_context` | `Enum` | Required | `individual` or `group`. |
| `visibility_scope` | `Enum` | Required | `private_to_user` or `shared_workspace`. |
| `teaching_mode` | `Enum` | Required | Active mode (`explain`, `deep_learning`, `socratic`, `exam`, `quick_revision`). |
| `output_language` | `Enum` | Required | `en` or `hi`. |
| `youtube_source_asset_id` | `Opaque Identifier` | Optional | Composite FK -> `SOURCE_ASSET(workspace_id, source_asset_id)` enforcing max 1 YouTube link per chat (`MVP-007`). |
| `title` | `Text` | Required | Conversation title. |
| `created_at` | `Timestamp (UTC)` | Required | Creation timestamp. |
| `updated_at` | `Timestamp (UTC)` | Required | Most recent message timestamp. |

- **Relationships & Foreign References:** `N:1` to `WORKSPACE` and `USER`; optional `N:1` to `SOURCE_ASSET` (`youtube_source_asset_id`); `M:N` to `SOURCE_ASSET` via `AI_CONVERSATION_SOURCE`; `1:N` to `AI_MESSAGE`.
- **Ownership Scope:** `individual` -> strictly `owner_user_id`; `group` -> Workspace (`workspace_id`).
- **Access & Privacy Classification:** `individual` readable/writable **only** by `owner_user_id`; `group` readable by all `WORKSPACE_MEMBER`s, promptable by `Owner`/`Editor` only (`Viewer` read-only).
- **Integrity Constraints:** `(ai_context = 'individual' AND visibility_scope = 'private_to_user' AND owner_user_id IS NOT NULL) OR (ai_context = 'group' AND visibility_scope = 'shared_workspace')`; `youtube_source_asset_id` may reference only `asset_kind = 'youtube_video'`; composite unique `(workspace_id, conversation_id)`; application layer verifies active `WORKSPACE_MEMBER` membership for `(workspace_id, owner_user_id)` at creation without cascading deletion of historical `individual` records if membership later ends.
- **Source References:** `MVP_SCOPE.md` `MVP-002`, `MVP-007`, `MVP-017`, `MVP-018`, `MEM-004`; `FRONTEND_BACKEND_AI_COMMUNICATION.md` Sec. 4.3, 5.3, 7.1.

#### 7.2 `AI_CONVERSATION_SOURCE`
- **Purpose & Responsibilities:** Junction scoping multiple uploaded document `SOURCE_ASSET`s (combinable with 1 YouTube source) to an `AI_CONVERSATION` (`MVP-007`).
- **Primary Identifier:** `(conversation_id, source_asset_id)` (Composite PK)
- **Logical Attributes:**

| Attribute | Logical Type | Req / Opt | Description |
| :--- | :--- | :--- | :--- |
| `workspace_id` | `Opaque Identifier` | Required | FK -> `WORKSPACE.workspace_id`. |
| `conversation_id` | `Opaque Identifier` | Required | Composite FK -> `AI_CONVERSATION(workspace_id, conversation_id)`. |
| `source_asset_id` | `Opaque Identifier` | Required | Composite FK -> `SOURCE_ASSET(workspace_id, source_asset_id)`. |

- **Relationships & Foreign References:** Junction between `AI_CONVERSATION` and `SOURCE_ASSET` inside `workspace_id`.
- **Ownership Scope:** Inherits `AI_CONVERSATION`.
- **Access & Privacy Classification:** Inherits `AI_CONVERSATION`.
- **Integrity Constraints:** Composite PK `(conversation_id, source_asset_id)`; same-workspace constraint via `workspace_id`.
- **Source References:** `MVP_SCOPE.md` `MVP-007`; `PRD.md` `FR-024`.

#### 7.3 `AI_MESSAGE`
- **Purpose & Responsibilities:** Stores individual user prompts and verified assistant responses inside an `AI_CONVERSATION`.
- **Primary Identifier:** `message_id` (`Opaque Identifier`)
- **Logical Attributes:**

| Attribute | Logical Type | Req / Opt | Description |
| :--- | :--- | :--- | :--- |
| `message_id` | `Opaque Identifier` | Required | Unique message ID (`msg_...`). |
| `conversation_id` | `Opaque Identifier` | Required | FK -> `AI_CONVERSATION.conversation_id`. |
| `workspace_id` | `Opaque Identifier` | Required | FK -> `WORKSPACE.workspace_id`. |
| `sender_type` | `Enum` | Required | `user` or `assistant`. |
| `author_user_id` | `Opaque Identifier` | Optional | FK -> `USER.user_id` (`NULL` for assistant turns or deleted shared-workspace members). |
| `content_markdown` | `Structured Text` | Required | Message text / grounded answer. |
| `follow_up_prompt` | `Text` | Optional | Optional Socratic/follow-up question (`COMM` Sec. 7.1). |
| `teaching_mode` | `Enum` | Required | Teaching mode applied to this turn. |
| `output_language` | `Enum` | Required | `en` or `hi`. |
| `generation_status` | `Enum` | Required | `completed`, `insufficient_context`, `uncertain`, `failed`. |
| `private_memory_applied` | `Boolean` | Required | Indicates whether user preference memory was injected (must be `false` for `group`). |
| `tokens_used` | `Integer` | Optional | Token count for assistant turn. |
| `latency_ms` | `Integer` | Optional | Response latency in milliseconds. |
| `created_at` | `Timestamp (UTC)` | Required | Message timestamp. |

- **Relationships & Foreign References:** `N:1` to `AI_CONVERSATION`; `1:N` to `SOURCE_CITATION` (`target_type = 'ai_message'`).
- **Ownership Scope:** Inherits `AI_CONVERSATION`.
- **Access & Privacy Classification:** `individual` -> strictly `owner_user_id`; `group` -> Workspace members (`Viewer` read-only).
- **Integrity Constraints:** If parent `AI_CONVERSATION.ai_context = 'group'`, `private_memory_applied` must equal `false`; incomplete cancelled SSE turns are never persisted (`COMM` Sec. 7.1).
- **Source References:** `MVP_SCOPE.md` `MVP-003`, `MVP-017`–`018`, `MEM-004`; `FRONTEND_BACKEND_AI_COMMUNICATION.md` Sec. 7.1.

#### 7.4 `DOUBT_INTERACTION`
- **Purpose & Responsibilities:** Persists multimodal AI Doubt Solver queries (typed, image, handwritten, equation, diagram) and structured solutions (`MVP-035`, `MVP-049`, `COMM` Sec. 7.3).
- **Primary Identifier:** `doubt_id` (`Opaque Identifier`)
- **Logical Attributes:**

| Attribute | Logical Type | Req / Opt | Description |
| :--- | :--- | :--- | :--- |
| `doubt_id` | `Opaque Identifier` | Required | Unique doubt interaction ID (`dbt_...`). |
| `workspace_id` | `Opaque Identifier` | Required | FK -> `WORKSPACE.workspace_id`. |
| `user_id` | `Opaque Identifier` | Optional | FK -> `USER.user_id` (required for `individual`; nullable if deleted in `group`). |
| `ai_context` | `Enum` | Required | `individual` or `group`. |
| `input_type` | `Enum` | Required | `typed`, `image`, `handwritten_image`, `equation`, `diagram`. |
| `image_source_asset_id` | `Opaque Identifier` | Optional | Composite FK -> `SOURCE_ASSET(workspace_id, source_asset_id)` for uploaded doubt image. |
| `typed_context` | `Text` | Optional | Student's typed question or clarification. |
| `recognized_input` | `Structured Text` | Optional | Normalized OCR/math text extracted from visual input. |
| `ocr_confidence` | `Decimal` | Optional | OCR/HWR confidence score. |
| `teaching_mode` | `Enum` | Required | Teaching mode applied. |
| `output_language` | `Enum` | Required | `en` or `hi`. |
| `generation_status` | `Enum` | Required | `completed`, `uncertain`, `insufficient_context`, `failed`. |
| `solution_payload` | `Structured Document` | Optional | Step-by-step solution, underlying concepts, calculations, simpler explanation, similar practice prompt. |
| `uncertainty_notice` | `Text` | Optional | Explicit low-confidence or missing-context disclosure (`MVP-049`). |
| `private_memory_applied` | `Boolean` | Required | Must be `false` when `ai_context = 'group'`. |
| `created_at` | `Timestamp (UTC)` | Required | Creation timestamp. |

- **Relationships & Foreign References:** `N:1` to `WORKSPACE` and `USER`; optional `N:1` to `SOURCE_ASSET` (`image_source_asset_id`); `1:N` to `SOURCE_CITATION` (`target_type = 'doubt_query'`).
- **Ownership Scope:** `individual` -> strictly `user_id`; `group` -> Workspace (`Owner`/`Editor` create, all members read).
- **Access & Privacy Classification:** Strict Group AI privacy isolation (`MEM-004`, `COMM` Sec. 7.3).
- **Integrity Constraints:** If `ai_context = 'group'`, `private_memory_applied = false`; `input_type IN ('typed', 'image', 'handwritten_image', 'equation', 'diagram')`; application layer verifies active `WORKSPACE_MEMBER` membership for `(workspace_id, user_id)` at creation (`Owner`/`Editor` for `group`).
- **Source References:** `MVP_SCOPE.md` `MVP-035`, `MVP-049`, `MEM-004`; `SYSTEM_ARCHITECTURE.md` Sec. L.4; `FRONTEND_BACKEND_AI_COMMUNICATION.md` Sec. 7.3, 14.3.

#### 7.5 `AI_USAGE_LOG`
- **Purpose & Responsibilities:** Records sanitized AI/OCR/HWR token consumption and latency for fair-use quota enforcement and unit-cost telemetry without storing private document text (`COMM` Sec. 6.2, `PRD.md` Sec. 19).
- **Primary Identifier:** `usage_log_id` (`Opaque Identifier`)
- **Logical Attributes:**

| Attribute | Logical Type | Req / Opt | Description |
| :--- | :--- | :--- | :--- |
| `usage_log_id` | `Opaque Identifier` | Required | Unique usage telemetry ID. |
| `user_id` | `Opaque Identifier` | Optional | FK -> `USER.user_id` (anonymized/`NULL` upon account deletion per `MVP-UNR-15`). |
| `workspace_id` | `Opaque Identifier` | Optional | Logical workspace reference (not hard-FK constrained so logs survive workspace deletion if retained per TTL). |
| `feature` | `Enum` | Required | `ingest`, `ocr`, `hwr`, `ask_ai`, `doubt_solver`, `kit_gen`, `quiz_gen`, `short_answer_grade`, `flashcard_gen`, `visual_gen`. |
| `provider_id` | `Text` | Required | Logical provider adapter identifier. |
| `model_tier` | `Text` | Optional | Logical model tier label. |
| `input_tokens` | `Integer` | Required | Input token count (`>= 0`). |
| `output_tokens` | `Integer` | Required | Output token count (`>= 0`). |
| `ocr_pages` | `Integer` | Required | OCR/HWR pages/images processed (`>= 0`). |
| `latency_ms` | `Integer` | Required | Call duration in milliseconds. |
| `request_id` | `Text` | Required | Correlation `X-Request-ID`. |
| `created_at` | `Timestamp (UTC)` | Required | Event timestamp. |

- **Relationships & Foreign References:** Optional `N:1` to `USER`.
- **Ownership Scope:** System Telemetry / Fair-Use Quota Accounting.
- **Access & Privacy Classification:** Internal only; **must never** contain private document text, prompts, or student answers (`PDR-010`).
- **Integrity Constraints:** `input_tokens >= 0`, `output_tokens >= 0`, `ocr_pages >= 0`.
- **Source References:** `PRD.md` `FR-007`, `PDR-010`, Sec. 19; `FRONTEND_BACKEND_AI_COMMUNICATION.md` Sec. 6.2.

---

### Domain 8: Question Bank, Exam Patterns, Quizzes & Assessment History (8 Entities)

#### 8.1 `EXAM_PATTERN`
- **Purpose & Responsibilities:** Stores verified official exam patterns (or user-supplied sample paper patterns) including section rules and negative marking (`MVP-034`, `MVP-052`, `MVP-053`).
- **Primary Identifier:** `exam_pattern_id` (`Opaque Identifier`)
- **Logical Attributes:**

| Attribute | Logical Type | Req / Opt | Description |
| :--- | :--- | :--- | :--- |
| `exam_pattern_id` | `Opaque Identifier` | Required | Unique exam pattern ID (`pat_...`). |
| `workspace_id` | `Opaque Identifier` | Optional | `NULL` for curated global patterns; set for workspace-supplied sample patterns. |
| `exam_code` | `Text` | Required | Exam code (e.g., `GATE_CS`, `JEE_MAIN`, `NEET_UG`, `UPSC_PRELIMS`, `CAT`). |
| `exam_name` | `Text` | Required | Display name. |
| `student_category` | `Enum` | Required | `school`, `college`, or `competitive`. |
| `section_rules_spec` | `Structured Document` | Required | Section structure, allowed formats, and section timing rules. |
| `marking_scheme_spec` | `Structured Document` | Required | Positive and negative marking rules per format. |
| `is_official_verified` | `Boolean` | Required | True only for verified official patterns (`MVP-052`). |
| `needs_confirmation_warning` | `Boolean` | Required | Triggers confirmation prompt when pattern is uncertain or outdated (`MVP-052`). |
| `effective_year` | `Integer` | Optional | Applicable exam year. |

- **Relationships & Foreign References:** Optional `N:1` to `WORKSPACE`; `1:N` to `QUESTION_BANK_ITEM`, `QUIZ`, `EXAM_ATTEMPT`.
- **Ownership Scope:** Global Curated (`workspace_id IS NULL`) or Workspace (`workspace_id`).
- **Access & Privacy Classification:** Global patterns readable by all authenticated users; workspace sample patterns readable by `WORKSPACE_MEMBER`s.
- **Integrity Constraints:** `student_category IN ('school', 'college', 'competitive')`.
- **Source References:** `MVP_SCOPE.md` `MVP-034`, `MVP-052`, `MVP-053`; `SYSTEM_ARCHITECTURE.md` Sec. D.1.

#### 8.2 `QUESTION_BANK_ITEM`
- **Purpose & Responsibilities:** Searchable question repository across verified PYQs, AI-generated questions, and student-created questions with strict provenance separation (`MVP-034`, `MVP-052`).
- **Primary Identifier:** `question_id` (`Opaque Identifier`)
- **Logical Attributes:**

| Attribute | Logical Type | Req / Opt | Description |
| :--- | :--- | :--- | :--- |
| `question_id` | `Opaque Identifier` | Required | Unique question ID (`qb_...` / `q_...`). |
| `workspace_id` | `Opaque Identifier` | Optional | `NULL` for curated global PYQs; set for workspace AI/student questions. |
| `created_by_user_id` | `Opaque Identifier` | Optional | FK -> `USER.user_id` (`NULL` for curated PYQs or deleted author). |
| `topic_id` | `Opaque Identifier` | Optional | Composite FK -> `TOPIC(workspace_id, topic_id)` when workspace-scoped. |
| `canonical_topic_id` | `Opaque Identifier` | Optional | FK -> `CANONICAL_TOPIC.canonical_topic_id`. |
| `exam_pattern_id` | `Opaque Identifier` | Optional | FK -> `EXAM_PATTERN.exam_pattern_id`. |
| `provenance` | `Enum` | Required | `verified_pyq`, `ai_generated`, or `student_created` (`MVP-052`). |
| `exam_name` | `Text` | Optional | Filter tag (`MVP-034` filter 1). |
| `board_or_university` | `Text` | Optional | Filter tag (`MVP-034` filter 2). |
| `subject_name` | `Text` | Required | Filter tag (`MVP-034` filter 3). |
| `chapter_name` | `Text` | Optional | Filter tag (`MVP-034` filter 4). |
| `topic_name` | `Text` | Required | Filter tag (`MVP-034` filter 5). |
| `subtopic_name` | `Text` | Optional | Filter tag (`MVP-034` filter 5b). |
| `difficulty` | `Enum` | Required | `easy`, `medium`, `hard` (`MVP-034` filter 6). |
| `question_format` | `Enum` | Required | `mcq`, `msq`, `nat`, `true_false`, `short_answer`, `long_answer`, `case_based`, `descriptive`, `coding` (`MVP-034` filter 7). |
| `pyq_year` | `Integer` | Optional | Year for verified PYQs (`MVP-034` filter 8). |
| `output_language` | `Enum` | Required | `en` or `hi`. |
| `stem` | `Structured Text` | Required | Question prompt/stem. |
| `options_payload` | `Structured Document` | Optional | Choices/sub-parts where applicable. |
| `correct_answer_or_rubric` | `Structured Document` | Required | Deterministic answer key or short-answer grading rubric (`FR-018`, `AIR-006`). |
| `explanation` | `Structured Text` | Required | Post-answer explanation (`FR-019`, `MVP-033`). |
| `default_marking_rule` | `Structured Document` | Required | Default positive/negative marks. |
| `weak_concept_tag` | `Text` | Optional | Underlying concept label for 5-part remediation (`MVP-033`). |
| `question_version` | `Integer` | Required | Lightweight version counter incremented on edits (`>= 1`). |
| `is_official_pyq_verified` | `Boolean` | Required | True **only** when `provenance = 'verified_pyq'`. |
| `created_at` | `Timestamp (UTC)` | Required | Creation timestamp. |

- **Relationships & Foreign References:** Optional `N:1` to `WORKSPACE`, `TOPIC`, `CANONICAL_TOPIC`, `EXAM_PATTERN`; `M:N` to `QUIZ` (`QUIZ_QUESTION`), `USER` (`QUESTION_BOOKMARK`); `1:N` to `ATTEMPT_RESPONSE`, `SOURCE_CITATION`.
- **Ownership Scope:** Curated global PYQs (`workspace_id IS NULL`) or Workspace (`workspace_id`).
- **Access & Privacy Classification:** Curated PYQs readable by all authenticated users; workspace items readable by `WORKSPACE_MEMBER`s, created/edited by `Owner`/`Editor`.
- **Integrity Constraints:** `provenance IN ('verified_pyq', 'ai_generated', 'student_created')`; if `provenance = 'ai_generated'`, `is_official_pyq_verified` MUST be `false` (`MVP-052`); `verified_pyq` rows are immutable to student edits.
- **Source References:** `PRD.md` `FR-014`–`019`, `AIR-005`–`006`; `MVP_SCOPE.md` `MVP-032`–`034`, `MVP-052`; `FRONTEND_BACKEND_AI_COMMUNICATION.md` Sec. 4.2, 7.4.

#### 8.3 `QUIZ`
- **Purpose & Responsibilities:** Represents a generated practice quiz, custom question set, wrong-question retry set, or full-length mock exam simulation (`MVP-032`, `MVP-034`, `MVP-048`, `MVP-053`).
- **Primary Identifier:** `quiz_id` (`Opaque Identifier`)
- **Logical Attributes:**

| Attribute | Logical Type | Req / Opt | Description |
| :--- | :--- | :--- | :--- |
| `quiz_id` | `Opaque Identifier` | Required | Unique quiz ID (`qz_...`). |
| `workspace_id` | `Opaque Identifier` | Optional | FK -> `WORKSPACE.workspace_id` (`NULL` for personal cross-workspace PYQ/custom sets). |
| `created_by_user_id` | `Opaque Identifier` | Optional | FK -> `USER.user_id`. |
| `exam_pattern_id` | `Opaque Identifier` | Optional | FK -> `EXAM_PATTERN.exam_pattern_id`. |
| `quiz_mode` | `Enum` | Required | `practice_quiz`, `mock_exam`, `custom_set`, `wrong_retry`. |
| `title` | `Text` | Required | Quiz/mock exam title. |
| `output_language` | `Enum` | Required | `en` or `hi`. |
| `teaching_mode` | `Enum` | Optional | Teaching mode used during generation. |
| `time_limit_sec` | `Integer` | Optional | Total exam timer duration if timed. |
| `is_timed` | `Boolean` | Required | True for timed practice/mock exams (`MVP-034`, `MVP-053`). |
| `pattern_confirmed_by_user` | `Boolean` | Required | Confirms student acknowledgment when pattern was uncertain (`MVP-052`). |
| `generation_status` | `Enum` | Required | `queued`, `processing`, `completed`, `failed`. |
| `created_at` | `Timestamp (UTC)` | Required | Creation timestamp. |

- **Relationships & Foreign References:** Optional `N:1` to `WORKSPACE` and `EXAM_PATTERN`; `1:N` to `QUIZ_SECTION`, `QUIZ_QUESTION`, `EXAM_ATTEMPT`.
- **Ownership Scope:** Workspace (`workspace_id`) when workspace-scoped; otherwise Private (`created_by_user_id`).
- **Access & Privacy Classification:** Workspace quizzes readable by all `WORKSPACE_MEMBER`s (including `Viewer` taking quizzes privately); generated in shared workspaces by `Owner`/`Editor` only (`COMM` Sec. 5.3, 7.4).
- **Integrity Constraints:** If `workspace_id IS NULL`, `created_by_user_id IS NOT NULL`; `time_limit_sec > 0` when `is_timed = true`; if `exam_pattern_id` is set, referenced `EXAM_PATTERN` must be global (`workspace_id IS NULL`) or belong to the same `workspace_id` (enforced by application/service validation).
- **Source References:** `MVP_SCOPE.md` `MVP-032`, `MVP-034`, `MVP-048`, `MVP-052`, `MVP-053`; `FRONTEND_BACKEND_AI_COMMUNICATION.md` Sec. 7.4, 14.4.

#### 8.4 `QUIZ_SECTION`
- **Purpose & Responsibilities:** Defines exam sections inside full-length mock exam simulations (`MVP-053`).
- **Primary Identifier:** `quiz_section_id` (`Opaque Identifier`)
- **Logical Attributes:**

| Attribute | Logical Type | Req / Opt | Description |
| :--- | :--- | :--- | :--- |
| `quiz_section_id` | `Opaque Identifier` | Required | Unique quiz section ID. |
| `quiz_id` | `Opaque Identifier` | Required | FK -> `QUIZ.quiz_id`. |
| `title` | `Text` | Required | Section name (e.g., Physics, Quantitative Aptitude). |
| `section_order` | `Integer` | Required | Sequential display order (`>= 1`). |
| `time_limit_sec` | `Integer` | Optional | Optional per-section timer limit (`MVP-053`). |

- **Relationships & Foreign References:** `N:1` to `QUIZ`; `1:N` to `QUIZ_QUESTION`, `ATTEMPT_RESPONSE`.
- **Ownership Scope:** Inherits `QUIZ`.
- **Access & Privacy Classification:** Inherits `QUIZ`.
- **Integrity Constraints:** Unique `(quiz_id, section_order)`; composite unique `(quiz_id, quiz_section_id)`.
- **Source References:** `MVP_SCOPE.md` `MVP-053`.

#### 8.5 `QUIZ_QUESTION`
- **Purpose & Responsibilities:** Junction linking `QUIZ` (and optional `QUIZ_SECTION`) to `QUESTION_BANK_ITEM`s with quiz-specific order and marking rules.
- **Primary Identifier:** `quiz_question_id` (`Opaque Identifier`)
- **Logical Attributes:**

| Attribute | Logical Type | Req / Opt | Description |
| :--- | :--- | :--- | :--- |
| `quiz_question_id` | `Opaque Identifier` | Required | Unique quiz-item mapping ID. |
| `quiz_id` | `Opaque Identifier` | Required | FK -> `QUIZ.quiz_id`. |
| `quiz_section_id` | `Opaque Identifier` | Optional | Composite FK -> `QUIZ_SECTION(quiz_id, quiz_section_id)`. |
| `question_id` | `Opaque Identifier` | Required | FK -> `QUESTION_BANK_ITEM.question_id`. |
| `display_order` | `Integer` | Required | Question order within quiz/section. |
| `positive_marks` | `Decimal` | Required | Marks awarded for correct answer (`>= 0`). |
| `negative_marks` | `Decimal` | Required | Marks deducted for wrong answer (`>= 0`, `MVP-034`). |

- **Relationships & Foreign References:** `N:1` to `QUIZ`, optional `QUIZ_SECTION`, and `QUESTION_BANK_ITEM`.
- **Ownership Scope:** Inherits `QUIZ`.
- **Access & Privacy Classification:** Inherits `QUIZ`.
- **Integrity Constraints:** Unique `(quiz_id, question_id)`; unique `(quiz_id, display_order)`; `positive_marks >= 0`, `negative_marks >= 0`; referenced `QUESTION_BANK_ITEM` must be either global (`workspace_id IS NULL`) or belong to the same `workspace_id` as the parent `QUIZ` (never cross-workspace; enforced by application/service validation).
- **Source References:** `MVP_SCOPE.md` `MVP-034`, `MVP-053`.

#### 8.6 `QUESTION_BOOKMARK`
- **Purpose & Responsibilities:** Records a student's bookmarked questions for quick review or custom question-set assembly (`MVP-048`).
- **Primary Identifier:** `(user_id, question_id)` (Composite PK)
- **Logical Attributes:**

| Attribute | Logical Type | Req / Opt | Description |
| :--- | :--- | :--- | :--- |
| `user_id` | `Opaque Identifier` | Required | FK -> `USER.user_id`. |
| `question_id` | `Opaque Identifier` | Required | FK -> `QUESTION_BANK_ITEM.question_id`. |
| `workspace_id` | `Opaque Identifier` | Optional | Context workspace if bookmarked from a workspace. |
| `created_at` | `Timestamp (UTC)` | Required | Bookmark timestamp. |

- **Relationships & Foreign References:** `N:1` to `USER` and `QUESTION_BANK_ITEM`.
- **Ownership Scope:** Strictly Private (`user_id`).
- **Access & Privacy Classification:** Strictly Private (`user_id` only).
- **Integrity Constraints:** Composite PK `(user_id, question_id)`; if `workspace_id` is non-null, application layer verifies `(workspace_id, user_id)` membership and that `QUESTION_BANK_ITEM.workspace_id` matches `workspace_id` (or is global `NULL`).
- **Source References:** `MVP_SCOPE.md` `MVP-048`.

#### 8.7 `EXAM_ATTEMPT`
- **Purpose & Responsibilities:** Records an individual student's practice quiz or full-length timed mock exam attempt, including section timing, manual/auto-submission status, and aggregate score (`FR-020`, `MVP-048`, `MVP-053`).
- **Primary Identifier:** `attempt_id` (`Opaque Identifier`)
- **Logical Attributes:**

| Attribute | Logical Type | Req / Opt | Description |
| :--- | :--- | :--- | :--- |
| `attempt_id` | `Opaque Identifier` | Required | Unique attempt ID. |
| `user_id` | `Opaque Identifier` | Required | FK -> `USER.user_id` (strictly private owner). |
| `quiz_id` | `Opaque Identifier` | Optional | FK -> `QUIZ.quiz_id` (`NULL` if source quiz/workspace later deleted). |
| `quiz_title_snapshot` | `Text` | Required | Immutable snapshot of quiz/mock title at attempt time so test history remains legible if `quiz_id` becomes `NULL` (`MVP-048`). |
| `exam_pattern_id` | `Opaque Identifier` | Optional | FK -> `EXAM_PATTERN.exam_pattern_id`. |
| `workspace_id` | `Opaque Identifier` | Optional | Informational context (`NULL` if source workspace deleted). |
| `attempt_status` | `Enum` | Required | `in_progress`, `submitted`, `auto_submitted`. |
| `started_at` | `Timestamp (UTC)` | Required | Attempt start timestamp. |
| `submitted_at` | `Timestamp (UTC)` | Optional | Submission or timer-expiration timestamp. |
| `total_time_sec` | `Integer` | Optional | Total elapsed study/exam duration. |
| `raw_score` | `Decimal` | Optional | Deterministic net score (including negative marking). |
| `max_score` | `Decimal` | Optional | Maximum possible score for the attempt. |
| `accuracy_percent` | `Decimal` | Optional | Deterministic accuracy percentage (`0.0`–`100.0`). |
| `section_states_payload` | `Structured Document` | Optional | Per-section submission & remaining-time state (`MVP-053`). |

- **Relationships & Foreign References:** `N:1` to `USER`; optional `N:1` to `QUIZ` (`ON DELETE SET NULL`) and `EXAM_PATTERN`; `1:N` to `ATTEMPT_RESPONSE`.
- **Ownership Scope:** **Strictly Private (`user_id`)** — even when `quiz_id` belongs to a shared workspace (`MEM-004`, `COMM` Sec. 5.3).
- **Access & Privacy Classification:** Strictly Private (`user_id` only); never readable by workspace `Owner`, `Editor`, other `Viewer`s, or Group AI.
- **Integrity Constraints:** Composite unique `(user_id, attempt_id)` for child FK ownership consistency; `attempt_status IN ('in_progress', 'submitted', 'auto_submitted')`; multiple independent attempts per `(user_id, quiz_id)` are explicitly permitted (`MVP-048`); at creation, application layer verifies `user_id` is an active `WORKSPACE_MEMBER` if `quiz_id`/`workspace_id` is workspace-scoped.
- **Source References:** `PRD.md` `FR-020`, `AIR-007`; `MVP_SCOPE.md` `MVP-048`, `MVP-053`, `MEM-004`; `FRONTEND_BACKEND_AI_COMMUNICATION.md` Sec. 5.3, 14.4.

#### 8.8 `ATTEMPT_RESPONSE`
- **Purpose & Responsibilities:** Records per-question student answers, mark-for-review state, deterministic or rubric-AI grading outcomes, attempt-time question snapshots, and 5-part wrong-answer remediation metadata (`FR-020`, `MVP-032`, `MVP-033`, `MVP-053`).
- **Primary Identifier:** `attempt_response_id` (`Opaque Identifier`)
- **Logical Attributes:**

| Attribute | Logical Type | Req / Opt | Description |
| :--- | :--- | :--- | :--- |
| `attempt_response_id` | `Opaque Identifier` | Required | Unique per-question response ID. |
| `attempt_id` | `Opaque Identifier` | Required | Composite FK -> `EXAM_ATTEMPT(user_id, attempt_id)`. |
| `user_id` | `Opaque Identifier` | Required | FK -> `USER.user_id` (enforces ownership consistency with parent attempt). |
| `question_id` | `Opaque Identifier` | Optional | FK -> `QUESTION_BANK_ITEM.question_id` (`NULL` if source question deleted). |
| `quiz_section_id` | `Opaque Identifier` | Optional | FK -> `QUIZ_SECTION.quiz_section_id`. |
| `question_snapshot_payload` | `Structured Document` | Required | Immutable snapshot of stem, options, expected answer/rubric, and explanation at attempt time. |
| `marking_rule_snapshot` | `Structured Document` | Required | Immutable positive/negative marking rule at attempt time. |
| `student_answer_payload` | `Structured Document` | Optional | Student's selected option(s), numeric value, or short/long text answer. |
| `is_marked_for_review` | `Boolean` | Required | Exam simulation mark-for-review toggle (`MVP-053`). |
| `grading_mode` | `Enum` | Required | `deterministic` (MCQ/MSQ/NAT/True-False) or `rubric_ai` (Short Answer). |
| `outcome` | `Enum` | Required | `correct`, `partially_correct`, `incorrect`, `unanswered`. |
| `marks_awarded` | `Decimal` | Required | Net marks awarded/deducted for this question. |
| `ai_feedback` | `Text` | Optional | Concise rubric-based short-answer feedback (`FR-018`). |
| `weak_concept_flagged` | `Text` | Optional | Weak concept identified for 5-part remediation (`MVP-033`). |
| `time_spent_sec` | `Integer` | Optional | Time spent on question. |
| `answered_at` | `Timestamp (UTC)` | Optional | Response timestamp. |

- **Relationships & Foreign References:** `N:1` to `EXAM_ATTEMPT` via `(user_id, attempt_id)`; optional `N:1` to `QUESTION_BANK_ITEM` and `QUIZ_SECTION`.
- **Ownership Scope:** **Strictly Private (`user_id`)**.
- **Access & Privacy Classification:** Strictly Private (`user_id` only); never exposed to workspace collaborators or Group AI (`MEM-004`).
- **Integrity Constraints:** Composite FK `(user_id, attempt_id)` guarantees response owner matches attempt owner; unique `(attempt_id, question_id)` per attempt; `question_snapshot_payload` immutable post-submission.
- **Source References:** `PRD.md` `FR-017`–`020`, `AIR-006`–`007`; `TARGET_USERS_AND_PROBLEMS.md` Sec. 5.4; `MVP_SCOPE.md` `MVP-032`, `MVP-033`, `MVP-053`, `MEM-004`.

---

### Domain 9: Flashcards & Spaced Repetition (5 Entities)

#### 9.1 `FLASHCARD_DECK`
- **Purpose & Responsibilities:** Workspace collection of topic flashcards produced by generation runs or manual authoring (`COMM` Sec. 7.5, 14.4).
- **Primary Identifier:** `deck_id` (`Opaque Identifier`)
- **Logical Attributes:**

| Attribute | Logical Type | Req / Opt | Description |
| :--- | :--- | :--- | :--- |
| `deck_id` | `Opaque Identifier` | Required | Unique deck ID (`dck_...`). |
| `workspace_id` | `Opaque Identifier` | Required | FK -> `WORKSPACE.workspace_id`. |
| `folder_id` | `Opaque Identifier` | Optional | Composite FK -> `FOLDER(workspace_id, folder_id)`. |
| `study_kit_id` | `Opaque Identifier` | Optional | Composite FK -> `STUDY_KIT(workspace_id, study_kit_id)`. |
| `created_by_user_id` | `Opaque Identifier` | Optional | FK -> `USER.user_id`. |
| `title` | `Text` | Required | Deck title. |
| `output_language` | `Enum` | Required | `en` or `hi`. |
| `teaching_mode` | `Enum` | Optional | Teaching mode applied during generation. |
| `generation_status` | `Enum` | Required | `queued`, `processing`, `completed`, `failed`. |
| `created_at` | `Timestamp (UTC)` | Required | Creation timestamp. |

- **Relationships & Foreign References:** `N:1` to `WORKSPACE`, optional `FOLDER`, optional `STUDY_KIT`; `1:N` to `FLASHCARD`.
- **Ownership Scope:** Workspace (`workspace_id`).
- **Access & Privacy Classification:** Readable by all `WORKSPACE_MEMBER`s; created/deleted by `Owner`/`Editor`.
- **Integrity Constraints:** Composite unique `(workspace_id, deck_id)`.
- **Source References:** `PRD.md` `FR-021`; `FRONTEND_BACKEND_AI_COMMUNICATION.md` Sec. 7.5, 14.4.

#### 9.2 `FLASHCARD`
- **Purpose & Responsibilities:** Two-sided active-recall flashcard mapped to a topic and citations (`FR-021`), editable without breaking user spaced-repetition schedules (`MVP-010`).
- **Primary Identifier:** `flashcard_id` (`Opaque Identifier`)
- **Logical Attributes:**

| Attribute | Logical Type | Req / Opt | Description |
| :--- | :--- | :--- | :--- |
| `flashcard_id` | `Opaque Identifier` | Required | Unique flashcard ID (`fc_...`). |
| `deck_id` | `Opaque Identifier` | Required | Composite FK -> `FLASHCARD_DECK(workspace_id, deck_id)`. |
| `workspace_id` | `Opaque Identifier` | Required | FK -> `WORKSPACE.workspace_id`. |
| `topic_id` | `Opaque Identifier` | Optional | Composite FK -> `TOPIC(workspace_id, topic_id)`. |
| `front_markdown` | `Structured Text` | Required | Prompt/term/question side. |
| `back_markdown` | `Structured Text` | Required | Answer/explanation side. |
| `current_version_number` | `Integer` | Required | Lightweight edit version counter (`>= 1`). |
| `last_edited_by_user_id` | `Opaque Identifier` | Optional | FK -> `USER.user_id`. |
| `deletion_state` | `Enum` | Required | `active`, `pending_purge`, `purged`. |
| `updated_at` | `Timestamp (UTC)` | Required | Last updated timestamp. |
| `deleted_at` | `Timestamp (UTC)` | Optional | Timestamp when flashcard deletion was initiated. |

- **Relationships & Foreign References:** `N:1` to `FLASHCARD_DECK` and optional `TOPIC`; `1:N` to `FLASHCARD_REVISION`, `REVISION_SCHEDULE`, `SOURCE_CITATION`.
- **Ownership Scope:** Workspace (`workspace_id`).
- **Access & Privacy Classification:** Readable by `WORKSPACE_MEMBER`s; editable by `Owner`/`Editor`.
- **Integrity Constraints:** Composite unique `(workspace_id, flashcard_id)`; `current_version_number >= 1`.
- **Source References:** `PRD.md` `FR-021`; `MVP_SCOPE.md` `MVP-010`, `MVP-011`.

#### 9.3 `FLASHCARD_REVISION` *(Approved Architectural Decision — Refinement Area 5)*
- **Purpose & Responsibilities:** Lightweight per-card edit audit and restore history so typo/OCR fixes on individual cards do not force full-deck snapshots or disrupt active `REVISION_SCHEDULE` links.
- **Primary Identifier:** `flashcard_revision_id` (`Opaque Identifier`)
- **Logical Attributes:**

| Attribute | Logical Type | Req / Opt | Description |
| :--- | :--- | :--- | :--- |
| `flashcard_revision_id` | `Opaque Identifier` | Required | Unique card revision ID. |
| `flashcard_id` | `Opaque Identifier` | Required | FK -> `FLASHCARD.flashcard_id`. |
| `version_number` | `Integer` | Required | Sequential card version (`1, 2, 3...`). |
| `front_markdown` | `Structured Text` | Required | Front content at this revision. |
| `back_markdown` | `Structured Text` | Required | Back content at this revision. |
| `edited_by_user_id` | `Opaque Identifier` | Optional | FK -> `USER.user_id` (`NULL` if system-generated or deleted user). |
| `created_at` | `Timestamp (UTC)` | Required | Revision timestamp. |

- **Relationships & Foreign References:** `N:1` to `FLASHCARD`.
- **Ownership Scope:** Workspace via `FLASHCARD`.
- **Access & Privacy Classification:** Inherits `FLASHCARD`.
- **Integrity Constraints:** Unique `(flashcard_id, version_number)`; immutable once recorded.
- **Source References:** `MVP_SCOPE.md` `MVP-010`, `MVP-011`; Task 1.6 Approved Architectural Decision (Refinement Area 5).

#### 9.4 `REVISION_SCHEDULE`
- **Purpose & Responsibilities:** Maintains each user's private spaced-repetition scheduling state per flashcard or weak topic (`FR-023`, `APR-006`). *(Exact SM-2 vs. FSRS parameters remain open in `MVP-UNR-09`.)*
- **Primary Identifier:** `revision_schedule_id` (`Opaque Identifier`)
- **Logical Attributes:**

| Attribute | Logical Type | Req / Opt | Description |
| :--- | :--- | :--- | :--- |
| `revision_schedule_id` | `Opaque Identifier` | Required | Unique schedule ID. |
| `user_id` | `Opaque Identifier` | Required | FK -> `USER.user_id`. |
| `target_type` | `Enum` | Required | `flashcard` or `topic`. |
| `flashcard_id` | `Opaque Identifier` | Optional | FK -> `FLASHCARD.flashcard_id` (required iff `target_type = 'flashcard'`). |
| `topic_id` | `Opaque Identifier` | Optional | FK -> `TOPIC.topic_id` (required iff `target_type = 'topic'`). |
| `algorithm_type` | `Enum` | Required | Placeholder pending `MVP-UNR-09` (`sm2`, `fsrs`, `unassigned`). |
| `ease_or_stability_state` | `Structured Document` | Required | Neutral algorithm state container (e.g., ease factor/interval or stability/difficulty). |
| `interval_days` | `Decimal` | Required | Current scheduled review interval in days (`>= 0`). |
| `repetition_count` | `Integer` | Required | Successful review count (`>= 0`). |
| `lapse_count` | `Integer` | Required | Lapses/forgotten count (`>= 0`). |
| `next_review_at` | `Timestamp (UTC)` | Required | Next due review timestamp. |
| `last_reviewed_at` | `Timestamp (UTC)` | Optional | Timestamp of most recent review. |

- **Relationships & Foreign References:** `N:1` to `USER`; `N:1` to `FLASHCARD` or `TOPIC`; `1:N` to `FLASHCARD_REVIEW_LOG`.
- **Ownership Scope:** **Strictly Private (`user_id`)**.
- **Access & Privacy Classification:** Strictly Private (`user_id` only); never shared with workspace collaborators (`MEM-004`).
- **Integrity Constraints:** `(target_type = 'flashcard' AND flashcard_id IS NOT NULL AND topic_id IS NULL) OR (target_type = 'topic' AND topic_id IS NOT NULL AND flashcard_id IS NULL)`; unique `(user_id, target_type, flashcard_id)` and `(user_id, target_type, topic_id)`; composite unique `(user_id, revision_schedule_id)`; application layer verifies `user_id` is an active `WORKSPACE_MEMBER` of the referenced `FLASHCARD` or `TOPIC` workspace before creating/reviewing schedules.
- **Source References:** `PRD.md` `FR-022`–`023`, `APR-006`, `OQ-08`; `MVP_SCOPE.md` `MVP-023`, `MVP-UNR-09`, `MEM-004`.

#### 9.5 `FLASHCARD_REVIEW_LOG`
- **Purpose & Responsibilities:** Append-only log of flashcard recall ratings, supporting deterministic analytics, offline `client_event_id` replay, and anti-guessing checks (`FR-022`, `MVP-047`).
- **Primary Identifier:** `review_log_id` (`Opaque Identifier`)
- **Logical Attributes:**

| Attribute | Logical Type | Req / Opt | Description |
| :--- | :--- | :--- | :--- |
| `review_log_id` | `Opaque Identifier` | Required | Unique review event ID. |
| `user_id` | `Opaque Identifier` | Required | FK -> `USER.user_id`. |
| `revision_schedule_id` | `Opaque Identifier` | Optional | Composite FK -> `REVISION_SCHEDULE(user_id, revision_schedule_id)` (`NULL` if source card/workspace deleted). |
| `flashcard_id` | `Opaque Identifier` | Optional | FK -> `FLASHCARD.flashcard_id` (`NULL` if source card/workspace deleted). |
| `recall_rating` | `Enum` | Required | Recall outcome (`again`, `hard`, `good`, `easy` / pending `MVP-UNR-09` scale). |
| `response_time_ms` | `Integer` | Optional | Client-measured response duration (`COMM` Sec. 10.2). |
| `client_event_id` | `Opaque Identifier` | Optional | UUIDv4 idempotency key from offline sync queue (`MVP-047`). |
| `reviewed_at` | `Timestamp (UTC)` | Required | Authoritative review timestamp. |

- **Relationships & Foreign References:** `N:1` to `USER`, optional `REVISION_SCHEDULE`, optional `FLASHCARD`.
- **Ownership Scope:** **Strictly Private (`user_id`)**.
- **Access & Privacy Classification:** Strictly Private (`user_id` only).
- **Integrity Constraints:** Unique `(user_id, client_event_id)` when `client_event_id IS NOT NULL`.
- **Source References:** `PRD.md` `FR-022`, `APR-007`; `MVP_SCOPE.md` `MVP-029`, `MVP-047`; `FRONTEND_BACKEND_AI_COMMUNICATION.md` Sec. 10.2.

---

### Domain 10: Analytics, Mastery, Goals, Adaptive Planner, Timer & Gamification (12 Entities)

#### 10.1 `TOPIC_MASTERY`
- **Purpose & Responsibilities:** Stores deterministic per-user, per-workspace-topic mastery metrics and weak-topic flags (`APR-004`, `MVP-024`).
- **Primary Identifier:** `topic_mastery_id` (`Opaque Identifier`)
- **Logical Attributes:**

| Attribute | Logical Type | Req / Opt | Description |
| :--- | :--- | :--- | :--- |
| `topic_mastery_id` | `Opaque Identifier` | Required | Unique mastery record ID. |
| `user_id` | `Opaque Identifier` | Required | FK -> `USER.user_id`. |
| `workspace_id` | `Opaque Identifier` | Required | FK -> `WORKSPACE.workspace_id`. |
| `topic_id` | `Opaque Identifier` | Required | Composite FK -> `TOPIC(workspace_id, topic_id)`. |
| `attempts_count` | `Integer` | Required | Total recorded responses for this topic (`>= 0`). |
| `correct_count` | `Integer` | Required | Recorded correct responses (`>= 0`). |
| `accuracy_percent` | `Decimal` | Required | Deterministic accuracy (`0.0`–`100.0`). |
| `is_weak_topic` | `Boolean` | Required | Deterministic weak-topic flag (`APR-004`). |
| `weak_concepts_list` | `Structured Document` | Optional | Aggregated weak-concept tags from wrong answers. |
| `last_assessed_at` | `Timestamp (UTC)` | Optional | Timestamp of latest assessment event. |

- **Relationships & Foreign References:** `N:1` to `USER` and `TOPIC`.
- **Ownership Scope:** **Strictly Private (`user_id`)**.
- **Access & Privacy Classification:** Strictly Private (`MEM-004`); never visible to other workspace members or Group AI.
- **Integrity Constraints:** Unique `(user_id, topic_id)`; `correct_count <= attempts_count`.
- **Source References:** `PRD.md` `APR-004`, `APR-007`; `MVP_SCOPE.md` `MVP-024`, `MEM-004`.

#### 10.2 `CANONICAL_TOPIC_MASTERY` *(Approved Architectural Decision — Refinement Area 4)*
- **Purpose & Responsibilities:** Aggregates deterministic personal mastery for a student across multiple workspaces whenever workspace `TOPIC`s or `QUESTION_BANK_ITEM`s map to a shared `CANONICAL_TOPIC` (`MVP-021`, `MEM-004`).
- **Primary Identifier:** `canonical_mastery_id` (`Opaque Identifier`)
- **Logical Attributes:**

| Attribute | Logical Type | Req / Opt | Description |
| :--- | :--- | :--- | :--- |
| `canonical_mastery_id` | `Opaque Identifier` | Required | Unique canonical mastery ID. |
| `user_id` | `Opaque Identifier` | Required | FK -> `USER.user_id`. |
| `canonical_topic_id` | `Opaque Identifier` | Required | FK -> `CANONICAL_TOPIC.canonical_topic_id`. |
| `attempts_count` | `Integer` | Required | Total recorded responses across user's workspaces (`>= 0`). |
| `correct_count` | `Integer` | Required | Total correct responses (`>= 0`). |
| `accuracy_percent` | `Decimal` | Required | Deterministic cross-workspace accuracy (`0.0`–`100.0`). |
| `is_weak_topic` | `Boolean` | Required | Deterministic weak-topic flag. |
| `last_assessed_at` | `Timestamp (UTC)` | Optional | Latest assessment timestamp. |

- **Relationships & Foreign References:** `N:1` to `USER` and `CANONICAL_TOPIC`.
- **Ownership Scope:** **Strictly Private (`user_id`)**.
- **Access & Privacy Classification:** Strictly Private (`user_id` only); never readable from workspace-level views or Group AI; survives individual workspace deletion.
- **Integrity Constraints:** Unique `(user_id, canonical_topic_id)`; `correct_count <= attempts_count`.
- **Source References:** `MVP_SCOPE.md` `MVP-021`, `MVP-024`, `MEM-004`; Task 1.6 Approved Architectural Decision (Refinement Area 4).

#### 10.3 `PREPARATION_SNAPSHOT`
- **Purpose & Responsibilities:** Stores deterministic Preparation Score outputs and enforces the neutral `insufficient_data` gate until minimum assessment data exists (`APR-001`–`003`, `MVP-025`). *(Exact formula and threshold pending `MVP-UNR-09` / `OQ-07`.)*
- **Primary Identifier:** `snapshot_id` (`Opaque Identifier`)
- **Logical Attributes:**

| Attribute | Logical Type | Req / Opt | Description |
| :--- | :--- | :--- | :--- |
| `snapshot_id` | `Opaque Identifier` | Required | Unique snapshot ID. |
| `user_id` | `Opaque Identifier` | Required | FK -> `USER.user_id`. |
| `scope_type` | `Enum` | Required | `overall`, `workspace`, or `syllabus`. |
| `scope_id` | `Opaque Identifier` | Optional | `workspace_id` or `syllabus_id` (`NULL` when `scope_type = 'overall'`). |
| `readiness_state` | `Enum` | Required | `insufficient_data` or `computed`. |
| `score_value` | `Decimal` | Optional | Numeric deterministic score (`NULL` when `readiness_state = 'insufficient_data'`). |
| `assessment_count_basis` | `Integer` | Required | Number of recorded assessment items evaluated (`>= 0`). |
| `computed_at` | `Timestamp (UTC)` | Required | Computation timestamp. |

- **Relationships & Foreign References:** `N:1` to `USER`.
- **Ownership Scope:** **Strictly Private (`user_id`)** — even when `scope_type = 'workspace'`.
- **Access & Privacy Classification:** Strictly Private (`MEM-004`); never invented by AI (`AIR-007`), always paired in UI with the no-exam-guarantee disclaimer (`APR-002`).
- **Integrity Constraints:** `(readiness_state = 'insufficient_data' AND score_value IS NULL) OR (readiness_state = 'computed' AND score_value IS NOT NULL)`; unique `(user_id, scope_type, scope_id)`.
- **Source References:** `PRD.md` `AIR-007`, `APR-001`–`003`, `OQ-07`; `MVP_SCOPE.md` `MVP-025`, `MVP-UNR-09`, `MEM-004`.

#### 10.4 `LEARNING_GOAL`
- **Purpose & Responsibilities:** Stores multiple simultaneous student learning goals with target dates and adaptive planner styles (`Flexible`, `Balanced`, `Intensive`) (`MVP-026`). *(Exact goal-type granularity open in `TU-OQ-08`.)*
- **Primary Identifier:** `goal_id` (`Opaque Identifier`)
- **Logical Attributes:**

| Attribute | Logical Type | Req / Opt | Description |
| :--- | :--- | :--- | :--- |
| `goal_id` | `Opaque Identifier` | Required | Unique goal ID. |
| `user_id` | `Opaque Identifier` | Required | FK -> `USER.user_id`. |
| `workspace_id` | `Opaque Identifier` | Optional | Optional linked workspace (required when `syllabus_id IS NOT NULL`). |
| `syllabus_id` | `Opaque Identifier` | Optional | Optional composite FK -> `SYLLABUS(workspace_id, syllabus_id)`. |
| `title` | `Text` | Required | Goal name/description. |
| `goal_type` | `Enum` | Optional | Placeholder pending `TU-OQ-08` (`daily_target`, `exam_target_date`, `syllabus_completion`, `custom`). |
| `planner_style` | `Enum` | Required | `flexible`, `balanced`, or `intensive` (`MVP-026`). |
| `target_date` | `Date` | Optional | Goal target date. |
| `status` | `Enum` | Required | `active`, `completed`, `paused`, `archived`. |
| `created_at` | `Timestamp (UTC)` | Required | Creation timestamp. |

- **Relationships & Foreign References:** `N:1` to `USER`; `1:N` to `GOAL_MILESTONE`, `STUDY_PLAN_TASK`, `PLAN_ADJUSTMENT_PROPOSAL`, `REMINDER_RULE`.
- **Ownership Scope:** **Strictly Private (`user_id`)**.
- **Access & Privacy Classification:** Strictly Private (`MEM-004`).
- **Integrity Constraints:** Composite unique `(user_id, goal_id)`; `planner_style IN ('flexible', 'balanced', 'intensive')`; if `syllabus_id IS NOT NULL`, `workspace_id IS NOT NULL` and `(workspace_id, syllabus_id)` must reference `SYLLABUS(workspace_id, syllabus_id)` (plus application check verifying `WORKSPACE_MEMBER` at linkage time).
- **Source References:** `PRD.md` `FR-029`; `TARGET_USERS_AND_PROBLEMS.md` `TU-OQ-08`; `MVP_SCOPE.md` `MVP-026`, `MEM-004`.

#### 10.5 `GOAL_MILESTONE`
- **Purpose & Responsibilities:** Tracks discrete sub-milestones under a `LEARNING_GOAL` (`MVP-026`).
- **Primary Identifier:** `milestone_id` (`Opaque Identifier`)
- **Logical Attributes:**

| Attribute | Logical Type | Req / Opt | Description |
| :--- | :--- | :--- | :--- |
| `milestone_id` | `Opaque Identifier` | Required | Unique milestone ID. |
| `goal_id` | `Opaque Identifier` | Required | Composite FK -> `LEARNING_GOAL(user_id, goal_id)`. |
| `user_id` | `Opaque Identifier` | Required | FK -> `USER.user_id`. |
| `title` | `Text` | Required | Milestone label. |
| `target_date` | `Date` | Optional | Milestone target date. |
| `is_completed` | `Boolean` | Required | Completion flag. |
| `completed_at` | `Timestamp (UTC)` | Optional | Completion timestamp. |
| `sort_order` | `Integer` | Required | Display order within goal. |

- **Relationships & Foreign References:** `N:1` to `LEARNING_GOAL` via `(user_id, goal_id)`.
- **Ownership Scope:** **Strictly Private (`user_id`)**.
- **Access & Privacy Classification:** Strictly Private.
- **Integrity Constraints:** Composite FK `(user_id, goal_id)` guarantees milestone owner matches goal owner.
- **Source References:** `MVP_SCOPE.md` `MVP-026`.

#### 10.6 `STUDY_PLAN_TASK`
- **Purpose & Responsibilities:** Represents scheduled study sessions, revision blocks, exam dates, and deadlines in the student's adaptive planner, with UTC + IANA timezone persistence for two-way Google Calendar sync (`MVP-026`, `MVP-028`, `SYS-ARCH` I.1).
- **Primary Identifier:** `plan_task_id` (`Opaque Identifier`)
- **Logical Attributes:**

| Attribute | Logical Type | Req / Opt | Description |
| :--- | :--- | :--- | :--- |
| `plan_task_id` | `Opaque Identifier` | Required | Unique study plan task ID. |
| `user_id` | `Opaque Identifier` | Required | FK -> `USER.user_id`. |
| `goal_id` | `Opaque Identifier` | Optional | Composite FK -> `LEARNING_GOAL(user_id, goal_id)`. |
| `topic_id` | `Opaque Identifier` | Optional | FK -> `TOPIC.topic_id` (`NULL` if source workspace deleted). |
| `title` | `Text` | Required | Session/deadline title. |
| `task_type` | `Enum` | Required | `study_session`, `revision`, `exam_date`, `deadline` (`MVP-028`). |
| `scheduled_start_at` | `Timestamp (UTC)` | Required | Canonical UTC start timestamp. |
| `scheduled_end_at` | `Timestamp (UTC)` | Required | Canonical UTC end timestamp. |
| `iana_timezone` | `Text` | Required | Explicit IANA timezone identifier (`SYS-ARCH` I.1). |
| `status` | `Enum` | Required | `planned`, `completed`, `missed`, `cancelled`. |
| `local_version` | `Integer` | Required | Monotonic version for calendar conflict detection (`>= 1`). |
| `updated_at` | `Timestamp (UTC)` | Required | Last updated timestamp. |

- **Relationships & Foreign References:** `N:1` to `USER`, optional `LEARNING_GOAL`, optional `TOPIC`; `1:0..1` to `CALENDAR_SYNC_MAPPING`.
- **Ownership Scope:** **Strictly Private (`user_id`)**.
- **Access & Privacy Classification:** Strictly Private (`MEM-004`).
- **Integrity Constraints:** `scheduled_end_at >= scheduled_start_at`; `local_version >= 1`; composite FK `(user_id, goal_id)` when `goal_id IS NOT NULL`.
- **Source References:** `MVP_SCOPE.md` `MVP-026`, `MVP-028`, `MVP-043`; `SYSTEM_ARCHITECTURE.md` Sec. D.1, I.1.

#### 10.7 `PLAN_ADJUSTMENT_PROPOSAL`
- **Purpose & Responsibilities:** Stores conflict-detected AI planner schedule adjustments that require explicit student approval or editing before modifying `STUDY_PLAN_TASK`s (`MVP-043`).
- **Primary Identifier:** `proposal_id` (`Opaque Identifier`)
- **Logical Attributes:**

| Attribute | Logical Type | Req / Opt | Description |
| :--- | :--- | :--- | :--- |
| `proposal_id` | `Opaque Identifier` | Required | Unique proposal ID. |
| `user_id` | `Opaque Identifier` | Required | FK -> `USER.user_id`. |
| `goal_id` | `Opaque Identifier` | Optional | Composite FK -> `LEARNING_GOAL(user_id, goal_id)`. |
| `conflict_summary` | `Text` | Required | Explanation of detected workload or schedule conflict. |
| `proposed_changes_payload` | `Structured Document` | Required | Proposed task rescheduling diff awaiting student approval/edit. |
| `approval_status` | `Enum` | Required | `pending_approval`, `approved`, `edited_and_approved`, `rejected`. |
| `created_at` | `Timestamp (UTC)` | Required | Proposal generation timestamp. |
| `decided_at` | `Timestamp (UTC)` | Optional | Timestamp of student's explicit decision. |

- **Relationships & Foreign References:** `N:1` to `USER` and optional `LEARNING_GOAL`.
- **Ownership Scope:** **Strictly Private (`user_id`)**.
- **Access & Privacy Classification:** Strictly Private.
- **Integrity Constraints:** `approval_status IN ('pending_approval', 'approved', 'edited_and_approved', 'rejected')`; when `approval_status != 'pending_approval'`, `decided_at IS NOT NULL`.
- **Source References:** `MVP_SCOPE.md` `MVP-043`; `FRONTEND_BACKEND_AI_COMMUNICATION.md` Sec. 14.4.

#### 10.8 `STUDY_TIMER_SESSION`
- **Purpose & Responsibilities:** Records Pomodoro (`25/5`) and custom study-timer sessions, tracking completed vs. interrupted outcomes, subject/topic focus, and offline replay (`MVP-030`, `MVP-044`, `MVP-047`).
- **Primary Identifier:** `timer_session_id` (`Opaque Identifier`)
- **Logical Attributes:**

| Attribute | Logical Type | Req / Opt | Description |
| :--- | :--- | :--- | :--- |
| `timer_session_id` | `Opaque Identifier` | Required | Unique timer session ID (`tmr_...`). |
| `user_id` | `Opaque Identifier` | Required | FK -> `USER.user_id`. |
| `workspace_id` | `Opaque Identifier` | Optional | Informational workspace context (`NULL` if workspace deleted). |
| `subject_id` | `Opaque Identifier` | Optional | FK -> `SUBJECT.subject_id` (`NULL` if workspace deleted). |
| `topic_id` | `Opaque Identifier` | Optional | FK -> `TOPIC.topic_id` (`NULL` if workspace deleted). |
| `preset_mode` | `Enum` | Required | `pomodoro_25_5` or `custom`. |
| `planned_study_sec` | `Integer` | Required | Target study interval in seconds (`> 0`). |
| `planned_break_sec` | `Integer` | Required | Target break interval in seconds (`>= 0`). |
| `actual_study_sec` | `Integer` | Required | Recorded study duration in seconds (`>= 0`). |
| `status` | `Enum` | Required | `running`, `paused`, `completed`, `interrupted` (`MVP-030`). |
| `client_event_id` | `Opaque Identifier` | Optional | UUIDv4 idempotency key for offline-logged timer sessions (`MVP-047`). |
| `started_at` | `Timestamp (UTC)` | Required | Session start timestamp. |
| `ended_at` | `Timestamp (UTC)` | Optional | Session end/interruption timestamp. |

- **Relationships & Foreign References:** `N:1` to `USER`, optional `SUBJECT`, optional `TOPIC`; `1:N` to `TIMER_CORRECTION_AUDIT`.
- **Ownership Scope:** **Strictly Private (`user_id`)**.
- **Access & Privacy Classification:** Strictly Private (`user_id` only).
- **Integrity Constraints:** Unique `(user_id, client_event_id)` when `client_event_id IS NOT NULL`; `planned_study_sec > 0`, `actual_study_sec >= 0`; composite unique `(user_id, timer_session_id)`; if `subject_id` or `topic_id` is set, `workspace_id IS NOT NULL` and composite FKs `(workspace_id, subject_id)` / `(workspace_id, topic_id)` ensure same-workspace consistency (with `ON DELETE SET NULL` clearing workspace/subject/topic context together if the workspace is deleted).
- **Source References:** `MVP_SCOPE.md` `MVP-030`, `MVP-044`, `MVP-047`; `FRONTEND_BACKEND_AI_COMMUNICATION.md` Sec. 10.2.

#### 10.9 `TIMER_CORRECTION_AUDIT`
- **Purpose & Responsibilities:** Preserves an auditable history of manual time corrections made to study timer logs so analytics integrity is verifiable (`MVP-044`).
- **Primary Identifier:** `correction_id` (`Opaque Identifier`)
- **Logical Attributes:**

| Attribute | Logical Type | Req / Opt | Description |
| :--- | :--- | :--- | :--- |
| `correction_id` | `Opaque Identifier` | Required | Unique audit entry ID. |
| `timer_session_id` | `Opaque Identifier` | Required | Composite FK -> `STUDY_TIMER_SESSION(user_id, timer_session_id)`. |
| `user_id` | `Opaque Identifier` | Required | FK -> `USER.user_id`. |
| `previous_study_sec` | `Integer` | Required | Study duration prior to manual correction (`>= 0`). |
| `adjusted_study_sec` | `Integer` | Required | Corrected study duration (`>= 0`). |
| `reason` | `Text` | Optional | Student-provided correction note. |
| `corrected_at` | `Timestamp (UTC)` | Required | Adjustment timestamp. |

- **Relationships & Foreign References:** `N:1` to `STUDY_TIMER_SESSION` via `(user_id, timer_session_id)`.
- **Ownership Scope:** **Strictly Private (`user_id`)**.
- **Access & Privacy Classification:** Strictly Private (`user_id` only).
- **Integrity Constraints:** Immutable append-only audit rows; composite FK ensures owner consistency.
- **Source References:** `MVP_SCOPE.md` `MVP-044`.

#### 10.10 `GAMIFICATION_PROFILE`
- **Purpose & Responsibilities:** Stores student streaks, total XP, and opt-in leaderboard visibility settings (`MVP-031`, `MVP-046`).
- **Primary Identifier:** `user_id` (`Opaque Identifier`, 1:1 with `USER`)
- **Logical Attributes:**

| Attribute | Logical Type | Req / Opt | Description |
| :--- | :--- | :--- | :--- |
| `user_id` | `Opaque Identifier` | Required | PK & FK -> `USER.user_id`. |
| `total_xp` | `Integer` | Required | Cumulative verified XP (`>= 0`). |
| `current_streak_days` | `Integer` | Required | Active daily learning streak (`>= 0`). |
| `longest_streak_days` | `Integer` | Required | Historical longest streak (`>= 0`). |
| `last_qualifying_activity_date` | `Date` | Optional | Date of last qualifying learning action. |
| `updated_at` | `Timestamp (UTC)` | Required | Last updated timestamp. |

- **Relationships & Foreign References:** `1:1` with `USER`; `1:N` to `USER_BADGE_AND_CHALLENGE` and `XP_LEDGER_EVENT`.
- **Ownership Scope:** User (`user_id`).
- **Access & Privacy Classification:** Private by default; public/group leaderboards (`MVP-046`) may read **only** `total_xp` / `current_streak_days` / rank alongside `USER.display_name` when `USER_PREFERENCE.leaderboard_opt_in = true` (`MEM-004`).
- **Integrity Constraints:** `total_xp >= 0`, `current_streak_days >= 0`, `longest_streak_days >= current_streak_days`.
- **Source References:** `MVP_SCOPE.md` `MVP-031`, `MVP-046`, `MEM-004`; `SYSTEM_ARCHITECTURE.md` Sec. D.1, J.7.

#### 10.11 `USER_BADGE_AND_CHALLENGE`
- **Purpose & Responsibilities:** Tracks earned achievement badges, milestones, and daily/weekly challenge progress (`MVP-031`).
- **Primary Identifier:** `user_achievement_id` (`Opaque Identifier`)
- **Logical Attributes:**

| Attribute | Logical Type | Req / Opt | Description |
| :--- | :--- | :--- | :--- |
| `user_achievement_id` | `Opaque Identifier` | Required | Unique achievement record ID. |
| `user_id` | `Opaque Identifier` | Required | FK -> `USER.user_id`. |
| `achievement_kind` | `Enum` | Required | `badge`, `milestone`, `daily_challenge`, `weekly_challenge`. |
| `achievement_code` | `Text` | Required | Canonical badge/challenge identifier. |
| `period_key` | `Text` | Optional | Date/week window key for recurring daily/weekly challenges. |
| `progress_value` | `Integer` | Required | Current progress (`>= 0`). |
| `target_value` | `Integer` | Required | Completion threshold (`> 0`). |
| `earned_at` | `Timestamp (UTC)` | Optional | Timestamp when `progress_value >= target_value`. |

- **Relationships & Foreign References:** `N:1` to `USER`.
- **Ownership Scope:** Private (`user_id`).
- **Access & Privacy Classification:** Private (`user_id`); badges/challenges never expose underlying weak-topic profiles (`MEM-004`).
- **Integrity Constraints:** Unique `(user_id, achievement_kind, achievement_code, period_key)`.
- **Source References:** `MVP_SCOPE.md` `MVP-031`, `MVP-046`.

#### 10.12 `XP_LEDGER_EVENT`
- **Purpose & Responsibilities:** Append-only XP audit ledger supporting anti-guessing verification so XP rewards meaningful learning rather than repetitive guessing (`MVP-046`, `MVP-UNR-09`).
- **Primary Identifier:** `xp_event_id` (`Opaque Identifier`)
- **Logical Attributes:**

| Attribute | Logical Type | Req / Opt | Description |
| :--- | :--- | :--- | :--- |
| `xp_event_id` | `Opaque Identifier` | Required | Unique XP event ID. |
| `user_id` | `Opaque Identifier` | Required | FK -> `USER.user_id`. |
| `source_entity_type` | `Enum` | Required | `exam_attempt` (`EXAM_ATTEMPT`), `flashcard_review` (`FLASHCARD_REVIEW_LOG`), `timer_session` (`STUDY_TIMER_SESSION`), `challenge` (`USER_BADGE_AND_CHALLENGE`), `milestone` (`GOAL_MILESTONE`). |
| `source_entity_id` | `Opaque Identifier` | Required | Polymorphic ID of qualifying `user_id`-owned activity. |
| `xp_delta` | `Integer` | Required | XP awarded (`>= 0`). |
| `meaningful_learning_verified` | `Boolean` | Required | Anti-guessing rule outcome (`MVP-046`). |
| `created_at` | `Timestamp (UTC)` | Required | Event timestamp. |

- **Relationships & Foreign References:** `N:1` to `USER`; polymorphic link to qualifying `user_id`-owned activity `(source_entity_type, source_entity_id)`.
- **Ownership Scope:** **Strictly Private (`user_id`)**.
- **Access & Privacy Classification:** Strictly Private (`user_id` only).
- **Integrity Constraints:** Unique `(user_id, source_entity_type, source_entity_id)` prevents duplicate XP farming from replayed events; `xp_delta >= 0`; `source_entity_id` is **not** enforced by a standard DB foreign key and must be validated by the deterministic gamification service to exist and belong to `user_id` before awarding XP.
- **Source References:** `MVP_SCOPE.md` `MVP-046`, `MVP-UNR-09`.

---

### Domain 11: Collaboration, Events, Notifications & Reminders (8 Entities)

#### 11.1 `WORKSPACE_EVENT`
- **Purpose & Responsibilities:** Persists ordered real-time collaboration events with monotonic per-workspace `sequence` numbers to power WebSocket deduplication and REST delta polling fallback (`GET /api/v1/workspaces/{id}/events?after_sequence=...`) (`COMM` Sec. 9.2–9.3).
- **Primary Identifier:** `workspace_event_id` (`Opaque Identifier`)
- **Logical Attributes:**

| Attribute | Logical Type | Req / Opt | Description |
| :--- | :--- | :--- | :--- |
| `workspace_event_id` | `Opaque Identifier` | Required | Unique persisted event ID (`evt_...`). |
| `workspace_id` | `Opaque Identifier` | Required | FK -> `WORKSPACE.workspace_id`. |
| `sequence` | `Integer` | Required | Strictly monotonic sequence number per `workspace_id`. |
| `event_type` | `Enum` | Required | `doc.delta`, `chat.message`, `comment.created`, `comment.replied`, `mention.alert`, `job.progress`, `job.completed`, `job.failed`. |
| `actor_user_id` | `Opaque Identifier` | Optional | FK -> `USER.user_id` (`NULL` if system worker or deleted user). |
| `payload_json` | `Structured Document` | Required | Event payload delivered in WS/polling envelopes. |
| `created_at` | `Timestamp (UTC)` | Required | Event timestamp. |

- **Relationships & Foreign References:** `N:1` to `WORKSPACE` and optional `USER`.
- **Ownership Scope:** Workspace (`workspace_id`).
- **Access & Privacy Classification:** Workspace-scoped (`WORKSPACE_MEMBER`s only); **never** contains Individual AI turns or private user analytics.
- **Integrity Constraints:** Unique `(workspace_id, sequence)`; `sequence >= 1`.
- **Source References:** `FRONTEND_BACKEND_AI_COMMUNICATION.md` Sec. 9.2, 9.3, 14.5.

#### 11.2 `CHAT_MESSAGE`
- **Purpose & Responsibilities:** Stores persistent shared workspace group chat messages (`MVP-016`).
- **Primary Identifier:** `chat_message_id` (`Opaque Identifier`)
- **Logical Attributes:**

| Attribute | Logical Type | Req / Opt | Description |
| :--- | :--- | :--- | :--- |
| `chat_message_id` | `Opaque Identifier` | Required | Unique chat message ID. |
| `workspace_id` | `Opaque Identifier` | Required | FK -> `WORKSPACE.workspace_id`. |
| `author_user_id` | `Opaque Identifier` | Optional | FK -> `USER.user_id` (`NULL` if member account deleted per Approved Policy). |
| `body_markdown` | `Structured Text` | Required | Sanitized chat message text (`MVP_SCOPE.md` Sec. 7.6). |
| `mentioned_user_ids` | `Structured Document` | Optional | List of `@mentioned` workspace member IDs. |
| `moderation_flag` | `Enum` | Optional | Placeholder pending `MVP-UNR-05` (`none`, `flagged`, `hidden`). |
| `created_at` | `Timestamp (UTC)` | Required | Creation timestamp. |

- **Relationships & Foreign References:** `N:1` to `WORKSPACE` and optional `USER`.
- **Ownership Scope:** Workspace (`workspace_id`).
- **Access & Privacy Classification:** Readable and writable by active `WORKSPACE_MEMBER`s (`Owner`, `Editor`, `Viewer`).
- **Integrity Constraints:** `body_markdown` non-empty; `author_user_id` uses `ON DELETE SET NULL` in shared workspaces.
- **Source References:** `MVP_SCOPE.md` `MVP-016`, `MVP-UNR-05`; `SYSTEM_ARCHITECTURE.md` Sec. D.1, G.2.

#### 11.3 `COMMENT_THREAD`
- **Purpose & Responsibilities:** Anchors threaded discussions on a shared `GENERATED_MATERIAL` (`MVP-016`).
- **Primary Identifier:** `thread_id` (`Opaque Identifier`)
- **Logical Attributes:**

| Attribute | Logical Type | Req / Opt | Description |
| :--- | :--- | :--- | :--- |
| `thread_id` | `Opaque Identifier` | Required | Unique comment thread ID (`thr_...`). |
| `workspace_id` | `Opaque Identifier` | Required | FK -> `WORKSPACE.workspace_id`. |
| `material_id` | `Opaque Identifier` | Required | Composite FK -> `GENERATED_MATERIAL(workspace_id, material_id)`. |
| `anchor_ref` | `Text` | Optional | Section/paragraph anchor inside material. |
| `status` | `Enum` | Required | `open` or `resolved`. |
| `created_by_user_id` | `Opaque Identifier` | Optional | FK -> `USER.user_id` (`NULL` if creator deleted). |
| `created_at` | `Timestamp (UTC)` | Required | Creation timestamp. |

- **Relationships & Foreign References:** `N:1` to `GENERATED_MATERIAL` via `(workspace_id, material_id)`; `1:N` to `COMMENT_MESSAGE`.
- **Ownership Scope:** Workspace (`workspace_id`).
- **Access & Privacy Classification:** Readable by `WORKSPACE_MEMBER`s; created by members with `can_comment = true` (`Owner` always permitted).
- **Integrity Constraints:** Composite unique `(workspace_id, thread_id)`.
- **Source References:** `MVP_SCOPE.md` `MVP-014`, `MVP-016`; `FRONTEND_BACKEND_AI_COMMUNICATION.md` Sec. 9.2, 14.5.

#### 11.4 `COMMENT_MESSAGE`
- **Purpose & Responsibilities:** Individual comment or nested reply inside a `COMMENT_THREAD`, supporting `@mentions` (`MVP-016`).
- **Primary Identifier:** `comment_id` (`Opaque Identifier`)
- **Logical Attributes:**

| Attribute | Logical Type | Req / Opt | Description |
| :--- | :--- | :--- | :--- |
| `comment_id` | `Opaque Identifier` | Required | Unique comment ID (`cmt_...`). |
| `thread_id` | `Opaque Identifier` | Required | Composite FK -> `COMMENT_THREAD(workspace_id, thread_id)`. |
| `workspace_id` | `Opaque Identifier` | Required | FK -> `WORKSPACE.workspace_id`. |
| `parent_comment_id` | `Opaque Identifier` | Optional | Composite self-FK -> `COMMENT_MESSAGE(workspace_id, thread_id, comment_id)` for nested replies in the exact same thread & workspace. |
| `author_user_id` | `Opaque Identifier` | Optional | FK -> `USER.user_id` (`NULL` if author deleted). |
| `body_markdown` | `Structured Text` | Required | Sanitized comment text. |
| `mentioned_user_ids` | `Structured Document` | Optional | List of `@mentioned` member IDs (`COMM` Sec. 9.2). |
| `created_at` | `Timestamp (UTC)` | Required | Creation timestamp. |
| `edited_at` | `Timestamp (UTC)` | Optional | Edit timestamp if modified. |

- **Relationships & Foreign References:** `N:1` to `COMMENT_THREAD`; optional composite self-FK `(workspace_id, thread_id, parent_comment_id)`.
- **Ownership Scope:** Workspace (`workspace_id`).
- **Access & Privacy Classification:** Readable by `WORKSPACE_MEMBER`s; created only when `WORKSPACE_MEMBER.can_comment = true` (`COMM` Sec. 5.3, 9.1).
- **Integrity Constraints:** Composite unique `(workspace_id, thread_id, comment_id)`; composite self-FK `(workspace_id, thread_id, parent_comment_id)` guarantees replies cannot cross threads or workspaces; `parent_comment_id != comment_id`; `author_user_id` uses `ON DELETE SET NULL`.
- **Source References:** `MVP_SCOPE.md` `MVP-014`, `MVP-016`; `FRONTEND_BACKEND_AI_COMMUNICATION.md` Sec. 5.3, 9.2, 14.5.

#### 11.5 `NOTIFICATION_PREFERENCE`
- **Purpose & Responsibilities:** Persists per-user notification channels (in-app, email), global pause, and muted workspace/conversation lists (`MVP-027`, `MVP-045`).
- **Primary Identifier:** `user_id` (`Opaque Identifier`, 1:1 with `USER`)
- **Logical Attributes:**

| Attribute | Logical Type | Req / Opt | Description |
| :--- | :--- | :--- | :--- |
| `user_id` | `Opaque Identifier` | Required | PK & FK -> `USER.user_id`. |
| `in_app_enabled` | `Boolean` | Required | Enable in-app notifications. |
| `email_enabled` | `Boolean` | Required | Opt-in email notifications (`MVP-027`). |
| `global_paused_until` | `Timestamp (UTC)` | Optional | Global pause expiry (`NULL` if active). |
| `muted_workspace_ids` | `Structured Document` | Required | Muted workspace IDs (`MVP-045`). |
| `muted_conversation_ids` | `Structured Document` | Required | Muted conversation IDs (`MVP-045`). |
| `updated_at` | `Timestamp (UTC)` | Required | Last updated timestamp. |

- **Relationships & Foreign References:** `1:1` with `USER`.
- **Ownership Scope:** **Strictly Private (`user_id`)**.
- **Access & Privacy Classification:** Strictly Private (`user_id` only).
- **Integrity Constraints:** Unique `user_id`.
- **Source References:** `MVP_SCOPE.md` `MVP-027`, `MVP-045`; `SYSTEM_ARCHITECTURE.md` Sec. D.1.

#### 11.6 `NOTIFICATION`
- **Purpose & Responsibilities:** User-private in-app notification inbox item for due spaced-repetition items, goals, planner conflicts, `@mentions`, and job completions (`MVP-027`, `MVP-045`).
- **Primary Identifier:** `notification_id` (`Opaque Identifier`)
- **Logical Attributes:**

| Attribute | Logical Type | Req / Opt | Description |
| :--- | :--- | :--- | :--- |
| `notification_id` | `Opaque Identifier` | Required | Unique notification ID. |
| `user_id` | `Opaque Identifier` | Required | FK -> `USER.user_id`. |
| `workspace_id` | `Opaque Identifier` | Optional | Informational workspace context. |
| `notification_type` | `Enum` | Required | `due_revision`, `goal_reminder`, `planner_conflict`, `mention`, `job_completed`, `calendar_conflict`, `workspace_invite`. |
| `title` | `Text` | Required | Short notification title. |
| `body_preview` | `Text` | Required | Safe preview text (never leaks unauthorized content). |
| `target_resource_url` | `Text` | Optional | Deep link path inside Gyaani UI. |
| `is_read` | `Boolean` | Required | Read/unread toggle (`MVP-045`). |
| `read_at` | `Timestamp (UTC)` | Optional | Timestamp when marked read. |
| `created_at` | `Timestamp (UTC)` | Required | Creation timestamp. |

- **Relationships & Foreign References:** `N:1` to `USER`.
- **Ownership Scope:** **Strictly Private (`user_id`)**.
- **Access & Privacy Classification:** Strictly Private (`user_id` only); delivered only to `user:{user_id}` WS channel (`COMM` Sec. 9.1).
- **Integrity Constraints:** `(is_read = true AND read_at IS NOT NULL) OR (is_read = false AND read_at IS NULL)`.
- **Source References:** `MVP_SCOPE.md` `MVP-027`, `MVP-045`; `FRONTEND_BACKEND_AI_COMMUNICATION.md` Sec. 9.1, 14.5.

#### 11.7 `REMINDER_RULE`
- **Purpose & Responsibilities:** Manages daily, weekly, and custom recurring revision/goal reminder schedules with pause and disable controls (`MVP-045`).
- **Primary Identifier:** `reminder_rule_id` (`Opaque Identifier`)
- **Logical Attributes:**

| Attribute | Logical Type | Req / Opt | Description |
| :--- | :--- | :--- | :--- |
| `reminder_rule_id` | `Opaque Identifier` | Required | Unique reminder rule ID. |
| `user_id` | `Opaque Identifier` | Required | FK -> `USER.user_id`. |
| `goal_id` | `Opaque Identifier` | Optional | Composite FK -> `LEARNING_GOAL(user_id, goal_id)`. |
| `cadence_type` | `Enum` | Required | `daily`, `weekly`, `custom` (`MVP-045`). |
| `schedule_spec` | `Structured Document` | Required | Time-of-day, days-of-week, or custom recurrence rule. |
| `iana_timezone` | `Text` | Required | Student's explicit IANA timezone. |
| `channels` | `Structured Document` | Required | Enabled channels (`in_app`, `email`). |
| `status` | `Enum` | Required | `active`, `paused`, `disabled` (`MVP-045`). |
| `next_fire_at` | `Timestamp (UTC)` | Optional | Next scheduled evaluation timestamp. |

- **Relationships & Foreign References:** `N:1` to `USER` and optional `LEARNING_GOAL`; `1:N` to `REMINDER_DELIVERY_LOG`.
- **Ownership Scope:** **Strictly Private (`user_id`)**.
- **Access & Privacy Classification:** Strictly Private (`user_id` only).
- **Integrity Constraints:** Composite unique `(user_id, reminder_rule_id)`; `status IN ('active', 'paused', 'disabled')`.
- **Source References:** `PRD.md` `FR-030`; `MVP_SCOPE.md` `MVP-045`; `FRONTEND_BACKEND_AI_COMMUNICATION.md` Sec. 14.5.

#### 11.8 `REMINDER_DELIVERY_LOG`
- **Purpose & Responsibilities:** Audits reminder dispatch attempts, channel outcomes, and mute/pause suppression (`SYS-ARCH` D.1).
- **Primary Identifier:** `delivery_log_id` (`Opaque Identifier`)
- **Logical Attributes:**

| Attribute | Logical Type | Req / Opt | Description |
| :--- | :--- | :--- | :--- |
| `delivery_log_id` | `Opaque Identifier` | Required | Unique delivery log ID. |
| `reminder_rule_id` | `Opaque Identifier` | Required | Composite FK -> `REMINDER_RULE(user_id, reminder_rule_id)`. |
| `user_id` | `Opaque Identifier` | Required | FK -> `USER.user_id`. |
| `channel` | `Enum` | Required | `in_app` or `email`. |
| `delivery_status` | `Enum` | Required | `sent`, `failed`, `suppressed_muted`, `suppressed_paused`. |
| `failure_reason` | `Text` | Optional | Sanitized non-PII delivery error message. |
| `attempted_at` | `Timestamp (UTC)` | Required | Dispatch attempt timestamp. |

- **Relationships & Foreign References:** `N:1` to `REMINDER_RULE` via `(user_id, reminder_rule_id)`.
- **Ownership Scope:** **Strictly Private (`user_id`)**.
- **Access & Privacy Classification:** Strictly Private (`user_id` / operational diagnostics without sensitive content).
- **Integrity Constraints:** Composite FK ensures owner consistency.
- **Source References:** `SYSTEM_ARCHITECTURE.md` Sec. D.1, D.2.

---

### Domain 12: Two-Way Google Calendar Integration (2 Entities)

#### 12.1 `CALENDAR_CONNECTION`
- **Purpose & Responsibilities:** Stores explicit user OAuth consent for Google Calendar, encrypted tokens, selected sync event types, incremental `sync_token`, and connection status (`MVP-028`, `SYS-ARCH` I.1).
- **Primary Identifier:** `calendar_connection_id` (`Opaque Identifier`)
- **Logical Attributes:**

| Attribute | Logical Type | Req / Opt | Description |
| :--- | :--- | :--- | :--- |
| `calendar_connection_id` | `Opaque Identifier` | Required | Unique calendar connection ID. |
| `owner_user_id` | `Opaque Identifier` | Required | FK -> `USER.user_id`. |
| `google_account_email` | `Text` | Required | Connected Google account email for display/re-auth. |
| `encrypted_access_token` | `Text` | Required | Encrypted OAuth access token (`MVP_SCOPE.md` Sec. 7.3). |
| `encrypted_refresh_token` | `Text` | Required | Encrypted OAuth refresh token. |
| `granted_scopes` | `Structured Document` | Required | Least-privilege OAuth scopes granted (`MVP-028`). |
| `selected_event_types` | `Structured Document` | Required | Student-selected types (`study_session`, `revision_schedule`, `exam_date`, `deadline`). |
| `sync_token` | `Text` | Optional | Google Calendar incremental delta sync token (`SYS-ARCH` L.8). |
| `iana_timezone` | `Text` | Required | Primary IANA timezone identifier. |
| `connection_status` | `Enum` | Required | `active`, `paused`, `revoked` (`SYS-ARCH` I.1). |
| `last_synced_at` | `Timestamp (UTC)` | Optional | Most recent successful sync timestamp. |

- **Relationships & Foreign References:** `N:1` to `USER`; `1:N` to `CALENDAR_SYNC_MAPPING`.
- **Ownership Scope:** **Strictly Private (`owner_user_id`)**.
- **Access & Privacy Classification:** Strictly Private; tokens encrypted at rest and never exposed to client bundles or logs (`PDR-008`).
- **Integrity Constraints:** Composite unique `(owner_user_id, calendar_connection_id)`; `connection_status IN ('active', 'paused', 'revoked')`.
- **Source References:** `MVP_SCOPE.md` `MVP-028`, Sec. 7.3; `SYSTEM_ARCHITECTURE.md` Sec. D.1, I.1, L.8.

#### 12.2 `CALENDAR_SYNC_MAPPING`
- **Purpose & Responsibilities:** Maintains bidirectional mapping, `etag`, `local_version`, recurrence series linkage, and idempotent outbound guarantees between Gyaani study/exam items and Google Calendar events (`SYS-ARCH` I.1).
- **Primary Identifier:** `sync_mapping_id` (`Opaque Identifier`)
- **Logical Attributes:**

| Attribute | Logical Type | Req / Opt | Description |
| :--- | :--- | :--- | :--- |
| `sync_mapping_id` | `Opaque Identifier` | Required | Unique sync mapping ID. |
| `calendar_connection_id` | `Opaque Identifier` | Required | Composite FK -> `CALENDAR_CONNECTION(owner_user_id, calendar_connection_id)`. |
| `owner_user_id` | `Opaque Identifier` | Required | FK -> `USER.user_id`. |
| `local_entity_type` | `Enum` | Required | `study_plan_task` (`STUDY_PLAN_TASK`), `revision_schedule` (`REVISION_SCHEDULE`), `exam_date` (`STUDY_PLAN_TASK` with `task_type = 'exam_date'`), `goal_deadline` (`LEARNING_GOAL` or `STUDY_PLAN_TASK` with `task_type = 'deadline'`). |
| `local_entity_id` | `Opaque Identifier` | Required | Polymorphic ID of linked `owner_user_id`-owned local record. |
| `external_calendar_id` | `Text` | Required | Target Google Calendar ID (e.g., `primary`). |
| `external_event_id` | `Text` | Optional | Remote Google event ID (`NULL` before first outbound creation). |
| `recurrence_parent_id` | `Text` | Optional | Parent recurring series ID if part of recurring series (`SYS-ARCH` I.1). |
| `etag` | `Text` | Optional | Remote Google event ETag for concurrent modification detection. |
| `local_version` | `Integer` | Required | Local entity version at last sync (`>= 1`). |
| `sync_state` | `Enum` | Required | `synced`, `pending_push`, `conflict`, `deleted`. |
| `idempotency_key` | `Text` | Required | Deterministic outbound creation key preventing duplicate events. |
| `conflict_payload` | `Structured Document` | Optional | Preserved remote vs. local diff when `sync_state = 'conflict'`. |
| `last_synced_at` | `Timestamp (UTC)` | Optional | Timestamp of last completed sync. |

- **Relationships & Foreign References:** `N:1` to `CALENDAR_CONNECTION` via `(owner_user_id, calendar_connection_id)`; polymorphic `0..1:1` link to `STUDY_PLAN_TASK`, `REVISION_SCHEDULE`, or `LEARNING_GOAL`.
- **Ownership Scope:** **Strictly Private (`owner_user_id`)**.
- **Access & Privacy Classification:** Strictly Private (`owner_user_id` only).
- **Integrity Constraints:** **Unique `(calendar_connection_id, idempotency_key)`** (`SYS-ARCH` D.1, I.1); unique `(calendar_connection_id, local_entity_type, local_entity_id)`; composite FK enforces owner consistency with `CALENDAR_CONNECTION`; polymorphic `local_entity_id` is **not** enforced by a standard DB foreign key and is validated by the Calendar Sync Service to exist and belong to `owner_user_id` (transitioning `sync_state = 'deleted'` and issuing outbound delete if the local item is deleted).
- **Source References:** `MVP_SCOPE.md` `MVP-028`; `SYSTEM_ARCHITECTURE.md` Sec. D.1, I.1, L.8; `FRONTEND_BACKEND_AI_COMMUNICATION.md` Sec. 14.5.

---

### Domain 13: Background Jobs, PDF Exports, Offline Sync, Idempotency & Audit (6 Entities)

#### 13.1 `BACKGROUND_JOB`
- **Purpose & Responsibilities:** Persists the canonical `202 Accepted` async job lifecycle (`queued`, `processing`, `completed`, `failed`, `cancelled`) across ingestion, OCR/HWR, AI generation, PDF export, calendar sync, and async deletion (`COMM` Sec. 8.1).
- **Primary Identifier:** `job_id` (`Opaque Identifier`)
- **Logical Attributes:**

| Attribute | Logical Type | Req / Opt | Description |
| :--- | :--- | :--- | :--- |
| `job_id` | `Opaque Identifier` | Required | Unique job ID (`job_...`). |
| `user_id` | `Opaque Identifier` | Required | FK -> `USER.user_id` (initiating user). |
| `workspace_id` | `Opaque Identifier` | Optional | FK -> `WORKSPACE.workspace_id` (`NULL` for account-wide/calendar jobs). |
| `job_type` | `Enum` | Required | `document_ingestion_and_generation`, `study_kit_generation`, `quiz_generation`, `flashcard_generation`, `visual_generation`, `doubt_solver_heavy`, `pdf_export`, `calendar_sync`, `workspace_purge`, `account_deletion`. |
| `status` | `Enum` | Required | `queued`, `processing`, `completed`, `failed`, `cancelled` (`COMM` Sec. 8.1). |
| `stage` | `Enum` | Optional | Active sub-stage (`extracting`, `ocr`, `chunking`, `generating`, `rendering`, `purging`). |
| `progress_percent` | `Integer` | Required | Progress indicator (`0`–`100`). |
| `attempt_count` | `Integer` | Required | Retry attempt counter (`>= 0`). |
| `result_resource_url` | `Text` | Optional | Canonical resource URL populated when `status = 'completed'`. |
| `error_code` | `Text` | Optional | Sanitized canonical error code if `failed`. |
| `error_message` | `Text` | Optional | Actionable user-facing failure message (zero raw internals). |
| `request_id` | `Text` | Required | Correlation `X-Request-ID`. |
| `cancel_requested` | `Boolean` | Required | Flag checked between worker stages (`POST /api/v1/jobs/{id}/cancel`). |
| `created_at` | `Timestamp (UTC)` | Required | Enqueue timestamp. |
| `completed_at` | `Timestamp (UTC)` | Optional | Terminal completion/failure/cancellation timestamp. |

- **Relationships & Foreign References:** `N:1` to `USER` and optional `WORKSPACE`; `1:0..1` to `PDF_EXPORT`.
- **Ownership Scope:** Initiating `user_id` (and shared workspace members for shared-workspace generation jobs).
- **Access & Privacy Classification:** Readable by job owner (and permitted workspace members for shared jobs); cancellable only by `user_id` (`COMM` Sec. 14.2); never holds raw file payloads.
- **Integrity Constraints:** `progress_percent BETWEEN 0 AND 100`; `status IN ('queued', 'processing', 'completed', 'failed', 'cancelled')`; when `job_type = 'account_deletion'` finishes, it emits the `SECURITY_AUDIT_LOG` (`account.deleted`) completion record immediately prior to physical deletion of the `USER` row (which cascades to purge the deleted user's `BACKGROUND_JOB` rows).
- **Source References:** `PRD.md` `FR-008`, `NFR-002`–`003`; `FRONTEND_BACKEND_AI_COMMUNICATION.md` Sec. 4.2, 8.1–8.2, 14.2.

#### 13.2 `PDF_EXPORT`
- **Purpose & Responsibilities:** Tracks generated downloadable bilingual/Devanagari + LaTeX math + visual PDF revision packs produced by the unified `/api/v1/pdf-exports` workflow (`MVP-037`, `COMM` Sec. 3.3).
- **Primary Identifier:** `export_id` (`Opaque Identifier`)
- **Logical Attributes:**

| Attribute | Logical Type | Req / Opt | Description |
| :--- | :--- | :--- | :--- |
| `export_id` | `Opaque Identifier` | Required | Unique export ID. |
| `workspace_id` | `Opaque Identifier` | Required | FK -> `WORKSPACE.workspace_id`. |
| `requested_by_user_id` | `Opaque Identifier` | Optional | FK -> `USER.user_id`. |
| `job_id` | `Opaque Identifier` | Required | FK -> `BACKGROUND_JOB.job_id`. |
| `target_type` | `Enum` | Required | `study_kit` or `material` (`COMM` Sec. 3.3). |
| `target_id` | `Opaque Identifier` | Required | ID of exported `STUDY_KIT` or `GENERATED_MATERIAL`. |
| `output_language` | `Enum` | Required | `en` or `hi`. |
| `object_storage_key` | `Text` | Optional | Private Object Storage key for rendered PDF (`NULL` until completed or after purge). |
| `status` | `Enum` | Required | `queued`, `processing`, `completed`, `failed`, `purged`. |
| `expires_at` | `Timestamp (UTC)` | Optional | Optional cache expiration timestamp for temporary rendered PDFs. |
| `created_at` | `Timestamp (UTC)` | Required | Request timestamp. |

- **Relationships & Foreign References:** `N:1` to `WORKSPACE` and `BACKGROUND_JOB`.
- **Ownership Scope:** Workspace (`workspace_id`).
- **Access & Privacy Classification:** Downloadable via short-lived signed URL only after verifying `WORKSPACE_MEMBER` access (`Owner`/`Editor`/`Viewer`).
- **Integrity Constraints:** `target_type IN ('study_kit', 'material')`; `output_language IN ('en', 'hi')`; polymorphic `target_id` is validated at the application layer to belong to the same `workspace_id` (not enforced by a single-target FK).
- **Source References:** `PRD.md` `FR-027`, `LR-006`; `MVP_SCOPE.md` `MVP-037`; `FRONTEND_BACKEND_AI_COMMUNICATION.md` Sec. 3.3, 14.3.

#### 13.3 `OFFLINE_SYNC_EVENT`
- **Purpose & Responsibilities:** Deduplicates offline progress mutations replayed via `POST /api/v1/sync/batch` using `client_event_id` (`MVP-047`, `COMM` Sec. 10.2).
- **Primary Identifier:** `sync_event_id` (`Opaque Identifier`)
- **Logical Attributes:**

| Attribute | Logical Type | Req / Opt | Description |
| :--- | :--- | :--- | :--- |
| `sync_event_id` | `Opaque Identifier` | Required | Unique server sync ledger ID. |
| `user_id` | `Opaque Identifier` | Required | FK -> `USER.user_id`. |
| `client_event_id` | `Opaque Identifier` | Required | Client-generated UUIDv4 (`cevt_...`). |
| `event_type` | `Enum` | Required | `flashcard.reviewed`, `timer.session_logged`, `question.bookmarked`, `material.offline_edit_attempted`. |
| `entity_id` | `Opaque Identifier` | Required | Target entity ID. |
| `client_timestamp` | `Timestamp (UTC)` | Required | Offline event timestamp. |
| `sync_status` | `Enum` | Required | `applied`, `duplicate_ignored`, `conflict` (`COMM` Sec. 10.2). |
| `processed_at` | `Timestamp (UTC)` | Required | Server reconciliation timestamp. |

- **Relationships & Foreign References:** `N:1` to `USER`; `1:0..1` to `SYNC_CONFLICT_RECORD`.
- **Ownership Scope:** **Strictly Private (`user_id`)**.
- **Access & Privacy Classification:** Strictly Private (`user_id` only).
- **Integrity Constraints:** **Unique `(user_id, client_event_id)`**; composite unique `(user_id, sync_event_id)`; polymorphic `entity_id` is validated by the sync handler against `event_type` and `user_id` authorization before applying.
- **Source References:** `MVP_SCOPE.md` `MVP-047`; `SYSTEM_ARCHITECTURE.md` Sec. D.1, H.2; `FRONTEND_BACKEND_AI_COMMUNICATION.md` Sec. 10.2.

#### 13.4 `SYNC_CONFLICT_RECORD`
- **Purpose & Responsibilities:** Preserves both server and client versions when an offline mutation encounters a stale `expected_version`, preventing silent overwrites (`SYS-ARCH` H.2, `COMM` Sec. 10.2).
- **Primary Identifier:** `conflict_id` (`Opaque Identifier`)
- **Logical Attributes:**

| Attribute | Logical Type | Req / Opt | Description |
| :--- | :--- | :--- | :--- |
| `conflict_id` | `Opaque Identifier` | Required | Unique conflict ID. |
| `user_id` | `Opaque Identifier` | Required | FK -> `USER.user_id`. |
| `sync_event_id` | `Opaque Identifier` | Required | Composite FK -> `OFFLINE_SYNC_EVENT(user_id, sync_event_id)`. |
| `entity_type` | `Text` | Required | Conflicting entity type. |
| `entity_id` | `Opaque Identifier` | Required | Conflicting entity ID. |
| `server_version` | `Integer` | Required | Authoritative server version at conflict time. |
| `client_expected_version` | `Integer` | Required | Stale version sent by client. |
| `local_payload` | `Structured Document` | Required | Preserved offline client payload. |
| `server_payload` | `Structured Document` | Required | Preserved server state snapshot. |
| `resolution_status` | `Enum` | Required | `pending_user_review`, `kept_server`, `applied_local`, `merged`. |
| `resolved_at` | `Timestamp (UTC)` | Optional | Timestamp when student resolved conflict. |

- **Relationships & Foreign References:** `0..1:1` with `OFFLINE_SYNC_EVENT` via `(user_id, sync_event_id)`.
- **Ownership Scope:** **Strictly Private (`user_id`)**.
- **Access & Privacy Classification:** Strictly Private (`user_id` only).
- **Integrity Constraints:** Unique `sync_event_id`; composite FK enforces owner consistency.
- **Source References:** `SYSTEM_ARCHITECTURE.md` Sec. D.1, H.2; `FRONTEND_BACKEND_AI_COMMUNICATION.md` Sec. 10.2, 13.7.

#### 13.5 `IDEMPOTENCY_RECORD`
- **Purpose & Responsibilities:** Stores cached responses for retry-sensitive `POST` endpoints using the `Idempotency-Key` header, strictly isolated per user and route (`COMM` Sec. 3.3, 12.2).
- **Primary Identifier:** `idempotency_record_id` (`Opaque Identifier`)
- **Logical Attributes:**

| Attribute | Logical Type | Req / Opt | Description |
| :--- | :--- | :--- | :--- |
| `idempotency_record_id` | `Opaque Identifier` | Required | Unique idempotency record ID. |
| `user_id` | `Opaque Identifier` | Required | FK -> `USER.user_id`. |
| `route_scope` | `Text` | Required | Canonical route pattern (e.g., `POST:/api/v1/workspaces/{id}/ingest`). |
| `idempotency_key` | `Opaque Identifier` | Required | Client-supplied UUIDv4 `Idempotency-Key`. |
| `request_hash` | `Text` | Required | Cryptographic hash of normalized request payload to detect conflicting key reuse. |
| `response_status_code` | `Integer` | Required | Stored HTTP status code. |
| `response_body` | `Structured Document` | Required | Stored canonical JSON envelope. |
| `expires_at` | `Timestamp (UTC)` | Required | TTL expiration timestamp for record cleanup. |

- **Relationships & Foreign References:** `N:1` to `USER`.
- **Ownership Scope:** **Strictly Private (`user_id`)**.
- **Access & Privacy Classification:** Strictly Private; never shared across users.
- **Integrity Constraints:** **Unique `(user_id, route_scope, idempotency_key)`** (never global uniqueness on `idempotency_key` alone).
- **Source References:** `FRONTEND_BACKEND_AI_COMMUNICATION.md` Sec. 3.3, 12.2.

#### 13.6 `SECURITY_AUDIT_LOG`
- **Purpose & Responsibilities:** Records immutable, sanitized security and lifecycle audit events (logins, role/permission changes, workspace invites, deletions, calendar link/unlink) without storing raw document text or secrets (`SYS-ARCH` J.6, `COMM` Sec. 11.7).
- **Primary Identifier:** `audit_log_id` (`Opaque Identifier`)
- **Logical Attributes:**

| Attribute | Logical Type | Req / Opt | Description |
| :--- | :--- | :--- | :--- |
| `audit_log_id` | `Opaque Identifier` | Required | Unique audit log ID. |
| `actor_user_id` | `Opaque Identifier` | Optional | Logical user reference (nullable/anonymized on account deletion). |
| `workspace_id` | `Opaque Identifier` | Optional | Logical workspace reference (not hard-FK restricted so audit trail survives workspace purge). |
| `event_type` | `Enum` | Required | `auth.login`, `auth.session_revoked`, `workspace.role_changed`, `workspace.member_removed`, `workspace.invite_created`, `source.purged`, `material.deleted`, `workspace.deleted`, `account.deleted`, `calendar.linked`, `calendar.unlinked`. |
| `target_type` | `Text` | Required | Target entity type label. |
| `target_id` | `Opaque Identifier` | Required | Target entity ID. |
| `request_id` | `Text` | Required | Correlation `X-Request-ID`. |
| `metadata_sanitized` | `Structured Document` | Optional | Non-sensitive structured metadata (never passwords, tokens, or raw content). |
| `created_at` | `Timestamp (UTC)` | Required | Event timestamp. |

- **Relationships & Foreign References:** Logical actor/workspace references (unconstrained by hard delete FKs so security logs persist up to retention TTL).
- **Ownership Scope:** System Security & Compliance Audit.
- **Access & Privacy Classification:** Internal/security-restricted; workspace owners may view sanitized workspace membership/deletion events where appropriate; zero raw document text or PII secrets (`PDR-010`).
- **Integrity Constraints:** Append-only; retention duration governed by `MVP-UNR-15`; for `event_type = 'account.deleted'`, `actor_user_id` is `NULL`, `target_type = 'USER'`, `target_id` records an anonymized/opaque reference, `created_at` records the authoritative deletion completion timestamp, and `metadata_sanitized` records non-PII completion metadata (e.g., `deletion_initiated_at`, `job_id`).
- **Source References:** `PRD.md` `PDR-010`, `OQ-12`; `SYSTEM_ARCHITECTURE.md` Sec. J.6; `FRONTEND_BACKEND_AI_COMMUNICATION.md` Sec. 11.7.

---

## 4. Relationships and Cardinalities

### 4.1 Comprehensive Relationship Matrix

| Parent / Left Entity | Cardinality | Child / Right Entity | Participation (Parent / Child) | Cross-Domain / Hierarchy Type | Junction / Mechanism |
| :--- | :--- | :--- | :--- | :--- | :--- |
| `USER` | `1 : N` | `AUTH_IDENTITY` | Required (>=1) / Required | Domain 1 Parent-Child | `AUTH_IDENTITY.user_id` |
| `USER` | `1 : N` | `AUTH_TOKEN_FAMILY` | Optional (0..N) / Required | Domain 1 Parent-Child | `AUTH_TOKEN_FAMILY.user_id` |
| `USER` | `1 : 1` | `USER_PREFERENCE` | Required / Required | Domain 1 -> 2 (1:1 Extension) | `USER_PREFERENCE.user_id` |
| `USER` | `1 : 1` | `NOTIFICATION_PREFERENCE` | Required / Required | Domain 1 -> 11 (1:1 Extension) | `NOTIFICATION_PREFERENCE.user_id` |
| `USER` | `1 : 1` | `GAMIFICATION_PROFILE` | Required / Required | Domain 1 -> 10 (1:1 Extension) | `GAMIFICATION_PROFILE.user_id` |
| `USER` | `1 : N` | `USER_MEMORY_ENTRY` | Optional (0..N) / Required | Domain 1 -> 2 | `USER_MEMORY_ENTRY.user_id` |
| `USER` | `M : N` | `WORKSPACE` | Required (>=1 personal) / Required (>=1 owner) | Domain 1 <-> 3 (RBAC) | `WORKSPACE_MEMBER` |
| `WORKSPACE` | `1 : N` | `WORKSPACE_INVITATION` | Optional (0..N) / Required | Domain 3 Parent-Child | `WORKSPACE_INVITATION.workspace_id` |
| `WORKSPACE` | `1 : N` | `FOLDER` | Optional (0..N) / Required | Domain 3 Parent-Child | `FOLDER.workspace_id` |
| `FOLDER` | `1 : N` | `FOLDER` | Optional / Optional (`NULL` at root) | Domain 3 Self-Referencing Tree | `FOLDER(workspace_id, parent_folder_id)` |
| `EXAM_CURRICULUM_TEMPLATE` | `1 : N` | `CANONICAL_TOPIC` | Optional / Optional | Domain 4 Curated Tree | `CANONICAL_TOPIC.template_id` |
| `CANONICAL_TOPIC` | `1 : N` | `CANONICAL_TOPIC` | Optional / Optional | Domain 4 Self-Referencing Tree | `CANONICAL_TOPIC.parent_canonical_topic_id` |
| `EXAM_CURRICULUM_TEMPLATE` | `1 : N` | `SYLLABUS` | Optional / Optional (`NULL` if manual/AI) | Domain 4 Template -> Workspace | `SYLLABUS.source_template_id` |
| `WORKSPACE` | `1 : N` | `SYLLABUS` | Optional / Required | Domain 3 -> 4 | `SYLLABUS.workspace_id` |
| `SYLLABUS` | `1 : N` | `SUBJECT` | Optional / Required | Domain 4 Hierarchy | `SUBJECT(workspace_id, syllabus_id)` |
| `SUBJECT` | `1 : N` | `CHAPTER` | Optional / Required | Domain 4 Hierarchy | `CHAPTER(workspace_id, subject_id)` |
| `CHAPTER` | `1 : N` | `TOPIC` | Optional / Required | Domain 4 Hierarchy | `TOPIC(workspace_id, chapter_id)` |
| `TOPIC` | `1 : N` | `TOPIC` | Optional / Optional | Domain 4 Self-Referencing Subtopics | `TOPIC(workspace_id, parent_topic_id)` |
| `CANONICAL_TOPIC` | `1 : N` | `TOPIC` | Optional / Optional | Domain 4 Canonical Anchor | `TOPIC.canonical_topic_id` |
| `WORKSPACE` | `1 : N` | `SOURCE_ASSET` | Optional / Required | Domain 3 -> 5 | `SOURCE_ASSET.workspace_id` |
| `FOLDER` | `1 : N` | `SOURCE_ASSET` | Optional / Optional (`NULL` at root) | Domain 3 -> 5 | `SOURCE_ASSET(workspace_id, folder_id)` |
| `SOURCE_ASSET` | `1 : N` | `EXTRACTED_CHUNK` | Optional (0 until extracted) / Required | Domain 5 Parent-Child | `EXTRACTED_CHUNK(workspace_id, source_asset_id)` |
| `TOPIC` | `1 : N` | `EXTRACTED_CHUNK` | Optional / Optional | Domain 4 -> 5 | `EXTRACTED_CHUNK(workspace_id, topic_id)` |
| `WORKSPACE` | `1 : N` | `STUDY_KIT` | Optional / Required | Domain 3 -> 6 | `STUDY_KIT.workspace_id` |
| `FOLDER` | `1 : N` | `STUDY_KIT` | Optional / Optional (`NULL` at root) | Domain 3 -> 6 | `STUDY_KIT(workspace_id, folder_id)` |
| `STUDY_KIT` | `M : N` | `SOURCE_ASSET` | Required (>=1) / Optional | Domain 6 <-> 5 | `STUDY_KIT_SOURCE` |
| `WORKSPACE` | `1 : N` | `GENERATED_MATERIAL` | Optional / Required | Domain 3 -> 6 | `GENERATED_MATERIAL.workspace_id` |
| `FOLDER` | `1 : N` | `GENERATED_MATERIAL` | Optional / Optional (`NULL` at root) | Domain 3 -> 6 | `GENERATED_MATERIAL(workspace_id, folder_id)` |
| `STUDY_KIT` | `1 : N` | `GENERATED_MATERIAL` | Optional / Optional (`NULL` if standalone) | Domain 6 Parent-Child | `GENERATED_MATERIAL(workspace_id, study_kit_id)` |
| `TOPIC` | `1 : N` | `GENERATED_MATERIAL` | Optional / Optional | Domain 4 -> 6 | `GENERATED_MATERIAL(workspace_id, topic_id)` |
| `GENERATED_MATERIAL` | `M : N` | `SOURCE_ASSET` | Required (>=1) / Optional | Domain 6 <-> 5 (Deletion Safety) | `MATERIAL_SOURCE_ASSET` |
| `GENERATED_MATERIAL` | `1 : N` | `MATERIAL_VERSION` | Optional (0 while queued; >=1 when generated) / Required | Domain 6 Snapshot History | `MATERIAL_VERSION.material_id` |
| `MATERIAL_VERSION` | `1 : N` | `MATERIAL_VERSION` | Optional / Optional | Domain 6 Restore Lineage | `MATERIAL_VERSION.restored_from_version_id` |
| `EXTRACTED_CHUNK` | `1 : N` | `SOURCE_CITATION` | Optional / Optional (`NULL` only if chunk purged) | Domain 5 -> 6/7/8/9 Cross-Domain | `SOURCE_CITATION(workspace_id, source_asset_id, chunk_id)` |
| `WORKSPACE` | `1 : N` | `AI_CONVERSATION` | Optional / Required | Domain 3 -> 7 | `AI_CONVERSATION.workspace_id` |
| `AI_CONVERSATION` | `M : N` | `SOURCE_ASSET` | Optional / Optional | Domain 7 <-> 5 | `AI_CONVERSATION_SOURCE` |
| `SOURCE_ASSET` | `1 : N` | `AI_CONVERSATION` | Optional / Optional (`youtube_source_asset_id`) | Domain 5 -> 7 (Max 1 YouTube/Chat) | `AI_CONVERSATION(workspace_id, youtube_source_asset_id)` |
| `AI_CONVERSATION` | `1 : N` | `AI_MESSAGE` | Optional / Required | Domain 7 Parent-Child | `AI_MESSAGE.conversation_id` |
| `WORKSPACE` | `1 : N` | `DOUBT_INTERACTION` | Optional / Required | Domain 3 -> 7 | `DOUBT_INTERACTION.workspace_id` |
| `USER` | `1 : N` | `DOUBT_INTERACTION` | Optional / Optional (`NULL` if deleted in group) | Domain 1 -> 7 | `DOUBT_INTERACTION.user_id` |
| `SOURCE_ASSET` | `1 : N` | `DOUBT_INTERACTION` | Optional / Optional (`doubt_image`) | Domain 5 -> 7 | `DOUBT_INTERACTION(workspace_id, image_source_asset_id)` |
| `USER` | `1 : N` | `AI_USAGE_LOG` | Optional / Optional (`NULL` on account purge) | Domain 1 -> 7 Telemetry | `AI_USAGE_LOG.user_id` |
| `WORKSPACE` | `1 : N` | `EXAM_PATTERN` | Optional / Optional (`NULL` for global) | Domain 3 -> 8 | `EXAM_PATTERN.workspace_id` |
| `WORKSPACE` | `1 : N` | `QUESTION_BANK_ITEM` | Optional / Optional (`NULL` for global PYQs) | Domain 3 -> 8 | `QUESTION_BANK_ITEM.workspace_id` |
| `TOPIC` | `1 : N` | `QUESTION_BANK_ITEM` | Optional / Optional | Domain 4 -> 8 | `QUESTION_BANK_ITEM(workspace_id, topic_id)` |
| `EXAM_PATTERN` | `1 : N` | `QUESTION_BANK_ITEM` | Optional / Optional | Domain 8 | `QUESTION_BANK_ITEM.exam_pattern_id` |
| `CANONICAL_TOPIC` | `1 : N` | `QUESTION_BANK_ITEM` | Optional / Optional | Domain 4 -> 8 Cross-Domain | `QUESTION_BANK_ITEM.canonical_topic_id` |
| `WORKSPACE` | `1 : N` | `QUIZ` | Optional / Optional (`NULL` for personal sets) | Domain 3 -> 8 | `QUIZ.workspace_id` |
| `EXAM_PATTERN` | `1 : N` | `QUIZ` | Optional / Optional | Domain 8 | `QUIZ.exam_pattern_id` |
| `QUIZ` | `1 : N` | `QUIZ_SECTION` | Optional (0 for simple quizzes) / Required | Domain 8 Parent-Child | `QUIZ_SECTION.quiz_id` |
| `QUIZ` | `M : N` | `QUESTION_BANK_ITEM` | Optional (0 while queued; >=1 when completed) / Optional | Domain 8 | `QUIZ_QUESTION` |
| `QUIZ_SECTION` | `1 : N` | `QUIZ_QUESTION` | Optional / Optional | Domain 8 Section Grouping | `QUIZ_QUESTION(quiz_id, quiz_section_id)` |
| `USER` | `M : N` | `QUESTION_BANK_ITEM` | Optional / Required | Domain 1 <-> 8 | `QUESTION_BOOKMARK` |
| `USER` | `1 : N` | `EXAM_ATTEMPT` | Optional / Required | Domain 1 -> 8 (User-Private) | `EXAM_ATTEMPT.user_id` |
| `QUIZ` | `1 : N` | `EXAM_ATTEMPT` | Optional / Optional (`NULL` if deleted) | Domain 8 Shared -> Private Boundary | `EXAM_ATTEMPT.quiz_id` |
| `EXAM_PATTERN` | `1 : N` | `EXAM_ATTEMPT` | Optional / Optional | Domain 8 | `EXAM_ATTEMPT.exam_pattern_id` |
| `EXAM_ATTEMPT` | `1 : N` | `ATTEMPT_RESPONSE` | Optional / Required | Domain 8 Parent-Child | `ATTEMPT_RESPONSE(user_id, attempt_id)` |
| `QUESTION_BANK_ITEM` | `1 : N` | `ATTEMPT_RESPONSE` | Optional / Optional (`NULL` if deleted) | Domain 8 (`question_snapshot_payload` preserved) | `ATTEMPT_RESPONSE.question_id` |
| `QUIZ_SECTION` | `1 : N` | `ATTEMPT_RESPONSE` | Optional / Optional | Domain 8 | `ATTEMPT_RESPONSE.quiz_section_id` |
| `WORKSPACE` | `1 : N` | `FLASHCARD_DECK` | Optional / Required | Domain 3 -> 9 | `FLASHCARD_DECK.workspace_id` |
| `FOLDER` | `1 : N` | `FLASHCARD_DECK` | Optional / Optional (`NULL` at root) | Domain 3 -> 9 | `FLASHCARD_DECK(workspace_id, folder_id)` |
| `STUDY_KIT` | `1 : N` | `FLASHCARD_DECK` | Optional / Optional | Domain 6 -> 9 | `FLASHCARD_DECK(workspace_id, study_kit_id)` |
| `FLASHCARD_DECK` | `1 : N` | `FLASHCARD` | Optional / Required | Domain 9 Parent-Child | `FLASHCARD(workspace_id, deck_id)` |
| `TOPIC` | `1 : N` | `FLASHCARD` | Optional / Optional | Domain 4 -> 9 | `FLASHCARD(workspace_id, topic_id)` |
| `FLASHCARD` | `1 : N` | `FLASHCARD_REVISION` | Optional (0 until edited/seeded; >=1) / Required | Domain 9 Card Audit | `FLASHCARD_REVISION.flashcard_id` |
| `USER` | `1 : N` | `REVISION_SCHEDULE` | Optional / Required | Domain 1 -> 9 (User-Private) | `REVISION_SCHEDULE.user_id` |
| `FLASHCARD` | `1 : N` | `REVISION_SCHEDULE` | Optional / Optional | Domain 9 Shared -> Private Boundary | `REVISION_SCHEDULE.flashcard_id` |
| `TOPIC` | `1 : N` | `REVISION_SCHEDULE` | Optional / Optional | Domain 4 -> 9 | `REVISION_SCHEDULE.topic_id` |
| `REVISION_SCHEDULE` | `1 : N` | `FLASHCARD_REVIEW_LOG` | Optional / Optional | Domain 9 Parent-Child | `FLASHCARD_REVIEW_LOG(user_id, revision_schedule_id)` |
| `USER` | `1 : N` | `TOPIC_MASTERY` | Optional / Required | Domain 1 -> 10 (User-Private) | `TOPIC_MASTERY.user_id` |
| `TOPIC` | `1 : N` | `TOPIC_MASTERY` | Optional / Required | Domain 4 -> 10 | `TOPIC_MASTERY(workspace_id, topic_id)` |
| `USER` | `1 : N` | `CANONICAL_TOPIC_MASTERY` | Optional / Required | Domain 1 -> 10 (Cross-Workspace Rollup) | `CANONICAL_TOPIC_MASTERY.user_id` |
| `CANONICAL_TOPIC` | `1 : N` | `CANONICAL_TOPIC_MASTERY` | Optional / Required | Domain 4 -> 10 | `CANONICAL_TOPIC_MASTERY.canonical_topic_id` |
| `USER` | `1 : N` | `PREPARATION_SNAPSHOT` | Optional / Required | Domain 1 -> 10 | `PREPARATION_SNAPSHOT.user_id` |
| `USER` | `1 : N` | `LEARNING_GOAL` | Optional / Required | Domain 1 -> 10 | `LEARNING_GOAL.user_id` |
| `SYLLABUS` | `1 : N` | `LEARNING_GOAL` | Optional / Optional | Domain 4 -> 10 | `LEARNING_GOAL(workspace_id, syllabus_id)` |
| `LEARNING_GOAL` | `1 : N` | `GOAL_MILESTONE` | Optional / Required | Domain 10 Parent-Child | `GOAL_MILESTONE(user_id, goal_id)` |
| `LEARNING_GOAL` | `1 : N` | `STUDY_PLAN_TASK` | Optional / Optional | Domain 10 Parent-Child | `STUDY_PLAN_TASK(user_id, goal_id)` |
| `TOPIC` | `1 : N` | `STUDY_PLAN_TASK` | Optional / Optional | Domain 4 -> 10 | `STUDY_PLAN_TASK.topic_id` |
| `LEARNING_GOAL` | `1 : N` | `PLAN_ADJUSTMENT_PROPOSAL` | Optional / Optional | Domain 10 Parent-Child | `PLAN_ADJUSTMENT_PROPOSAL(user_id, goal_id)` |
| `USER` | `1 : N` | `STUDY_TIMER_SESSION` | Optional / Required | Domain 1 -> 10 | `STUDY_TIMER_SESSION.user_id` |
| `SUBJECT` | `1 : N` | `STUDY_TIMER_SESSION` | Optional / Optional | Domain 4 -> 10 | `STUDY_TIMER_SESSION(workspace_id, subject_id)` |
| `TOPIC` | `1 : N` | `STUDY_TIMER_SESSION` | Optional / Optional | Domain 4 -> 10 | `STUDY_TIMER_SESSION(workspace_id, topic_id)` |
| `STUDY_TIMER_SESSION` | `1 : N` | `TIMER_CORRECTION_AUDIT` | Optional / Required | Domain 10 Audit Child | `TIMER_CORRECTION_AUDIT(user_id, timer_session_id)` |
| `USER` | `1 : N` | `USER_BADGE_AND_CHALLENGE`, `XP_LEDGER_EVENT` | Optional / Required | Domain 1 -> 10 | `user_id` |
| `WORKSPACE` | `1 : N` | `WORKSPACE_EVENT`, `CHAT_MESSAGE` | Optional / Required | Domain 3 -> 11 | `workspace_id` |
| `GENERATED_MATERIAL` | `1 : N` | `COMMENT_THREAD` | Optional / Required | Domain 6 -> 11 | `COMMENT_THREAD(workspace_id, material_id)` |
| `COMMENT_THREAD` | `1 : N` | `COMMENT_MESSAGE` | Required (>=1) / Required | Domain 11 Parent-Child | `COMMENT_MESSAGE(workspace_id, thread_id)` |
| `COMMENT_MESSAGE` | `1 : N` | `COMMENT_MESSAGE` | Optional / Optional | Domain 11 Same-Thread Replies | `COMMENT_MESSAGE(workspace_id, thread_id, parent_comment_id)` |
| `USER` | `1 : N` | `NOTIFICATION`, `REMINDER_RULE` | Optional / Required | Domain 1 -> 11 | `user_id` |
| `REMINDER_RULE` | `1 : N` | `REMINDER_DELIVERY_LOG` | Optional / Required | Domain 11 Parent-Child | `REMINDER_DELIVERY_LOG(user_id, reminder_rule_id)` |
| `USER` | `1 : N` | `CALENDAR_CONNECTION` | Optional / Required | Domain 1 -> 12 | `CALENDAR_CONNECTION.owner_user_id` |
| `CALENDAR_CONNECTION` | `1 : N` | `CALENDAR_SYNC_MAPPING` | Optional / Required | Domain 12 Parent-Child | `CALENDAR_SYNC_MAPPING(owner_user_id, calendar_connection_id)` |
| `USER` | `1 : N` | `BACKGROUND_JOB`, `OFFLINE_SYNC_EVENT`, `IDEMPOTENCY_RECORD` | Optional / Required | Domain 1 -> 13 | `user_id` |
| `WORKSPACE` | `1 : N` | `BACKGROUND_JOB`, `PDF_EXPORT` | Optional / Optional (`BACKGROUND_JOB`) / Required (`PDF_EXPORT`) | Domain 3 -> 13 | `workspace_id` |
| `BACKGROUND_JOB` | `1 : 0..1` | `PDF_EXPORT` | Optional / Required | Domain 13 Parent-Child | `PDF_EXPORT.job_id` |
| `OFFLINE_SYNC_EVENT` | `1 : 0..1` | `SYNC_CONFLICT_RECORD` | Optional / Required | Domain 13 (1:0..1 Conflict) | `SYNC_CONFLICT_RECORD(user_id, sync_event_id)` |

### 4.2 Explanation of Junction Entities

- **`WORKSPACE_MEMBER`:** Resolves `USER <-> WORKSPACE` M:N membership while storing `role` (`owner`/`editor`/`viewer`), independent `can_comment`, and private `notifications_muted`.
- **`STUDY_KIT_SOURCE` & `MATERIAL_SOURCE_ASSET`:** Resolve M:N lineage between compiled/generated outputs and `SOURCE_ASSET`s. Separating `MATERIAL_SOURCE_ASSET` ensures deleting one `GENERATED_MATERIAL` removes only its link row without deleting shared `SOURCE_ASSET`s or `EXTRACTED_CHUNK`s (`MVP-041`).
- **`AI_CONVERSATION_SOURCE`:** Associates multiple uploaded workspace documents with a single `AI_CONVERSATION` while `AI_CONVERSATION.youtube_source_asset_id` enforces at most one YouTube video per chat (`MVP-007`).
- **`QUIZ_QUESTION`:** Resolves `QUIZ <-> QUESTION_BANK_ITEM` M:N reuse (e.g., building custom sets, wrong-question retries, or mock exams from existing bank items) while storing quiz-specific `display_order`, `quiz_section_id`, `positive_marks`, and `negative_marks` (`MVP-034`, `MVP-048`, `MVP-053`).
- **`QUESTION_BOOKMARK`:** Resolves `USER <-> QUESTION_BANK_ITEM` M:N bookmarking privately per student (`MVP-048`).

### 4.3 Polymorphic Relationships Summary

*(Standard single-table foreign keys do not enforce polymorphic ID columns; governance and application-layer validation rules for every polymorphic reference below are detailed in Section 9.3.)*

- **`SOURCE_CITATION` (`target_type`, `target_id`):** Links verified `EXTRACTED_CHUNK`s to `GENERATED_MATERIAL`, `AI_MESSAGE`, `DOUBT_INTERACTION`, `QUESTION_BANK_ITEM`, or `FLASHCARD` within the same `workspace_id`.
- **`XP_LEDGER_EVENT` (`source_entity_type`, `source_entity_id`):** Links anti-guessing XP awards to `user_id`-owned `EXAM_ATTEMPT`, `FLASHCARD_REVIEW_LOG`, `STUDY_TIMER_SESSION`, `USER_BADGE_AND_CHALLENGE`, or `GOAL_MILESTONE`.
- **`CALENDAR_SYNC_MAPPING` (`local_entity_type`, `local_entity_id`):** Links Google Calendar mappings to `owner_user_id`-owned `STUDY_PLAN_TASK`, `REVISION_SCHEDULE`, or `LEARNING_GOAL` deadlines.
- **`INDEX_SYNC_RECORD` (`target_type`, `target_id`):** Tracks search/vector sync state for `EXTRACTED_CHUNK`, `GENERATED_MATERIAL`, `QUESTION_BANK_ITEM`, or `AI_CONVERSATION`.
- **`PDF_EXPORT` (`target_type`, `target_id`):** Targets workspace-scoped `STUDY_KIT` or `GENERATED_MATERIAL`.
- **`OFFLINE_SYNC_EVENT` / `SYNC_CONFLICT_RECORD` (`event_type`/`entity_type`, `entity_id`):** References offline-reconciled `FLASHCARD`, `STUDY_TIMER_SESSION`, `QUESTION_BANK_ITEM`, or `GENERATED_MATERIAL`.
- **`PREPARATION_SNAPSHOT` (`scope_type`, `scope_id`):** References `WORKSPACE` or `SYLLABUS` (or `NULL` for `overall`).
- **`SECURITY_AUDIT_LOG` (`target_type`, `target_id`):** Intentionally unconstrained historical audit pointer across entities.

---

## 5. Ownership, Permissions and Privacy

### 5.1 Workspace Types & Role Permissions (`MVP-012`–`018`, `COMM` Sec. 5.3)

- **Personal Workspaces (`workspace_type = 'personal'`):** Auto-provisioned upon onboarding (with additional personal workspaces allowed per subject/semester/course/exam per `MVP-050`). Contains exactly one `WORKSPACE_MEMBER` (`role = 'owner'`, matching `WORKSPACE.owner_user_id`). No invitations or external members are permitted.
- **Shared Workspaces (`workspace_type = 'shared'`):** Created by a user (`Owner`) for collaborative study. All members are governed by three finalized roles plus one independent boolean flag:
  - **`Owner`:** Full workspace control—invite/remove members, assign `Editor`/`Viewer` roles, toggle `can_comment`, upload/edit/delete folders/sources/materials/quizzes/decks, start and prompt **Group AI**, use **Individual AI**, and delete the workspace. Cannot view another member's private preference memory, Individual AI conversations, or personal analytics (`MEM-004`).
  - **`Editor`:** Upload `SOURCE_ASSET`s, organize `FOLDER`s, edit `GENERATED_MATERIAL`s, restore `MATERIAL_VERSION`s, generate shared `STUDY_KIT`s/`FLASHCARD_DECK`s/`QUIZ`zes/visuals, start and prompt **Group AI**, and use private **Individual AI**. Cannot invite/remove members, change roles, or delete the workspace.
  - **`Viewer`:** Read/study shared materials, download permitted `PDF_EXPORT`s/`SOURCE_ASSET`s, search permitted workspace content, read **Group AI** conversations (without prompting or mutating), use private **Individual AI** over permitted sources, and take shared/personal quizzes & flashcards (logging attempts/reviews **privately**). Cannot upload, edit, move, delete, generate shared artifacts, or start Group AI.
  - **`can_comment` (Independent Permission Flag):** Boolean attribute on `WORKSPACE_MEMBER` grantable to `Viewer` or `Editor` (`Owner` is always `true`). Permits creating `COMMENT_THREAD`s, posting `COMMENT_MESSAGE` replies, and triggering `@mentions`. Never grants edit, upload, quiz-generation, or Group AI initiation privileges.

### 5.2 Shared Workspace Content vs. Strictly User-Owned Private Data

| Data Category | Entities | Legal Owner | Access Rule & Cross-Member Isolation |
| :--- | :--- | :--- | :--- |
| **Workspace Content & Sources** | `WORKSPACE`, `FOLDER`, `SYLLABUS`..`TOPIC`, `SOURCE_ASSET`, `EXTRACTED_CHUNK`, `STUDY_KIT`, `GENERATED_MATERIAL`, `MATERIAL_VERSION`, `SOURCE_CITATION`, `FLASHCARD_DECK`, `FLASHCARD`, `FLASHCARD_REVISION`, `QUIZ`, `QUIZ_SECTION`, `QUIZ_QUESTION`, `PDF_EXPORT` | **Workspace (`workspace_id`)** | Shared across active `WORKSPACE_MEMBER`s by role. `created_by_user_id` is attribution only—not exclusive ownership. A shared `QUIZ` or `FLASHCARD_DECK` never reveals which members took it or how they scored. |
| **Collaboration Streams** | `CHAT_MESSAGE`, `COMMENT_THREAD`, `COMMENT_MESSAGE`, `WORKSPACE_EVENT` | **Workspace (`workspace_id`)** | Scoped strictly to active `WORKSPACE_MEMBER`s of `{workspace_id}`. |
| **Group AI Conversations & Doubts** | `AI_CONVERSATION` (`group`), `AI_MESSAGE` (`group`), `DOUBT_INTERACTION` (`group`) | **Workspace (`workspace_id`)** | `Owner`/`Editor` can prompt; `Viewer` read-only. **Strictly excludes** all members' `USER_PREFERENCE`, `USER_MEMORY_ENTRY`, `EXAM_ATTEMPT`, `TOPIC_MASTERY`, `CANONICAL_TOPIC_MASTERY`, and `PREPARATION_SNAPSHOT` (`MEM-004`). |
| **Individual AI & Private Doubts** | `AI_CONVERSATION` (`individual`), `AI_MESSAGE` (`individual`), `DOUBT_INTERACTION` (`individual`) | **User (`user_id`)** | Accessible **only** by `owner_user_id` (`Self`), even when grounded on shared workspace `SOURCE_ASSET`s. Allowed to apply `user_id`'s `USER_MEMORY_ENTRY` when `memory_enabled = true`. |
| **Personal Quiz Attempts, Answers & Scores** | `EXAM_ATTEMPT`, `ATTEMPT_RESPONSE`, `QUESTION_BOOKMARK` | **User (`user_id`)** | Strictly accessible to `user_id` (`Self`). A shared `QUIZ` must **never** expose one member's attempts, selected answers, rubric feedback, marks, or accuracy to workspace `Owner`s, `Editor`s, or other `Viewer`s. |
| **Personal Revision History & Timers** | `REVISION_SCHEDULE`, `FLASHCARD_REVIEW_LOG`, `STUDY_TIMER_SESSION`, `TIMER_CORRECTION_AUDIT` | **User (`user_id`)** | Strictly accessible to `user_id` (`Self`). Even when reviewing a shared workspace `FLASHCARD`, recall ratings and next review intervals belong privately to `user_id`. |
| **Personal Analytics, Mastery & Plans** | `TOPIC_MASTERY`, `CANONICAL_TOPIC_MASTERY`, `PREPARATION_SNAPSHOT`, `LEARNING_GOAL`, `GOAL_MILESTONE`, `STUDY_PLAN_TASK`, `PLAN_ADJUSTMENT_PROPOSAL` | **User (`user_id`)** | Strictly accessible to `user_id` (`Self`). Even a `PREPARATION_SNAPSHOT` with `scope_type = 'workspace'` is strictly private to that single student. |
| **Personal Memory, Integrations & Sync** | `USER_PREFERENCE`, `USER_MEMORY_ENTRY`, `NOTIFICATION*`, `REMINDER*`, `CALENDAR_*`, `OFFLINE_SYNC_EVENT`, `SYNC_CONFLICT_RECORD`, `IDEMPOTENCY_RECORD` | **User (`user_id`)** | Strictly accessible to `user_id` (`Self`). |
| **Gamification & Optional Leaderboards** | `GAMIFICATION_PROFILE`, `USER_BADGE_AND_CHALLENGE`, `XP_LEDGER_EVENT` | **User (`user_id`)** | Private to `user_id` by default (`leaderboard_opt_in = false`). When `leaderboard_opt_in = true`, optional individual/group leaderboards (`MVP-046`) expose **only** `display_name`, rank, `total_xp`, and `current_streak_days`—never Preparation Scores, weak topics, quiz answers, or preference memory (`MEM-004`). |

---

## 6. Canonical Topic Identity

### 6.1 Two-Tier Syllabus & Topic Architecture

To support all three confirmed syllabus modes (`manual`, `ai_detected`, `template_selected` per `MVP-021`), nested topic/subtopic filtering (`MVP-034`), and private cross-workspace mastery tracking (`MVP-024`, `MEM-004`), topics are modeled in two decoupled tiers:

1. **Global Reference Tier (`EXAM_CURRICULUM_TEMPLATE` -> `CANONICAL_TOPIC`):**
   - Stores curated boards, universities, and competitive exam taxonomies (pending `MVP-UNR-07`) as a self-referencing `CANONICAL_TOPIC` tree (`subject -> chapter -> topic -> subtopic`).
   - Completely independent of any student `WORKSPACE` or `USER`.
2. **Workspace Syllabus Tier (`SYLLABUS` -> `SUBJECT` -> `CHAPTER` -> `TOPIC`):**
   - Each workspace maintains its own `SYLLABUS` (`creation_mode`: `manual` | `ai_detected` | `template_selected`), allowing students and collaborators to create custom topics (`origin_type = 'user_created'`), accept AI-segmented topics (`origin_type = 'ai_detected'`), or import a template (`origin_type = 'template_imported'`).
   - `TOPIC` supports arbitrary subtopic nesting via self-referencing `parent_topic_id`.
   - `TOPIC.canonical_topic_id` (and `QUESTION_BANK_ITEM.canonical_topic_id`) provides an **optional** link to `CANONICAL_TOPIC`. Unmapped custom or AI-detected topics operate normally inside their workspace with `canonical_topic_id = NULL`.

### 6.2 Cross-Workspace Mastery Aggregation & Privacy Boundaries

```mermaid
erDiagram
    CANONICAL_TOPIC ||--o{ TOPIC : "optionally anchors"
    WORKSPACE ||--o{ TOPIC : "owns workspace syllabus"
    CANONICAL_TOPIC ||--o{ CANONICAL_TOPIC_MASTERY : "aggregates privately"
    TOPIC ||--o{ TOPIC_MASTERY : "tracks workspace local"
    USER ||--o{ TOPIC_MASTERY : "owns"
    USER ||--o{ CANONICAL_TOPIC_MASTERY : "owns"
    USER ||--o{ ATTEMPT_RESPONSE : "owns"
```

- **Workspace-Local Mastery (`TOPIC_MASTERY`):** Aggregates `ATTEMPT_RESPONSE`s for `(user_id, topic_id)` within a single workspace. Strictly private to `user_id`.
- **Cross-Workspace Canonical Mastery (`CANONICAL_TOPIC_MASTERY`):** Whenever a student answers a `QUESTION_BANK_ITEM` or reviews a topic whose `TOPIC.canonical_topic_id` (or `QUESTION_BANK_ITEM.canonical_topic_id`) is non-null, the deterministic analytics engine updates `(user_id, canonical_topic_id)` using **only `user_id`'s own recorded assessment events**.
- **Privacy Guarantee (`MEM-004`):**
  1. `CANONICAL_TOPIC_MASTERY` is queryable **only** by `user_id` on their personal Dashboard, Personal Planner, and Individual AI context.
  2. Shared workspaces and Group AI can never read `TOPIC_MASTERY` or `CANONICAL_TOPIC_MASTERY`.
  3. Studying the same canonical topic in Workspace A (Personal) and Workspace B (Shared) updates `user_id`'s personal mastery without Workspace B members ever learning that Workspace A exists or viewing Workspace A's materials or scores.
  4. If Workspace B is deleted, Workspace B's `TOPIC` rows are purged, while the student's `CANONICAL_TOPIC_MASTERY` and historical `ATTEMPT_RESPONSE` scores remain intact (`canonical_topic_id` is global).

---

## 7. Versioning Strategy

Different entities have fundamentally different mutability and audit requirements; therefore, Gyaani avoids forcing every entity into one generic versioning pattern:

| Domain Artifact | Versioning Mechanism | Behavior & Rationale (Source Basis) |
| :--- | :--- | :--- |
| **1. Generated Materials** (`GENERATED_MATERIAL` — summaries, notes, definitions, formulas, 9 visual formats) | **Full Immutable Snapshots (`MATERIAL_VERSION`)** + `current_version_number` optimistic lock | `MVP-011` and `COMM` Sec. 14.3 explicitly require inspecting prior versions (with timestamp + editor attribution) and restoring an earlier version (`POST /api/v1/materials/{id}/versions`). Every save/AI generation/restore writes a complete `MATERIAL_VERSION` row. |
| **2. Flashcard Decks & Flashcards** (`FLASHCARD_DECK`, `FLASHCARD`) | **Lightweight Card-Level Revision Audit (`FLASHCARD_REVISION`)** + `current_version_number` on `FLASHCARD` | `MVP-010` allows editing flashcards to fix OCR/AI typos and `MVP-011` covers version history, while `COMM` Sec. 14.4 separates decks from `/materials/{id}/versions`. Recording lightweight card-level revisions keeps `flashcard_id` stable so user `REVISION_SCHEDULE` intervals are never broken on typo edits and avoids duplicating entire 50-card decks per single-card edit *(Approved Architectural Decision — Refinement Area 5)*. |
| **3. Quizzes & Question Bank Items** (`QUIZ`, `QUESTION_BANK_ITEM`) | **Immutable Curated PYQs (`verified_pyq`) + Lightweight `question_version` Counter** | Verified PYQs (`MVP-052`) are curator-managed and immutable to students. Workspace/student-created questions track a simple `question_version` integer on edits rather than collaborative document version trees. |
| **4. Historical Exam Attempts** (`EXAM_ATTEMPT`, `ATTEMPT_RESPONSE`) | **Immutable Attempt-Time Snapshots (`question_snapshot_payload`, `marking_rule_snapshot`)** | Deterministic Preparation Scores (`APR-001`) and post-exam answer review (`MVP-048`) require historical attempts to preserve the exact stem, options, rubric, and negative-marking rule presented to the student—even if the underlying workspace `QUESTION_BANK_ITEM` is later edited or deleted. |
| **5. Collaborative Editing Checkpoints** (Live co-editing on `GENERATED_MATERIAL`) | **Ephemeral WS Deltas + Periodic `MATERIAL_VERSION` Checkpoints (`collab_checkpoint`) + Optional `crdt_state_snapshot`** | Concrete CRDT/OT library selection is deferred to Task 1.8 (`MVP-UNR-06`). Real-time `doc.delta` messages stream over WebSockets (`COMM` Sec. 9.2) and flush periodically/on idle into immutable `MATERIAL_VERSION` snapshots (`SYS-ARCH` G.2), avoiding database bloat per keystroke. Offline collaborative editing is prohibited (`MVP-047`). |

---

## 8. Data Lifecycle, Retention and Deletion

### 8.1 Source & Material Deletion Lineage

```mermaid
flowchart LR
    Bin["Private Object Storage Binary"] -.->|"retain_original=false or DELETE binary"| PurgeBin["Purged Immediately (Chunks & Materials Intact)"]
    SA["SOURCE_ASSET"] -->|"1:N"| Chk["EXTRACTED_CHUNK + Vector/FTS"]
    SA -->|"M:N via MATERIAL_SOURCE_ASSET"| GM1["GENERATED_MATERIAL A"]
    SA -->|"M:N via MATERIAL_SOURCE_ASSET"| GM2["GENERATED_MATERIAL B"]
    Chk -->|"SOURCE_CITATION"| GM1
    Chk -->|"SOURCE_CITATION"| GM2
    GM1 -->|"DELETE material A"| PurgeGM1["Purges ONLY Material A, Versions A, Comments A, Material A Index (Never SA, Chunks, or Material B)"]
```

### 8.2 Complete Deletion Lifecycle Matrix

*(Enforces `PRD.md` `PDR-002`–`005`, `PDR-010`, `MVP_SCOPE.md` `MVP-041` & Sec. 7, and `SYSTEM_ARCHITECTURE.md` Sec. F.2, J.5.)*

| Deletion Operation | Immediately Hidden (Active Views) | Permanently Deleted (Active Stores) | Retained Intact | Anonymized / De-linked | Asynchronous Cleanup (`BACKGROUND_JOB`) | References Preserved |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **1. Original Source File Deletion** *(auto-purge post-extraction when `retain_original = false` OR `DELETE /api/v1/sources/{id}` binary purge)* | Raw download link disabled (`object_storage_key = NULL`, `original_purged_at` set). | Raw binary object in Private Object Storage. | `SOURCE_ASSET` metadata row (if derived chunks/materials exist), `EXTRACTED_CHUNK` rows & chunk indexes, `STUDY_KIT`, `GENERATED_MATERIAL`, `MATERIAL_VERSION`, `SOURCE_CITATION`, `AI_CONVERSATION`, `QUIZ`, personal analytics. | None. | Worker/queued deletion of raw binary from Object Storage (`PDR-002`, `PDR-003`). | `SOURCE_ASSET.source_asset_id` -> `EXTRACTED_CHUNK.chunk_id` -> `SOURCE_CITATION` (Ask AI grounding & citations continue functioning without raw file, `SYS-ARCH` F.2). |
| **2. Extracted Text Deletion** *(explicit purge of a `SOURCE_ASSET`'s extracted chunks)* | Chunk search/RAG visibility removed immediately. *(Blocked via `RESTRICT` if active `MATERIAL_SOURCE_ASSET` links exist unless user confirms unlinking.)* | `EXTRACTED_CHUNK` rows for that `source_asset_id`, chunk `INDEX_SYNC_RECORD` + Vector/FTS entries, `AI_CONVERSATION_SOURCE` links; if no materials depend on it (or unlinked) & binary also purged, `SOURCE_ASSET` metadata row. | Existing `GENERATED_MATERIAL`s & `MATERIAL_VERSION`s (`MVP-041`), other `SOURCE_ASSET`s & their chunks, personal `EXAM_ATTEMPT`/analytics *(pending `OQ-14`)*. | On kept `GENERATED_MATERIAL`s: `SOURCE_CITATION.chunk_id -> NULL`, `source_asset_id -> NULL`, **`excerpt_snapshot -> NULL`** (redacted so purged private source text is not exposed), `source_unavailable = true` (preserving only `location_label` / `"Source removed"`); `AI_CONVERSATION.youtube_source_asset_id -> NULL`. | Worker purge of Vector & FTS entries for deleted `chunk_id`s (`PDR-010`), plus Object Storage binary purge if requested. | `GENERATED_MATERIAL`s, `STUDY_KIT`s, and unrelated `SOURCE_ASSET`/`EXTRACTED_CHUNK` rows. |
| **3. Generated Material Deletion** (`DELETE /api/v1/materials/{id}`) | Target `GENERATED_MATERIAL` (`deletion_state = 'pending_purge'`). | Target `GENERATED_MATERIAL`, its `MATERIAL_VERSION` rows, `MATERIAL_SOURCE_ASSET` link rows, `SOURCE_CITATION` (`target_type = 'material'`), `COMMENT_THREAD` / `COMMENT_MESSAGE`, material-level `INDEX_SYNC_RECORD` + Vector/FTS entries, and `PDF_EXPORT` rows (`target_type = 'material'`). | **Retained `SOURCE_ASSET` binaries & metadata; ALL `EXTRACTED_CHUNK` rows & chunk Vector/FTS indexes (`MVP-041`)**; parent `STUDY_KIT` & sibling materials; `QUIZ`; `FLASHCARD_DECK`; `AI_CONVERSATION`; unrelated workspace content; *(historical `EXAM_ATTEMPT`/`TOPIC_MASTERY` pending `OQ-14`)*. | None *(unless `OQ-14` dictates de-linking historical quiz score contributions)*. | Worker purge of material-specific Vector/FTS entries and `PDF_EXPORT` PDFs in Object Storage (`SYS-ARCH` J.5). | `SOURCE_ASSET` <-> `EXTRACTED_CHUNK` preserved for all sibling/future materials and Ask AI (`MVP-041`). |
| **4. Study Kit Deletion** (`DELETE` compiled `STUDY_KIT`) | Target `STUDY_KIT` (`deletion_state = 'pending_purge'`). | `STUDY_KIT`, `STUDY_KIT_SOURCE` links, `PDF_EXPORT`s (`target_type = 'study_kit'`), and bundled child `GENERATED_MATERIAL`s owned exclusively by that kit (applying Row 3 rules per child; optionally unlinked if detached). | **All `SOURCE_ASSET` metadata & retained binaries; all `EXTRACTED_CHUNK` rows & chunk indexes (`MVP-041`)**; unlinked/standalone materials; `QUIZ`; `FLASHCARD_DECK`; `AI_CONVERSATION`; personal analytics *(pending `OQ-14`)*. | Any standalone kept materials set `study_kit_id -> NULL`. | Worker purge of kit-level `PDF_EXPORT` PDFs in Object Storage and child material index entries. | `SOURCE_ASSET` & `EXTRACTED_CHUNK` remain valid for all other workspace resources. |
| **5. Workspace Deletion** (`DELETE /api/v1/workspaces/{id}` by `Owner`) | Entire `WORKSPACE` (`deletion_state = 'pending_purge'`), membership access, and search results immediately hidden. | `WORKSPACE`, `WORKSPACE_MEMBER`, `WORKSPACE_INVITATION`, `FOLDER`, `SYLLABUS`..`TOPIC`, workspace `SOURCE_ASSET`s + binaries, `EXTRACTED_CHUNK`s, workspace `INDEX_SYNC_RECORD`/Vector/FTS entries, `STUDY_KIT`, `GENERATED_MATERIAL`, `MATERIAL_VERSION`, `SOURCE_CITATION`, `AI_CONVERSATION` (Group & workspace Individual), `AI_MESSAGE`, `DOUBT_INTERACTION`, `QUIZ`..`QUIZ_QUESTION`, `FLASHCARD_DECK`, `FLASHCARD`, `FLASHCARD_REVISION`, `COMMENT_*`, `CHAT_MESSAGE`, `WORKSPACE_EVENT`, `PDF_EXPORT`s, workspace `QUESTION_BANK_ITEM`s, workspace-card `REVISION_SCHEDULE`s. | Member `USER` accounts, `USER_PREFERENCE`, `USER_MEMORY_ENTRY`, global `EXAM_CURRICULUM_TEMPLATE`/`CANONICAL_TOPIC`/`EXAM_PATTERN`/`verified_pyq`, members' personal `EXAM_ATTEMPT`/`ATTEMPT_RESPONSE`/`FLASHCARD_REVIEW_LOG`/`STUDY_TIMER_SESSION`/`CANONICAL_TOPIC_MASTERY`/overall `PREPARATION_SNAPSHOT`. | Members' `EXAM_ATTEMPT.workspace_id`/`quiz_id` -> `NULL` (**preserving `quiz_title_snapshot`**); `ATTEMPT_RESPONSE.question_id` -> `NULL` (**preserving `question_snapshot_payload` & `marking_rule_snapshot`**); `FLASHCARD_REVIEW_LOG.flashcard_id`/`revision_schedule_id` -> `NULL`; `STUDY_TIMER_SESSION.workspace_id`/`subject_id`/`topic_id` -> `NULL`; `SECURITY_AUDIT_LOG` & `AI_USAGE_LOG` retain sanitized non-content records. | Async `BACKGROUND_JOB` purges all workspace Object Storage binaries/PDFs, Vector/FTS workspace partitions, and workspace DB records in batches. | Member `CANONICAL_TOPIC_MASTERY`, historical `EXAM_ATTEMPT` scores & `quiz_title_snapshot`, and global curated catalogs. |
| **6. Account Deletion** (`DELETE /api/v1/users/me`) | **Initiation (`deleting`):** `USER.account_status` transitions `active -> deleting` (`deletion_initiated_at` stamped), immediate `AUTH_TOKEN_FAMILY` revocation, WebSocket termination, API/login rejection, personal workspace hiding (`deletion_state = 'pending_purge'`), and `BACKGROUND_JOB` (`account_deletion`) queued (`PDR-005`, `PDR-010`). | **Completion (physical purge of active tables):** Physical deletion of `USER` row (no terminal tombstone kept in `USER`) together with `AUTH_IDENTITY`, `AUTH_TOKEN_FAMILY`, `USER_PREFERENCE`, `USER_MEMORY_ENTRY`, `NOTIFICATION*`, `REMINDER*`, `CALENDAR_*`, `OFFLINE_SYNC_EVENT`, `SYNC_CONFLICT_RECORD`, `IDEMPOTENCY_RECORD`, `LEARNING_GOAL`..`PLAN_ADJUSTMENT_PROPOSAL`, `STUDY_TIMER_SESSION`, `TIMER_CORRECTION_AUDIT`, `EXAM_ATTEMPT`, `ATTEMPT_RESPONSE`, `QUESTION_BOOKMARK`, `REVISION_SCHEDULE`, `FLASHCARD_REVIEW_LOG`, `TOPIC_MASTERY`, `CANONICAL_TOPIC_MASTERY`, `PREPARATION_SNAPSHOT`, `GAMIFICATION_PROFILE`, `USER_BADGE_AND_CHALLENGE`, `XP_LEDGER_EVENT`, `BACKGROUND_JOB`, all **Individual** `AI_CONVERSATION`/`AI_MESSAGE`/`DOUBT_INTERACTION`, all **Personal Workspaces** (+ Row 5 cleanup), and `WORKSPACE_MEMBER`/`WORKSPACE_INVITATION`. *(Pre-gate: sole-owner shared workspaces with other active members must transfer ownership or be deleted first.)* | Shared workspaces owned by *other* users (`workspace_type = 'shared'`): shared `SOURCE_ASSET`, `STUDY_KIT`, `GENERATED_MATERIAL`, `MATERIAL_VERSION`, `QUIZ`, `FLASHCARD_DECK`, `CHAT_MESSAGE`, `COMMENT_*`, and `group` `AI_CONVERSATION`/`AI_MESSAGE`. *(Delayed expiration only in encrypted infrastructure backups & sanitized operational logs per `PDR-010`.)* | **Approved Policy (Sec. 8.3):** In other owners' shared workspaces, `created_by_user_id`, `uploaded_by_user_id`, `edited_by_user_id`, `author_user_id`, `owner_user_id` (on Group AI) -> `NULL` (`ON DELETE SET NULL`, rendered as `"Deleted User"`); `mentioned_user_ids` scrubbed of deleted PII. `AI_USAGE_LOG.user_id -> NULL`. Completion is recorded durably in `SECURITY_AUDIT_LOG` (`event_type = 'account.deleted'`, `actor_user_id = NULL`, `created_at` = completion timestamp) until `MVP-UNR-15` TTL. | Async `BACKGROUND_JOB` (`account_deletion`) revokes external Google OAuth/Calendar tokens, purges personal Object Storage files/PDFs, purges personal Vector/FTS indexes, scrubs shared `mentioned_user_ids`, emits `SECURITY_AUDIT_LOG` (`account.deleted`), and executes physical deletion of `USER` (triggering DB cascades/nullifications); encrypted backups & sanitized logs expire per `MVP-UNR-15`. | Shared workspace collaboration continuity (`MATERIAL_VERSION`, `CHAT_MESSAGE`, `COMMENT_MESSAGE`, Group AI threads) and sanitized deletion-completion audit (`SECURITY_AUDIT_LOG`) without retaining deleted user's private data, credentials, or `USER` row. |

### 8.3 Approved Policy: Shared Content Ownership on Member Departure, Removal & Account Deletion

> [!IMPORTANT]
> **Classification: APPROVED TASK 1.6 POLICY — AWAITING GIT COMMIT/PUSH.** `PRD.md` (`PDR-005`) and `MVP_SCOPE.md` (`MVP-013`–`018`, `MVP-041`) establish both full personal data deletion on account closure and collaborative shared workspaces, without explicitly defining the disposition of shared-workspace contributions when a member leaves, is removed, or deletes their account.

1. **Voluntary Departure or Removal by `Owner`:**
   - **Shared Materials, Sources, Kits, Versions, Quizzes, Chat, Comments & Group AI:** Belong to `WORKSPACE`, not the departing contributor; all remain intact inside the workspace with historical attribution preserved as a former member.
   - **Sole-Owner Pre-Gate:** An `Owner` cannot leave a shared workspace that still has other active members without either promoting another member to `Owner` (and transferring `WORKSPACE.owner_user_id`) or explicitly deleting the shared workspace.
   - **Access & Private Data Isolation:** `WORKSPACE_MEMBER` is deleted, WebSocket/PubSub subscriptions terminate immediately, pending `WORKSPACE_INVITATION`s for/by that user are revoked, and any cached offline bundle for that workspace is invalidated on next sync. The departing user's private `EXAM_ATTEMPT`s and `TOPIC_MASTERY` remain strictly private to them; their Individual AI conversations referencing that workspace become read-only/archived (or user-deletable) with no further access to live workspace sources.
2. **Account Deletion (`PDR-005`):**
   - **Sole-Owner Pre-Gate:** Account deletion checks for any `shared` workspace where the user is the sole `Owner` with other active members and requires ownership transfer or explicit workspace deletion before execution (`ON DELETE RESTRICT` safety check).
   - **Personal Data & Personal Workspaces:** 100% purged from active systems (including all Individual AI conversations even inside shared workspaces).
   - **Shared Workspace Contributions:** Shared `SOURCE_ASSET`, `STUDY_KIT`, `GENERATED_MATERIAL`, `MATERIAL_VERSION`, `QUIZ`, `FLASHCARD_DECK`, `CHAT_MESSAGE`, `COMMENT_MESSAGE`, and `group` `AI_CONVERSATION`/`AI_MESSAGE` remain intact for active workspace members, with user FKs transitioning via **`ON DELETE SET NULL`** and displayed neutrally as `"Deleted User"`.

### 8.4 Immediate Active Deletion vs. Delayed Backup/Log Expiration (`PDR-010`)

- **Immediate Active Deletion:** Database records, active Object Storage files, active Vector/FTS search indexes, active caches, and `USER_MEMORY_ENTRY` records are hidden immediately (`deletion_state = 'pending_purge'` for content/workspaces; `USER.account_status = 'deleting'` with `deletion_initiated_at` for accounts) and physically purged from active systems by the immediate/async deletion workflow (with `USER` row removal recorded in `SECURITY_AUDIT_LOG` `account.deleted`).
- **Delayed Expiration:** Encrypted disaster-recovery backups and sanitized operational/security logs (`SECURITY_AUDIT_LOG`, `AI_USAGE_LOG`, infrastructure logs) never store raw document text or student answers and expire on scheduled rotation windows (`MVP-UNR-15` / `OQ-12`).

---

## 9. Security and Data Integrity

Gyaani enforces defense-in-depth by separating **database-enforceable structural guarantees** from **application-level authorization and orchestration checks**:

### 9.1 Database-Enforceable Constraints

| Constraint Category | Logical Schema Enforcement |
| :--- | :--- |
| **Referential Integrity & Cross-Workspace Validation** | Propagate `workspace_id` into composite unique keys on workspace-owned parents (`FOLDER(workspace_id, folder_id)`, `SOURCE_ASSET(workspace_id, source_asset_id)`, `EXTRACTED_CHUNK(workspace_id, source_asset_id, chunk_id)`, `SYLLABUS(workspace_id, syllabus_id)`, `SUBJECT(workspace_id, subject_id)`, `TOPIC(workspace_id, topic_id)`, `STUDY_KIT(workspace_id, study_kit_id)`, `GENERATED_MATERIAL(workspace_id, material_id)`, `AI_CONVERSATION(workspace_id, conversation_id)`, `FLASHCARD_DECK(workspace_id, deck_id)`, `COMMENT_THREAD(workspace_id, thread_id)`, `COMMENT_MESSAGE(workspace_id, thread_id, comment_id)`). Child and junction entities (`EXTRACTED_CHUNK`, `STUDY_KIT_SOURCE`, `MATERIAL_SOURCE_ASSET`, `AI_CONVERSATION_SOURCE`, `SOURCE_CITATION`, `COMMENT_MESSAGE` replies, `LEARNING_GOAL` syllabus link, `STUDY_TIMER_SESSION` subject/topic links) reference those composite `(workspace_id, ...)` keys, making cross-workspace relationship tampering structurally impossible. |
| **Tenant / Workspace Isolation** | `workspace_id` is `NOT NULL` on every workspace-owned entity. Global reference catalogs (`EXAM_CURRICULUM_TEMPLATE`, `CANONICAL_TOPIC`, curated `EXAM_PATTERN`, curated `verified_pyq`) are separated or explicitly `workspace_id IS NULL`. |
| **Foreign-Key Ownership Consistency** | Strictly user-private parent-child hierarchies propagate `user_id` into composite FKs: `EXAM_ATTEMPT(user_id, attempt_id)` -> `ATTEMPT_RESPONSE(user_id, attempt_id)`; `LEARNING_GOAL(user_id, goal_id)` -> `GOAL_MILESTONE(user_id, goal_id)`, `PLAN_ADJUSTMENT_PROPOSAL(user_id, goal_id)`, `STUDY_PLAN_TASK(user_id, goal_id)`, `REMINDER_RULE(user_id, goal_id)`; `CALENDAR_CONNECTION(owner_user_id, calendar_connection_id)` -> `CALENDAR_SYNC_MAPPING(owner_user_id, calendar_connection_id)`; `STUDY_TIMER_SESSION(user_id, timer_session_id)` -> `TIMER_CORRECTION_AUDIT(user_id, timer_session_id)`; `OFFLINE_SYNC_EVENT(user_id, sync_event_id)` -> `SYNC_CONFLICT_RECORD(user_id, sync_event_id)`; `REVISION_SCHEDULE(user_id, revision_schedule_id)` -> `FLASHCARD_REVIEW_LOG(user_id, revision_schedule_id)`. |
| **Unique Active Workspace Ownership** | Unique `(workspace_id, user_id)` on `WORKSPACE_MEMBER`; `role IN ('owner', 'editor', 'viewer')`; `personal` workspaces restricted to a single `owner` matching `WORKSPACE.owner_user_id`; active `shared` workspaces require at least one active `owner`. |
| **Safe Account Deletion** | `USER.account_status IN ('active', 'deleting')` with `(account_status = 'active' AND deletion_initiated_at IS NULL) OR (account_status = 'deleting' AND deletion_initiated_at IS NOT NULL)`; upon async purge completion, the `USER` row is physically deleted (no tombstone retained in `USER`) and completion is logged in `SECURITY_AUDIT_LOG` (`account.deleted`); `ON DELETE CASCADE` applies strictly to user-private tables and `personal` workspaces; `ON DELETE SET NULL` applies to shared-workspace attribution columns (`created_by_user_id`, `edited_by_user_id`, `author_user_id`, `uploaded_by_user_id`, `owner_user_id` on Group AI) and `AI_USAGE_LOG.user_id`; `ON DELETE RESTRICT` prevents deleting a `USER` who is still sole `Owner` of a multi-member `shared` workspace. |
| **Group AI Private-Data Exclusion (`MEM-004`)** | Zero FK paths exist between `AI_CONVERSATION`/`DOUBT_INTERACTION` and private user tables (`USER_PREFERENCE`, `USER_MEMORY_ENTRY`, `TOPIC_MASTERY`, `CANONICAL_TOPIC_MASTERY`, `PREPARATION_SNAPSHOT`, `EXAM_ATTEMPT`). Check constraint enforces `(ai_context = 'individual' AND visibility_scope = 'private_to_user') OR (ai_context = 'group' AND visibility_scope = 'shared_workspace')`, and `private_memory_applied = false` on all `group` messages/doubts. |
| **Idempotency-Key Isolation** | Unique `(user_id, route_scope, idempotency_key)` on `IDEMPOTENCY_RECORD` (never global uniqueness on `idempotency_key`); unique `(user_id, client_event_id)` on `OFFLINE_SYNC_EVENT`; unique `(calendar_connection_id, idempotency_key)` on `CALENDAR_SYNC_MAPPING`. |
| **Referential Integrity During Async Deletion** | `USER.account_status IN ('active', 'deleting')` (with `deletion_initiated_at` stamped while `deleting` until physical `USER` deletion) governs account lifecycle; `deletion_state IN ('active', 'pending_purge', 'purged')` (paired with `deleted_at`, stamping when purge began) governs `WORKSPACE`, `SOURCE_ASSET`, `STUDY_KIT`, `GENERATED_MATERIAL`, and `FLASHCARD`; `ON DELETE RESTRICT` on `SOURCE_ASSET`/`EXTRACTED_CHUNK` while active `MATERIAL_SOURCE_ASSET` links exist (outside workspace/account cascade). |
| **Uniqueness, Nullability & Valid State Invariants** | Unique case-normalized `USER.email`; unique `(provider, provider_subject)` on `AUTH_IDENTITY`; unique `(workspace_id, sequence)` on `WORKSPACE_EVENT`; unique `(material_id, version_number)` on `MATERIAL_VERSION`; `PREPARATION_SNAPSHOT` invariant (`insufficient_data` requires `score_value IS NULL`); `QUESTION_BANK_ITEM` invariant (`ai_generated` cannot set `is_official_pyq_verified = true`); max 1 YouTube `SOURCE_ASSET` per `AI_CONVERSATION`. |

### 9.2 Application-Level Authorization & Validation

| Control Area | Application-Layer Responsibility (FastAPI / Domain Services / Workers) |
| :--- | :--- |
| **Workspace Access Checks** | `WorkspaceAuthzGuard` verifies `current_user.account_status = 'active'`, `WORKSPACE.deletion_state = 'active'`, active `WORKSPACE_MEMBER` row for `{workspace_id}`, role (`Owner`/`Editor`/`Viewer`), and `can_comment` on every REST request and WebSocket `workspace.subscribe` frame (`COMM` Sec. 5.3, 9.1). Global search pushes `workspace_id IN (authorized_workspaces)` directly into DB and Vector/FTS queries (`SYS-ARCH` J.2). |
| **User Ownership Checks** | Single-resource endpoints (`/users/me/*`, `/exam-attempts/*`, `/learning-goals/*`, `/study-timer/*`, `/flashcards/due`, `/integrations/google-calendar/*`, `/jobs/{job_id}`) verify `resource.user_id == current_user.user_id`, returning `403` or `404` (to avoid resource existence leakage per `COMM` Sec. 12.1). |
| **Group AI Restrictions** | AI Orchestration enforces `Owner`/`Editor` role to initiate/prompt `ai_context = 'group'` (`Viewer` blocked with `403` on prompt, allowed read-only on history), physically omits `USER_MEMORY_ENTRY` and personal analytics loaders when `ai_context = 'group'`, wraps chunks in untrusted-data delimiters, and validates every returned `chunk_id` against the retrieved set (`COMM` Sec. 6.2–6.3, 7.1). |
| **Account Deletion Authorization** | `DELETE /api/v1/users/me` re-authenticates/verifies session, checks for sole-owner multi-member shared workspaces (prompting transfer or deletion first), sets `USER.account_status = 'deleting'` and `deletion_initiated_at`, immediately revokes all `AUTH_TOKEN_FAMILY` rows and WebSockets, and dispatches the async `account_deletion` `BACKGROUND_JOB` (which revokes external OAuth tokens, purges external stores, records `SECURITY_AUDIT_LOG` `account.deleted`, and physically deletes the `USER` row). |
| **Background Job & Async Deletion Validation** | Workers verify target `deletion_state = 'active'` and `USER.account_status = 'active'` **both** before starting heavy AI/OCR work and inside the final persistence transaction—aborting cleanly without writing orphan `GENERATED_MATERIAL`s or `INDEX_SYNC_RECORD`s if a user deleted the workspace or material mid-job. |
| **Idempotency & Signed URLs** | Idempotency middleware scopes `IDEMPOTENCY_RECORD` lookups to `current_user.user_id`, rejects conflicting `request_hash` reuse (`409`/`422`), and issues short-lived (`60–300s`) signed Object Storage URLs only after authorization passes (`COMM` Sec. 3.3). |

### 9.3 Polymorphic Reference Governance Matrix

Standard single-table foreign keys **do not enforce** polymorphic `*_id` columns. Every polymorphic reference in the logical model separates database-enforceable invariants from mandatory application-level validation and deletion cleanup:

| Entity & Polymorphic Columns | Permitted Target Entities | Database-Enforceable Constraints | Application-Level Validation | Behavior When Target Is Deleted |
| :--- | :--- | :--- | :--- | :--- |
| `SOURCE_CITATION` (`target_type`, `target_id`) | `material` (`GENERATED_MATERIAL`), `ai_message` (`AI_MESSAGE`), `doubt_query` (`DOUBT_INTERACTION`), `quiz_question` (`QUESTION_BANK_ITEM`), `flashcard` (`FLASHCARD`) | `target_type` enum check; `workspace_id NOT NULL`; composite FK `(workspace_id, source_asset_id, chunk_id)` -> `EXTRACTED_CHUNK`. *(Does NOT FK-enforce `target_id`.)* | Service verifies target record exists, belongs to `workspace_id`, and matches `individual`/`group` visibility before persisting citations. | Service immediately deletes matching `SOURCE_CITATION` rows (including `excerpt_snapshot`) whenever the parent target artifact is deleted. |
| `XP_LEDGER_EVENT` (`source_entity_type`, `source_entity_id`) | `exam_attempt` (`EXAM_ATTEMPT`), `flashcard_review` (`FLASHCARD_REVIEW_LOG`), `timer_session` (`STUDY_TIMER_SESSION`), `challenge` (`USER_BADGE_AND_CHALLENGE`), `milestone` (`GOAL_MILESTONE`) | `source_entity_type` enum check; `user_id NOT NULL`; unique `(user_id, source_entity_type, source_entity_id)`. *(Does NOT FK-enforce `source_entity_id`.)* | Gamification engine verifies source record exists, belongs to `user_id`, and passes anti-guessing checks (`MVP-046`) prior to insert. | Historical verified XP remains unless account deletion runs (`ON DELETE CASCADE` on `USER`); duplicate replay blocked by unique key. |
| `CALENDAR_SYNC_MAPPING` (`local_entity_type`, `local_entity_id`) | `study_plan_task` (`STUDY_PLAN_TASK`), `revision_schedule` (`REVISION_SCHEDULE`), `exam_date` (`STUDY_PLAN_TASK`), `goal_deadline` (`LEARNING_GOAL` or `STUDY_PLAN_TASK`) | `local_entity_type` enum check; composite FK `(owner_user_id, calendar_connection_id)`; unique `(calendar_connection_id, idempotency_key)` & `(calendar_connection_id, local_entity_type, local_entity_id)`. *(Does NOT FK-enforce `local_entity_id`.)* | Calendar sync service verifies target entity exists and belongs to `owner_user_id` before creating/updating outbound events. | Deleting the local task/goal sets `sync_state = 'deleted'` and dispatches outbound remote calendar deletion (`SYS-ARCH` I.1). |
| `INDEX_SYNC_RECORD` (`target_type`, `target_id`) | `chunk` (`EXTRACTED_CHUNK`), `material` (`GENERATED_MATERIAL`), `question` (`QUESTION_BANK_ITEM`), `conversation` (`AI_CONVERSATION`) | `target_type` enum check; unique `(target_type, target_id)`. *(Does NOT FK-enforce `target_id`.)* | Ingestion/deletion worker verifies target existence & `workspace_id` match before indexing or purging Vector/FTS stores. | Deletion flow sets `delete_pending`, purges Vector/FTS entries, and stamps `deleted_from_index_at` / removes record. |
| `PDF_EXPORT` (`target_type`, `target_id`) | `study_kit` (`STUDY_KIT`), `material` (`GENERATED_MATERIAL`) | `target_type` enum check; `workspace_id NOT NULL`. *(Does NOT FK-enforce `target_id`.)* | Export controller/worker verifies target exists inside `workspace_id` and user is an authorized member. | Deleting target `STUDY_KIT` or `GENERATED_MATERIAL` deletes matching `PDF_EXPORT` rows and purges rendered PDFs from Object Storage. |
| `OFFLINE_SYNC_EVENT` / `SYNC_CONFLICT_RECORD` (`event_type` / `entity_type`, `entity_id`) | `FLASHCARD`, `STUDY_TIMER_SESSION`, `QUESTION_BANK_ITEM`, `GENERATED_MATERIAL` | `event_type` enum check; unique `(user_id, client_event_id)`. *(Does NOT FK-enforce `entity_id`.)* | Sync batch handler verifies `entity_id` exists, `user_id` is authorized (active member if workspace-scoped), and checks `expected_version`. | If target was deleted on server before reconnect sync, handler rejects mutation cleanly or records conflict without resurrecting deleted rows. |
| `PREPARATION_SNAPSHOT` (`scope_type`, `scope_id`) | `overall` (`NULL`), `workspace` (`WORKSPACE`), `syllabus` (`SYLLABUS`) | `scope_type` enum check; `(scope_type = 'overall' AND scope_id IS NULL) OR (scope_type != 'overall' AND scope_id IS NOT NULL)`; unique `(user_id, scope_type, scope_id)`. | Analytics engine verifies `user_id` is authorized for the scoped `workspace` or `syllabus` before computing snapshot. | Workspace/syllabus deletion triggers cleanup or re-scoping of workspace-specific snapshots while retaining `overall` readiness. |
| `SECURITY_AUDIT_LOG` (`target_type`, `target_id`) | Any audited domain entity (`USER`, `WORKSPACE`, `SOURCE_ASSET`, `GENERATED_MATERIAL`, `CALENDAR_CONNECTION`, etc.) | Append-only sanitized log; intentionally **unconstrained** by hard FKs. | Audit emitter populates sanitized entity labels and `request_id` without raw content or secrets. | Intentionally survives target deletion as an immutable tombstone until `MVP-UNR-15` log TTL expires. |

### 9.4 Dual-Key (`user_id` + `workspace_id`) Ownership Consistency Audit

Entities carrying both user and workspace identifiers fall into two distinct integrity patterns so that leaving a workspace never destroys private history, while unauthorized cross-workspace association is blocked:

1. **Workspace-Owned Entities with Attribution (`WORKSPACE`, `FOLDER`, `TOPIC`, `SOURCE_ASSET`, `STUDY_KIT`, `GENERATED_MATERIAL`, `MATERIAL_VERSION`, `QUESTION_BANK_ITEM`, `QUIZ`, `FLASHCARD_DECK`, `FLASHCARD`, `WORKSPACE_EVENT`, `CHAT_MESSAGE`, `COMMENT_THREAD`, `COMMENT_MESSAGE`, `PDF_EXPORT`):**
   - `workspace_id` is the legal owner; user columns (`created_by_user_id`, `edited_by_user_id`, `author_user_id`, `uploaded_by_user_id`) record attribution.
   - Application layer enforces active `WORKSPACE_MEMBER` role at write time; user FKs use `ON DELETE SET NULL` in shared workspaces (Approved Policy Sec. 8.3).
2. **User-Owned Private Records Referencing Workspace Context (`AI_CONVERSATION` [individual], `DOUBT_INTERACTION` [individual], `QUESTION_BOOKMARK`, `EXAM_ATTEMPT`, `TOPIC_MASTERY`, `LEARNING_GOAL`, `STUDY_TIMER_SESSION`, `NOTIFICATION`, `BACKGROUND_JOB`):**
   - **Why no cascading FK to `WORKSPACE_MEMBER`:** If `EXAM_ATTEMPT` or `TOPIC_MASTERY` referenced `WORKSPACE_MEMBER(workspace_id, user_id)` with `ON DELETE CASCADE`, removing a student from a shared workspace would wipe their private historical scores.
   - **Write-Time Enforcement:** Application middleware (`WorkspaceAuthzGuard`) strictly verifies active `WORKSPACE_MEMBER` membership for `(workspace_id, user_id)` at creation/update time—preventing any user from attaching a `workspace_id` they do not belong to.
   - **Same-Workspace Child Consistency:** Where a private record also references a child object (`LEARNING_GOAL(workspace_id, syllabus_id)`, `STUDY_TIMER_SESSION(workspace_id, subject_id/topic_id)`, `TOPIC_MASTERY(workspace_id, topic_id)`), composite `(workspace_id, ...)` FKs enforce that the workspace and child belong together, and `QUIZ_QUESTION` / `QUESTION_BOOKMARK` application checks verify referenced items are either global (`workspace_id IS NULL`) or match `workspace_id`.

---

## 10. Indexing and Query Requirements

To support predictable latency and pagination across high-volume entities (`EXTRACTED_CHUNK`, `INDEX_SYNC_RECORD`, `AI_MESSAGE`, `ATTEMPT_RESPONSE`, `FLASHCARD_REVIEW_LOG`, `REVISION_SCHEDULE`, `STUDY_TIMER_SESSION`, `QUESTION_BANK_ITEM`, `WORKSPACE_EVENT`, `CHAT_MESSAGE`, `NOTIFICATION`, `AI_USAGE_LOG`, `SECURITY_AUDIT_LOG`) without locking engine-specific syntax:

| Query Domain | Logical Composite Lookup / Sort Keys | Primary Access Pattern & Rationale |
| :--- | :--- | :--- |
| **1. Workspace-Scoped Queries** | `(workspace_id, deletion_state, folder_id, updated_at)` on `SOURCE_ASSET`, `STUDY_KIT`, `GENERATED_MATERIAL`; `(user_id, workspace_id, role)` on `WORKSPACE_MEMBER`; `(workspace_id, sequence)` on `WORKSPACE_EVENT`; `(workspace_id, created_at)` on `CHAT_MESSAGE`; `(thread_id, created_at)` on `COMMENT_MESSAGE`. | Powers workspace file/folder trees, permission-filtered global search pre-filtering (`SYS-ARCH` J.2), monotonic WS gap-fill (`after_sequence`), and cursor-paginated chat/comments (`COMM` Sec. 3.2). |
| **2. User-Specific Dashboards** | `(user_id, scope_type, scope_id)` on `PREPARATION_SNAPSHOT`; `(user_id, is_weak_topic, last_assessed_at)` on `TOPIC_MASTERY` & `CANONICAL_TOPIC_MASTERY`; `(user_id, status, target_date)` on `LEARNING_GOAL`; `(user_id, scheduled_start_at, status)` on `STUDY_PLAN_TASK`; `(user_id, started_at, status)` on `STUDY_TIMER_SESSION`. | Drives instant rendering of School/College/Competitive Exam dashboards (`NFR-001`), weak-topic lists, daily/weekly timer reports (`MVP-044`), and conflict detection (`MVP-043`). |
| **3. Quiz Attempts & Question Bank** | `(user_id, submitted_at)` and `(user_id, quiz_id, started_at)` on `EXAM_ATTEMPT`; `(attempt_id, quiz_section_id)` on `ATTEMPT_RESPONSE`; `(provenance, exam_pattern_id, difficulty, question_format, pyq_year)` and `(workspace_id, provenance, subject_name, topic_name, difficulty)` on `QUESTION_BANK_ITEM`. | Supports fast Question Bank browsing across all 8 filters (`MVP-034`), test history comparisons (`MVP-048`), and wrong-question retry extraction. |
| **4. Flashcard Revision Schedules** | `(user_id, next_review_at, target_type)` on `REVISION_SCHEDULE`; `(user_id, reviewed_at)` on `FLASHCARD_REVIEW_LOG`; `(deck_id, deletion_state)` on `FLASHCARD`. | Powers `GET /api/v1/flashcards/due` review queue retrieval (`SYS-ARCH` Sec. M) and offline review reconciliation. |
| **5. Source Retrieval & Citations** | `(workspace_id, source_asset_id, chunk_index)` and `(workspace_id, topic_id)` on `EXTRACTED_CHUNK`; `(target_type, target_id)` and `(workspace_id, chunk_id)` on `SOURCE_CITATION`; `(material_id, version_number)` on `MATERIAL_VERSION`. | Enables fast ordered chunk assembly, server-side citation verification (`AIR-002`), deletion impact checks (`MATERIAL_SOURCE_ASSET`), and version diff/restore lookups. |
| **6. Notifications & Reminders** | `(user_id, is_read, created_at)` on `NOTIFICATION`; `(status, next_fire_at)` on `REMINDER_RULE`; `(reminder_rule_id, attempted_at)` on `REMINDER_DELIVERY_LOG`. | Drives unread badge counts, cursor-paginated inbox feeds, and scheduled reminder worker polling. |
| **7. Background Jobs** | `(user_id, status, created_at)` and `(workspace_id, status, created_at)` on `BACKGROUND_JOB`; `(target_type, vector_index_status)` / `(target_type, fts_index_status)` on `INDEX_SYNC_RECORD`. | Powers `GET /api/v1/jobs/{job_id}` polling, active-job cancellation checks, and worker index-cleanup sweeps. |
| **8. Calendar Synchronization** | `(owner_user_id, connection_status)` on `CALENDAR_CONNECTION`; `(calendar_connection_id, sync_state, last_synced_at)` and `(calendar_connection_id, external_event_id)` on `CALENDAR_SYNC_MAPPING`. | Enables fast outbound pending-push batching, inbound `syncToken` delta matching, and conflict UI queries (`SYS-ARCH` I.1). |
| **9. Audit Records & Idempotency** | `(user_id, route_scope, idempotency_key)` and `(expires_at)` on `IDEMPOTENCY_RECORD`; `(user_id, client_event_id)` on `OFFLINE_SYNC_EVENT`; `(actor_user_id, created_at)` and `(workspace_id, created_at)` on `SECURITY_AUDIT_LOG`; `(user_id, feature, created_at)` on `AI_USAGE_LOG`. | Supports sub-millisecond idempotency/offline deduplication, TTL purge sweeps, per-user fair-use quota checks, and cursor-paginated security audits. |

---

## 11. Unresolved Decisions and Risks

Genuinely unresolved upstream decisions remain explicitly unresolved below; approved Task 1.6 decisions are labeled as approved without silently resolving unrelated open questions:

| Decision ID | Description | Potential Schema Impact | Responsible Future Task / Review | Current Status |
| :--- | :--- | :--- | :--- | :--- |
| **`PRD.md` `OQ-14` / `MVP-UNR-09`** | Material deletion vs. historical analytics: whether deleting a `GENERATED_MATERIAL` or `QUIZ` retains (`SET NULL`), recalculates, or purges historical `EXAM_ATTEMPT` / `TOPIC_MASTERY` contributions. | Determines whether deleting a material triggers analytics recalculation or leaves historical private attempts de-linked (`SET NULL`). | Analytics Design Task (before Build Stage D) | **Unresolved** |
| **`PRD.md` `PDR-004` vs. `MVP-041`** | Cross-document contradiction: `PRD.md` `PDR-004` stated material deletion deletes extracted text & linked original file, whereas `MVP_SCOPE.md` `MVP-041` & `SYSTEM_ARCHITECTURE.md` J.5 forbid cascading to retained originals or shared chunks. | Schema follows `MVP-041` (`MATERIAL_SOURCE_ASSET` with zero cascade back to `SOURCE_ASSET` / shared chunks). `PRD.md` requires a future doc-sync pass. | Follow-up Documentation Sync | **Contradiction Flagged (Follows `MVP-041`)** |
| **Task 1.6 Approved Policy (Sec. 8.3)** | Shared-workspace attribution on member departure, removal, or account deletion (`ON DELETE SET NULL` -> `"Deleted User"` + sole-owner transfer/delete pre-gate). | Governs FK deletion rules on `SOURCE_ASSET`, `GENERATED_MATERIAL`, `MATERIAL_VERSION`, `CHAT_MESSAGE`, `COMMENT_*`, `AI_CONVERSATION` (`group`). | Stakeholder / Architecture Review of Task 1.6 | **Approved Policy** |
| **Task 1.6 Approved Architectural Decision (Sec. 6 & 7)** | Addition of `CANONICAL_TOPIC`, `CANONICAL_TOPIC_MASTERY`, and lightweight `FLASHCARD_REVISION`. | Adds 3 entities to support cross-workspace private mastery rollup and card-level typo edit audit without breaking `REVISION_SCHEDULE`. | Stakeholder / Architecture Review of Task 1.6 | **Approved Architectural Decision** |
| **`MVP-UNR-09` / `OQ-07` / `OQ-08`** | Exact Preparation Score weighting formula, minimum assessment threshold, active-timer idle rules, SM-2 vs. FSRS selection, and anti-guessing XP rules. | Determines exact columns inside `REVISION_SCHEDULE.ease_or_stability_state`, `PREPARATION_SNAPSHOT`, and `XP_LEDGER_EVENT`. | Analytics & Spaced-Repetition Design Task | **Unresolved (Neutral containers modeled)** |
| **`MVP-UNR-06`** | Choice of real-time CRDT/OT sync library and snapshot checkpoint frequency. | Defines format of `GENERATED_MATERIAL.crdt_state_snapshot` and checkpoint retention. | Task 1.8 / Engineering Design | **Deferred to Task 1.8** |
| **`MVP-UNR-05`** | Shared workspace invite token mechanics, maximum member caps, and chat/comment moderation/reporting tooling. | May introduce `CONTENT_REPORT` / `MODERATION_ACTION` entities and member-count limits on `WORKSPACE`. | Collaboration / Security Design | **Unresolved** |
| **`MVP-UNR-07` / `TU-OQ-01` / `TU-OQ-05`** | Curated school board, university, and competitive exam syllabus/PYQ ingestion & pattern verification pipeline. | May normalize specialized exam sub-question schemas (e.g., caselets, MSQ, NAT tolerance) inside `EXAM_PATTERN` and `QUESTION_BANK_ITEM`. | Content / Data Operations Design | **Unresolved (Flexible spec fields modeled)** |
| **`TU-OQ-06`** | Age-gating and guardian/parental consent requirements for younger school students (Classes 6–8). | May require a dedicated `GUARDIAN_CONSENT_RECORD` entity beyond `USER.age_band` and `USER.guardian_consent_status` hooks. | Legal / Privacy Review | **Unresolved (Metadata hooks reserved)** |
| **`TU-OQ-08`** | Goal-based personalization granularity and burnout-safe adjustment rules for missed daily goals. | Refines `LEARNING_GOAL.goal_type` enum and `PLAN_ADJUSTMENT_PROPOSAL` payload schema. | Product / Pedagogy Design | **Unresolved** |
| **`MVP-UNR-15` / `OQ-09` / `OQ-12`** | Exact numerical fair-use quotas and exact retention/expiration TTLs for `BACKGROUND_JOB`, `AI_USAGE_LOG`, `SECURITY_AUDIT_LOG`, operational logs, and backups. | May add a `FAIR_USE_QUOTA_OVERRIDE` or quota-bucket entity and defines scheduled purge windows. | Infrastructure, Ops & Privacy Design (Task 1.8+) | **Unresolved** |
| **Task 1.8 Technology Decisions** | Physical selection of PostgreSQL (preferred primary DB direction), local 8 GB RAM Windows 11 DB setup, vector/FTS engine, job queue/Pub/Sub broker, auth provider, and ORM. | Determines physical column types, vector indexing mechanism, partitioning, and migration strategy. | Task 1.8 | **Deferred to Task 1.8** |

---

## 12. Final Design Summary

1. **Logical Domain Architecture:** Gyaani's Day-One data requirements are modeled across **13 cohesive domains** and **70 technology-neutral logical entities** covering identity/auth, private memory, multi-workspace RBAC, two-tier syllabi, multi-format ingestion/OCR/YouTube chunking, study kits vs. editable materials, Individual vs. Group AI + Doubt Solver, provenance-separated Question Banks and sectioned exam simulations, spaced-repetition flashcards, deterministic analytics/goals/timers/gamification, real-time collaboration/notifications, two-way Google Calendar sync, and async jobs/PDF exports/offline sync/security audit.
2. **Ownership Model:** Strictly distinguishes **Workspace-owned content** (`workspace_id`, governed by `Owner`/`Editor`/`Viewer` + independent `can_comment`) from **User-owned private data** (`user_id` only—Individual AI, preference memory, quiz attempts, answers, scores, spaced-repetition schedules, study timers, goals, calendars, and personal analytics), plus read-only **Global Reference Catalogs**.
3. **Privacy Boundaries (`MEM-004`):** Zero foreign-key or query paths allow Group AI or shared workspace collaborators to access any member's `USER_MEMORY_ENTRY`, `USER_PREFERENCE`, `EXAM_ATTEMPT`, `TOPIC_MASTERY`, `CANONICAL_TOPIC_MASTERY`, or `PREPARATION_SNAPSHOT`. Cross-workspace mastery aggregation operates privately per `user_id` via `CANONICAL_TOPIC`. Optional leaderboards read only opt-in XP/streak summaries when `leaderboard_opt_in = true`.
4. **Referential Integrity Strategy:** Combines **database-enforceable constraints** (composite `(workspace_id, ...)` FKs preventing cross-workspace references, composite `(user_id, ...)` ownership FKs, `(user_id, route_scope, idempotency_key)` and `(calendar_connection_id, idempotency_key)` uniqueness, `deletion_state` guards, and provenance/readiness invariants) with **application-level authorization** (RBAC guards, query-level search permission predicates, Group AI memory-loader exclusion, and worker `deletion_state` re-verification).
5. **Data Lifecycle Strategy:** Enforces `MVP-041` and `PDR-002`–`005` by decoupling `SOURCE_ASSET` binaries from `EXTRACTED_CHUNK`s and `GENERATED_MATERIAL`s (`MATERIAL_SOURCE_ASSET`), ensuring deleting one generated material **never** deletes retained original files or shared source chunks, while separating immediate active deletion (`deletion_state = 'pending_purge'` for content/workspaces and `USER.account_status = 'deleting'` followed by physical `USER` deletion + `SECURITY_AUDIT_LOG` `account.deleted` completion record) from delayed backup/log expiration (`PDR-010`).
6. **Deferred Technology Decisions:** All engine-specific types, DDL, ORM/migration tooling, local dev DB setup, vector/FTS engine, queue/Pub/Sub broker, and CRDT/OT libraries remain cleanly deferred to **Task 1.8**, preserving the preferred PostgreSQL direction without prematurely locking implementation choices.
