# Project Roadmap: Gyaani (ज्ञानी)

**Tagline:** *Learn Smarter. Remember Better.*
**Last Updated:** 2027-01-02
**Current Phase:** Phase 5 — Authentication & User Management (Tasks 5.1–5.2 Completed; Task 5.3 TBD Not Started)
**Overall Phase 1 Progress:** 10/10 tasks Completed

---

## Status Legend

- **Completed:** Deliverable finalized, reviewed, approved, and committed/pushed (where applicable).
- **Review Required:** Draft deliverable complete and awaiting independent review/approval.
- **In Progress:** Active work underway or awaiting final closure steps.
- **Approved — Awaiting Commit/Push:** Deliverable reviewed and approved; final Git closure is pending.
- **Not Started:** Planned or pending definition; work has not begun.
- **Blocked:** Cannot proceed until an upstream dependency or decision is resolved.

---

## 14-Phase Project Roadmap Overview

| Phase | Phase Name | Status | Progress |
| :--- | :--- | :--- | :--- |
| **Phase 1** | Product Planning & Architecture | **Completed** | 10/10 Completed |
| **Phase 2** | UI/UX & Design System | **Completed** | 11/11 Completed |
| **Phase 3** | Project Foundation & Frontend | **Completed** | 8/8 Completed *(live browser QA deferred)* |
| **Phase 4** | Backend & Database | **In Progress** | Tasks 4.1–4.9 Completed (`9a0642b`, `b7608de`, `d0f7f1c`, `e1ed080`, `d43f130`, `2a6d53a`, `45c73c1`, `af0593c`, `1be92f1`); formal closure pending |
| **Phase 5** | Authentication & User Management | **In Progress** | Tasks 5.1–5.2 Completed (`b870c58`, `adb43ba`); Task 5.3 TBD *(Not Started)* |
| **Phase 6** | Document & YouTube Processing | **Not Started** | Pending planning & foundation |
| **Phase 7** | Core AI Learning Engine | **Not Started** | Pending planning & foundation |
| **Phase 8** | Interactive Learning Features | **Not Started** | Pending planning & foundation |
| **Phase 9** | Personalized Revision Engine | **Not Started** | Pending planning & foundation |
| **Phase 10** | Dashboard & Learning Analytics | **Not Started** | Pending planning & foundation |
| **Phase 11** | Goals, Reminders & PDF Exports | **Not Started** | Pending planning & foundation |
| **Phase 12** | Security, QA & Optimization | **Not Started** | Pending implementation phases |
| **Phase 13** | Deployment & Beta Launch | **Not Started** | Pending Day-One readiness gate |
| **Phase 14** | Post-launch Improvements | **Not Started** | Post-launch scope |

---

## Phase 1: Product Planning & Architecture (Detailed Status)

| Task | Description | Deliverable & Version | Commit | Status |
| :--- | :--- | :--- | :--- | :--- |
| **Task 1.1** | Finalize Product Requirements Document | [PRD.md](file:///d:/Project/gyaani/PRD.md) (`v0.2.0`) | `d3fa05d` | **Completed** |
| **Task 1.2** | Target Users and Core Learning Problems | [TARGET_USERS_AND_PROBLEMS.md](file:///d:/Project/gyaani/TARGET_USERS_AND_PROBLEMS.md) (Initial approved version) | `f04407b` | **Completed** |
| **Task 1.3** | Finalize Gyaani MVP Scope | [MVP_SCOPE.md](file:///d:/Project/gyaani/MVP_SCOPE.md) (`v0.1.4`) | `03a3857` | **Completed** |
| **Task 1.4** | Design Gyaani System Architecture | [SYSTEM_ARCHITECTURE.md](file:///d:/Project/gyaani/SYSTEM_ARCHITECTURE.md) (`v0.1.2`) | `75be863` | **Completed** |
| **Task 1.5** | Frontend, Backend & AI Communication Documentation | [FRONTEND_BACKEND_AI_COMMUNICATION.md](file:///d:/Project/gyaani/FRONTEND_BACKEND_AI_COMMUNICATION.md) (`v0.1.1`) + core project tracking documents | `a7dbeff` | **Completed** |
| **Task 1.6** | Database Schema and Relationships | [DATABASE_SCHEMA_AND_RELATIONSHIPS.md](file:///d:/Project/gyaani/DATABASE_SCHEMA_AND_RELATIONSHIPS.md) (`v0.1.2`) | `b6d715a` | **Completed** |
| **Task 1.7** | Security, Privacy & Threat Model Design | [SECURITY_PRIVACY_AND_THREAT_MODEL.md](file:///d:/Project/gyaani/SECURITY_PRIVACY_AND_THREAT_MODEL.md) (`v0.1.0`) | `b83939f` | **Completed** |
| **Task 1.8** | Technology Stack & Package Strategy | [TECH_STACK_AND_PACKAGES.md](file:///d:/Project/gyaani/TECH_STACK_AND_PACKAGES.md) (`v0.1.0`) | `f0f1c8f` | **Completed** |
| **Task 1.9** | Define free-first AI model and inference strategy | [AI_MODEL_AND_INFERENCE_STRATEGY.md](file:///d:/Project/gyaani/AI_MODEL_AND_INFERENCE_STRATEGY.md) (`v0.1.0`) | `ffd051a` | **Completed** |
| **Task 1.10** | Document technical decisions and obtain approval | [PHASE_1_TECHNICAL_DECISIONS_AND_APPROVAL.md](file:///d:/Project/gyaani/PHASE_1_TECHNICAL_DECISIONS_AND_APPROVAL.md) (`v0.1.0`) | `daa3ea8` | **Completed** |

### Task 1.10 Approval and Closure Status

The final Phase 1 consolidation and approval-gate package ([PHASE_1_TECHNICAL_DECISIONS_AND_APPROVAL.md](file:///d:/Project/gyaani/PHASE_1_TECHNICAL_DECISIONS_AND_APPROVAL.md), `v0.1.0`) has been reviewed and formally approved by **Aditya Kumar Singh** on **`2026-12-21`**:
- Consolidates **Tasks 1.1–1.9** across all **14 Phase 1 project documents** with verified Git commit history (`d3fa05d` → `ffd051a` / `0d27646`).
- Preserves every **`Proposed`**, **`Open Question`**, **`Deferred`**, and **`Assumption`** item verbatim without silently converting unresolved work into `Approved`.
- Documents the cross-document consistency audit (8 substantive alignment notes plus stale internal header/tracking drift).
- Authorizes entry to **Phase 2: UI/UX & Design System**.

The task and its tracking updates were committed and pushed to `origin/master` (`daa3ea8`, `2026-12-21`). Task 1.10 and **Phase 1 (Tasks 1.1–1.10)** are **Completed**. **Phase 2 — Task 2.1: Finalize Gyaani brand guidelines and visual direction** is now unblocked and ready to begin (currently **Not Started**).

### Task 1.9 Approval and Closure Status

The free-first AI model and inference strategy ([AI_MODEL_AND_INFERENCE_STRATEGY.md](file:///d:/Project/gyaani/AI_MODEL_AND_INFERENCE_STRATEGY.md), `v0.1.0`) has been reviewed and approved as a **planning and evaluation strategy document** (not benchmarked results, live-verified API pricing, or guaranteed free-tier quotas):
- Covers **11 Day-One AI workloads** (`WL-01`–`WL-11`) and all **5 finalized teaching modes**, reconciling `PyTorch`/`Hugging Face` mentions with **Windows 11 / 8 GB RAM / 512 GB SSD** dev constraints (`NFR-008`).
- Defines **4-tier routing** (`Fast/Lightweight`, `Primary/Balanced`, `Strong/Multimodal`, `Fallback/Circuit-Breaker`) with **5 swappable backend adapters** (`LLMAdapter`, `VisionDoubtAdapter`, `EmbeddingAdapter`, `OCREngineAdapter`, `HandwritingAdapter`) plus `MockAIAdapter` (zero direct frontend AI calls).
- Establishes separate **Gate A (no-training)** vs. **Gate B (data-retention)** privacy evaluation criteria (`PDR-009`), **8 Phase 7 benchmark datasets** (`DS-01`–`DS-08`), **8 Phase 7 exit gates** (`GATE-AI-EVAL-01`–`08`), and new open questions (`AI-OQ-01`–`AI-OQ-05`).
- Actual model selection, live pricing/quota verification, and runtime benchmarking remain strictly **Deferred to Phase 7** (`Core AI Learning Engine`).

The task and its tracking updates were committed and pushed to `origin/master` (`ffd051a`, `2026-12-21`). Task 1.9 is **Completed**; **Task 1.10 — Document technical decisions and obtain approval** is now **Completed** (`daa3ea8`).

### Task 1.8 Approval and Closure Status

The technology stack and package strategy ([TECH_STACK_AND_PACKAGES.md](file:///d:/Project/gyaani/TECH_STACK_AND_PACKAGES.md), `v0.1.0`) has been reviewed and approved as a **proposed planning and package-strategy document** (not installed/tested code or live-verified free-tier pricing):
- Covers core engineering stack candidates across areas **`(a)`–`(h)`** (frontend, backend/workers/brokers, DB & hybrid search, auth/security, parsing/PDF/visuals, real-time CRDT/WebSockets, infra/integrations, and QA/CI tooling), aligned with **Windows 11 / 8 GB RAM / 512 GB SSD** dev constraints and free-first cost realism.
- Establishes a reproducible lockfile/pinning policy with exact versions marked **`Pending Installation Verification (Phases 3–4)`** (zero fabricated live versions).
- Defines **5 pre-implementation spikes** (`SPK-01`–`SPK-05`) and **7 Phase 3–4 verification gates** (`GATE-STACK-01`–`07`), flags the **`PyMuPDF` AGPLv3 vs. BSD `pypdf`** license review and **`OQ-02`** auth adapter options (direct FastAPI vs. Supabase Auth), and explicitly defers free-first LLM, embedding, OCR, and HWR model selection and inference routing to **Task 1.9**.

The task and its tracking updates were committed and pushed to `origin/master` (`f0f1c8f`, `2026-12-21`). Task 1.8 is **Completed**; **Task 1.9** is now **Completed** (`ffd051a`), and **Task 1.10** is **Completed** (`daa3ea8`).

### Task 1.7 Approval and Closure Status

The technology-neutral security, privacy, and threat model design ([SECURITY_PRIVACY_AND_THREAT_MODEL.md](file:///d:/Project/gyaani/SECURITY_PRIVACY_AND_THREAT_MODEL.md), `v0.1.0`) has been reviewed and approved as a **design and requirements document** (not proof of implementation or security certification):
- Covers **9 threat areas** (**61 threat IDs**), **21 asset groups** (`AST-01`–`AST-21`), and **9 trust boundaries** (`TB-01`–`TB-09`).
- Captures the approved **8-step account-deletion purge sequence** (physical `USER` row deletion, no terminal tombstone, `"Deleted User"` attribution via `ON DELETE SET NULL`, and sole-owner transfer-or-delete pre-gate).
- Defines **10 downstream verification gates** (`GATE-AUTH-01`–`GATE-LOG-01`) for Phases 4–12 and Build Stage E, and records new open questions (`SEC-OQ-01`–`SEC-OQ-06`) alongside carried-forward upstream open questions.
- Remains strictly technology-neutral, with concrete vendor, engine, and library choices deferred to **Task 1.8**.

The task and its tracking updates were committed and pushed to `origin/master` (`b83939f`, `2026-12-21`). Task 1.7 is **Completed**; **Task 1.8** is now **Completed** (`f0f1c8f`).

### Task 1.6 Approval and Closure Status

The technology-neutral logical schema (`DATABASE_SCHEMA_AND_RELATIONSHIPS.md`, `v0.1.2`) has passed independent technical review and is approved, including the following policies:
- Shared workspace contributions belong to the workspace. On account deletion, shared attribution references use `ON DELETE SET NULL` and display as **“Deleted User”**; a sole owner must transfer ownership or delete the shared workspace before account deletion can proceed.
- Account deletion purges the approved personal data through the deletion workflow and physically deletes the `USER` row after the purge; it does not retain a terminal user tombstone.
- Canonical topic identity and private canonical topic mastery support personal cross-workspace aggregation without revealing another workspace's existence, materials, or scores. Lightweight flashcard revisions preserve stable card identity and revision schedules.

The task and its tracking updates were committed and pushed to `origin/master` (`b6d715a`, `2026-12-20`). Task 1.6 is **Completed**.

### Task 1.7 Definition (Baseline Scope & Acceptance Criteria)

**Task 1.7 — Security, Privacy & Threat Model Design** (`SECURITY_PRIVACY_AND_THREAT_MODEL.md`, `v0.1.0`) is **Completed** (`b83939f`, `2026-12-21`) against the baseline scope below:

- **Deliverable:** [SECURITY_PRIVACY_AND_THREAT_MODEL.md](file:///d:/Project/gyaani/SECURITY_PRIVACY_AND_THREAT_MODEL.md) (`v0.1.0`, committed `b83939f`).
- **Scope:** A design and requirements document covering purpose and boundaries; protected assets; trust boundaries and attack surfaces; threats and scenarios for authentication/session security, authorization/workspace isolation, roles and collaboration, uploaded files and processing, AI/prompt injection/private-data leakage, personal data and memory, deletion/retention, API abuse and denial of service, and external integrations/OAuth; impacts; proposed mitigations and security requirements; privacy/data-handling requirements; logging, monitoring and incident considerations; dependencies on approved architecture, communication contracts and schema; deliverables, measurable acceptance criteria, exclusions, and deferred decisions.
- **Acceptance criteria:** The document covers each listed threat area and required section; connects scenarios to impacts and mitigations; clearly labels approved existing requirements, proposed controls requiring later approval, and open questions; remains consistent with approved source documents and technology-neutral where choices are deferred; defines measurable acceptance criteria; and makes no claim that controls are implemented or that the system is already secure.

### Task 1.5 Closure Checklist
- [x] `FRONTEND_BACKEND_AI_COMMUNICATION.md` (`v0.1.1`) reviewed and approved
- [x] Core project tracking documents (`PROJECT_ROADMAP.md`, `PROJECT_CONTEXT.md`, `CURRENT_TASK.md`, `CHANGELOG.md`, `DECISIONS.md`) consolidated
- [x] Independent verification of project control documents
- [x] Git commit and push to `origin/master` (`a7dbeff`)

---

## Phase 2: UI/UX & Design System (Detailed Status)

| Task | Description | Deliverable & Version | Commit | Status |
| :--- | :--- | :--- | :--- | :--- |
| **Task 2.1** | Finalize Gyaani brand guidelines and visual direction | [BRAND_GUIDELINES_AND_VISUAL_DIRECTION.md](file:///d:/Project/gyaani/BRAND_GUIDELINES_AND_VISUAL_DIRECTION.md) (`v0.1.0`) | `0739a00` | **Completed** |
| **Task 2.2** | Define typography, spacing, color and responsive rules | [DESIGN_SYSTEM_TOKENS_AND_RULES.md](file:///d:/Project/gyaani/DESIGN_SYSTEM_TOKENS_AND_RULES.md) (`v0.1.0`) | `731fc46` | **Completed** |
| **Task 2.3** | Design reusable UI components and interaction patterns | [UI_COMPONENTS_AND_INTERACTION_PATTERNS.md](file:///d:/Project/gyaani/UI_COMPONENTS_AND_INTERACTION_PATTERNS.md) (`v0.1.0`) | `49c31e7` | **Completed** |
| **Task 2.4** | Design landing page | [LANDING_PAGE_DESIGN.md](file:///d:/Project/gyaani/LANDING_PAGE_DESIGN.md) (`v0.1.0`) | `72c17f0` | **Completed** |
| **Task 2.5** | Authentication & Onboarding screens | [AUTH_AND_ONBOARDING_DESIGN.md](file:///d:/Project/gyaani/AUTH_AND_ONBOARDING_DESIGN.md) (`v0.1.0`) | `1f1d580` | **Completed** |
| **Task 2.6** | Dashboard & Navigation Shell | [DASHBOARD_AND_NAVIGATION_DESIGN.md](file:///d:/Project/gyaani/DASHBOARD_AND_NAVIGATION_DESIGN.md) (`v0.1.0`) | `3392a98` | **Completed** |
| **Task 2.7** | Learning workspace and material library | [WORKSPACE_AND_MATERIAL_LIBRARY_DESIGN.md](file:///d:/Project/gyaani/WORKSPACE_AND_MATERIAL_LIBRARY_DESIGN.md) (`v0.1.0`) | `c25d5b0` | **Completed** |
| **Task 2.8** | Quiz, flashcard and Ask AI interfaces | [QUIZ_FLASHCARD_AND_ASK_AI_DESIGN.md](file:///d:/Project/gyaani/QUIZ_FLASHCARD_AND_ASK_AI_DESIGN.md) (`v0.1.0`) | `879ecca` | **Completed** |
| **Task 2.9** | Analytics, goals and revision screens | [ANALYTICS_GOALS_AND_REVISION_DESIGN.md](file:///d:/Project/gyaani/ANALYTICS_GOALS_AND_REVISION_DESIGN.md) (`v0.1.0`) | `340f60b` | **Completed** |
| **Task 2.10** | Responsive tablet and mobile layouts | [RESPONSIVE_TABLET_AND_MOBILE_LAYOUTS.md](file:///d:/Project/gyaani/RESPONSIVE_TABLET_AND_MOBILE_LAYOUTS.md) (`v0.1.0`) | `43aab9a` | **Completed** |
| **Task 2.11** | Review and approve key screens | [PHASE_2_UI_UX_REVIEW_AND_APPROVAL.md](file:///d:/Project/gyaani/PHASE_2_UI_UX_REVIEW_AND_APPROVAL.md) (`v0.1.0`) | `4b4dfad` | **Completed** |

### Task 2.11 Approval and Closure Status

The final Phase 2 Exit Gate consolidation and review package ([PHASE_2_UI_UX_REVIEW_AND_APPROVAL.md](file:///d:/Project/gyaani/PHASE_2_UI_UX_REVIEW_AND_APPROVAL.md), `v0.1.0`) was reviewed and approved by **Aditya Kumar Singh** on **`2026-12-23`** (`P2-EXIT-01`–`12` passed):
- Consolidates **Tasks 2.1–2.10** across all 10 Phase 2 specifications (`0739a00`/`9db06eb` through `43aab9a`/closure `e4988e7`) with a complete **Key Screens Cross-Audit Matrix** covering token/component reuse, calm anti-hype honesty guardrails, `MEM-004`/`MVP-052` privacy & provenance, accessibility/bilingual readiness, and offline/error honesty.
- Records 8 verified cross-document findings — notably catching the **Phase 3 `accent.onBg` Dark-mode ink fix** (`#171717` on `#F25623`, `5.23:1` AA vs. failing `dark.text.primary` `#F3EDDA` at `2.93:1`), minor harmonization items (5-part feedback slot ordering, `85vh` vs. `92vh` bottom sheets, `bp.md` Icon Rail default), and non-blocking secondary-route refinement notes (`/settings`, `/history`, collab chrome, `/timer`).
- Preserves all open questions and Phase 3–12 deferrals verbatim without invented answers.

The task and its tracking updates were committed and pushed to `origin/master` (`4b4dfad`, `2026-12-23`). **Task 2.11** and **Phase 2 (`11/11`)** are **Completed**, and **Phase 3: Project Foundation & Frontend** is now unblocked and ready to begin (currently **Not Started**).

### Task 2.10 Approval and Closure Status

The responsive tablet and mobile layouts specification and cross-screen audit ([RESPONSIVE_TABLET_AND_MOBILE_LAYOUTS.md](file:///d:/Project/gyaani/RESPONSIVE_TABLET_AND_MOBILE_LAYOUTS.md), `v0.1.0`) was reviewed and approved by **Aditya Kumar Singh** on **`2026-12-23`** (`RM-AC-01`–`08` passed):
- Consolidates the **Master Breakpoint & Persistent Navigation Shell Matrix** (`bp.xs`–`bp.2xl`, mobile focus-trapped Drawer, tablet collapsible Icon Rail `64px–72px`, desktop expanded Sidebar `240px–264px`, sticky header `44×44px` hit targets, and Exam Simulation exception `MVP-053`).
- Provides the **Cross-Screen Responsive Matrix** covering Mobile, Tablet, and Desktop across **Tasks 2.4–2.9** and **4 high-complexity ASCII transition wireframes** (Split-Pane Reader `Study Kit | Source` toggle, Ask AI `max 92vh` bottom sheet → `420px` slide-over → docked drawer, Quiz Palette Bottom Sheet / inline strip, Analytics `Chart | Table` & Planner `Goals | Schedule | Sync` mobile tabs w/ contained scroll wrappers).
- Enforces touch/zoom/orientation/virtual-keyboard/bilingual reflow rules (`44×44px` touch floor, `320px`/`400%` reflow `WCAG 1.4.10`, `16px` mobile input font, `1.65–1.75` Devanagari + LaTeX LH), slim mobile offline sub-banner (`client_event_id`), `prefers-reduced-motion: reduce`, 4-theme parity via Task 2.2 tokens only, and preserved open items (`TU-OQ-02`–`10`, `OQ-07`, `OQ-08`, `OQ-10`, `OQ-14`, `MVP-UNR-08`, `MVP-UNR-09`, `AI-OQ-02`–`04`).

The task and its tracking updates were committed and pushed to `origin/master` (`43aab9a`, `2026-12-23`). Task 2.10 is **Completed**, and **Task 2.11 — Review and approve key screens** is now unblocked and ready to begin (currently **Not Started**).

### Task 2.9 Approval and Closure Status

The learning analytics, Preparation Score, study goals, adaptive planner / Google Calendar, revision queue, and calm gamification design specification ([ANALYTICS_GOALS_AND_REVISION_DESIGN.md](file:///d:/Project/gyaani/ANALYTICS_GOALS_AND_REVISION_DESIGN.md), `v0.1.0`) was reviewed and approved by **Aditya Kumar Singh** on **`2026-12-23`** (`AG-AC-01`–`08` passed):
- Covers **`/analytics`** (reusing Task 2.6 shell): strictly private `Self` **Preparation Score** (`APR-001`–`003`, neutral `"Not enough data yet"` state — never `0%`/red, no-exam-rank/cutoff-guarantee disclaimer `APR-002`, `"How calculated?"`), private cross-workspace **`CANONICAL_TOPIC_MASTERY`** (`MEM-004`), quiz history provenance filters (`MVP-052`), active study-time trends (`TU-OQ-02` open), and **color-blind-safe charts + accessible data-table fallback**.
- Covers **`/planner`**: multi-goal tracking (`MVP-026`, `TU-OQ-08` open), adaptive schedule w/ explicit **Conflict Detection & User Approval** (`MVP-043`, `Reject / Keep Mine` default focus — never silently overwrites), and two-way **Google Calendar Sync** panel (status, last sync, `(calendar_connection_id, idempotency_key)` safe-sync note, `Disconnect` confirmation w/ `Cancel` default focus, offline honesty).
- Covers **`/revision` Queue Overview & Calm Gamification**: due-today/upcoming/overdue queue linking to Task 2.8 Flip-Card player, **`Manual`** vs. **`AI-Recommended`** (`MVP-023`) + *"Why recommended"*, reminder preferences (`OQ-08` open), opt-in/hideable Streak/Goal/Leaderboard (`leaderboard_opt_in = false` default, zero panic copy, `MVP-UNR-09` open), and **4 key states** (Empty, Skeleton, Offline/Pending Sync `client_event_id`, Error `request_id`).
- Maps strictly to Task 2.2 semantic tokens and Task 2.3 components, with `320px`/`400%` reflow, `44×44px` touch floor, 4-theme parity, and preserved open items (`TU-OQ-02`, `TU-OQ-03`, `TU-OQ-07`, `TU-OQ-08`, `TU-OQ-09`, `TU-OQ-10`, `OQ-07`, `OQ-08`, `OQ-10`, `OQ-14`, `MVP-UNR-08`, `MVP-UNR-09`).

The task and its tracking updates were committed and pushed to `origin/master` (`340f60b`, `2026-12-23`). Task 2.9 is **Completed**, and **Task 2.10 — Responsive tablet and mobile layouts** is now unblocked and ready to begin (currently **Not Started**).

### Task 2.8 Approval and Closure Status

The quiz/exam practice, flashcard active-recall, and source-grounded Ask AI / Doubt Solver design specification ([QUIZ_FLASHCARD_AND_ASK_AI_DESIGN.md](file:///d:/Project/gyaani/QUIZ_FLASHCARD_AND_ASK_AI_DESIGN.md), `v0.1.0`) was reviewed and approved by **Aditya Kumar Singh** on **`2026-12-23`** (`QF-AC-01`–`08` passed):
- Covers **`/practice`** (reusing Task 2.6 shell): quiz generator/picker, Question Bank filters (`MVP-034`), strict **`Verified PYQ`** vs. **`AI-Generated`** vs. **`Student-Created`** separation (`MVP-052`), active quiz + Question Palette, **5-part wrong-answer feedback** (`MVP-033`), and calm distraction-free **Exam Simulation** (`MVP-053`, `Cancel`-default confirm-submit modal, uncertain-pattern prompt).
- Covers **`/revision`**: deck/queue browser w/ **`Manual`** vs. **`AI-Recommended`** (`MVP-023`) & offline-cached badge, reduced-motion Flip-Card w/ LaTeX + Devanagari + `chunk_id` + `"Deleted User"` attribution (`FLASHCARD_REVISION`), **`44–48px` recall rating bar** (SM-2 vs. FSRS open under `OQ-08`/`MVP-UNR-09`), `tabular-nums` progress bar, and calm session-complete summary.
- Covers **Source-Grounded Ask AI & Multimodal Doubt Solver** (desktop side drawer `>= bp.lg` / mobile full-height sheet `< bp.md`): persistent Private vs. Shared Group AI pill (`MEM-004`), 5 teaching modes + `EN`/`HI` output selector, validated `chunk_id` citations (`"Source removed"` fallback), honest **`"Not enough information in your materials"`** fallback (`AI-OQ-03` open), max **1 YouTube URL/chat**, image/HWR Doubt Solver strip w/ dashed low-confidence caution (`AI-OQ-02` open), and **4 key states** (Empty, canonical Job Tracker, Offline/Cached `client_event_id`, Error `request_id`).
- Maps strictly to Task 2.2 semantic tokens and Task 2.3 components, with `320px`/`400%` reflow, `44×44px` touch floor, input-safe keyboard shortcuts, 4-theme parity, and preserved open items (`TU-OQ-03`, `TU-OQ-04`, `TU-OQ-05`, `TU-OQ-07`, `TU-OQ-09`, `TU-OQ-10`, `OQ-07`, `OQ-08`, `OQ-10`, `MVP-UNR-08`, `MVP-UNR-09`, `AI-OQ-02`, `AI-OQ-03`, `AI-OQ-04`).

The task and its tracking updates were committed and pushed to `origin/master` (`879ecca`, `2026-12-23`). Task 2.8 is **Completed**, and **Task 2.9 — Analytics, goals and revision screens** is now unblocked and ready to begin (currently **Not Started**).

### Task 2.7 Approval and Closure Status

The learning workspace, material library, upload/ingestion, and editable study-kit design specification ([WORKSPACE_AND_MATERIAL_LIBRARY_DESIGN.md](file:///d:/Project/gyaani/WORKSPACE_AND_MATERIAL_LIBRARY_DESIGN.md), `v0.1.0`) was reviewed and approved by **Aditya Kumar Singh** on **`2026-12-23`** (`WL-AC-01`–`08` passed):
- Specifies desktop & mobile ASCII wireframes for **`/workspaces`** (reusing Task 2.6 shell): Personal vs. Shared Group switcher, nested folder tree (`MVP-050`), search/filter/sort (`PDF`/`PPTX`/`DOCX`/`Notes`/`OCR/HWR`/`YT`), `Grid | List`, explicit pagination, `Owner`/`Editor`/`Viewer` + separate `can_comment`, `"Deleted User"` attribution (`ON DELETE SET NULL`), and `MVP-041` non-cascade delete safeguard.
- Covers **Upload & Ingestion Modal / Drawer**: `.pdf`/`.pptx`/`.docx`/notes/OCR/HWR dropzone, max **1 YouTube URL/chat** (accessible transcript), inline rejection of audio/video files (`.mp3`/`.mp4`/`.wav`, `MVP-008`), mandatory per-upload retain-vs-delete original radio (`PDR-002`), unavailable transcript recovery, and encrypted/corrupt/oversized errors.
- Covers **Split-Pane Material Reader & Editable Study-Kit View** (mobile `Study Kit | Source` toggle): Summaries/Notes/Key Concepts/Formulas (LaTeX)/Definitions/Visuals tabs (`TU-OQ-07` neutral), 5 teaching modes, 9 visual formats, validated `chunk_id` citations, dashed OCR caution banner (`AI-OQ-02` open), editable content + lightweight Version History drawer (`MVP-010`, `011`), Private vs. Shared AI pill (`MEM-004`), and **4 key states** (Empty, canonical Job Tracker, Offline, Error `request_id`).
- Maps strictly to Task 2.2 semantic tokens and Task 2.3 components, with `320px`/`400%` zoom reflow, `44×44px` touch floor, keyboard folder tree/divider/tabs/drawers, 4-theme parity, and preserved open items (`TU-OQ-07`, `TU-OQ-09`, `OQ-10`/`MVP-UNR-08`, `OQ-13`/`MVP-UNR-04`, `AI-OQ-02`, `MVP-UNR-05`, `OQ-06`/`MVP-UNR-13`, `TU-OQ-10`).

The task and its tracking updates were committed and pushed to `origin/master` (`c25d5b0`, `2026-12-23`). Task 2.7 is **Completed**, and **Task 2.8 — Quiz, flashcard and Ask AI interfaces** is now unblocked and ready to begin (currently **Not Started**).

### Task 2.6 Approval and Closure Status

The authenticated Dashboard (`/dashboard`) and persistent Global App Navigation Shell specification ([DASHBOARD_AND_NAVIGATION_DESIGN.md](file:///d:/Project/gyaani/DASHBOARD_AND_NAVIGATION_DESIGN.md), `v0.1.0`) was reviewed and approved by **Aditya Kumar Singh** on **`2026-12-23`** (`DB-AC-01`–`08` passed):
- Specifies desktop & mobile ASCII wireframes for the persistent **Global App Navigation Shell**: collapsible desktop sidebar/icon rail (`240px–264px` / `64px–72px` w/ tooltips, all 8 routes, non-color active state), top header (`56px–64px`, global search `MVP-051`, conditional offline pill, notification bell `MVP-045`, theme/text-size/language-stub popovers, account menu), and focus-trapped mobile slide-over drawer (`< bp.lg`).
- Covers all **8 dashboard widgets** `(a)`–`(h)` including keyboard-accessible **Customize Dashboard** mode (Move Up/Down + Show/Hide), Quick Actions, Continue Studying (w/ inline Job Tracker), Due Revisions (`Manual`/`AI-Recommended`), Weak Topics, neutral `"Not enough data yet"` Preparation Score (+ `"How calculated?"` explainer + no-exam-guarantee disclaimer), hideable `25/5` Study Timer (`tabular-nums`), and calm opt-in/hideable Streak/Goal/Leaderboard (`leaderboard_opt_in = false` default, zero panic alerts).
- Covers **3 cohort profiles** (`School`, `College`, `Competitive Exams`, `MVP-042`; behavioral specifics tagged `Assumption` pending `TU-OQ-10`), **4 key states** (First-Run Empty, Loading Skeleton, Offline/Pending Sync, Unexpected Error w/ expandable `request_id`), Task 2.2 semantic token & Task 2.3 component mapping, `320px`/`400%` zoom reflow, `44×44px` minimum touch floor, and 4-theme parity (`Light`, `Dark`, `Light HC`, `Dark HC`).
- Preserves all unresolved open questions intact (`TU-OQ-07`, `TU-OQ-09`, `OQ-10`/`MVP-UNR-08`, `TU-OQ-03`/`OQ-07`/`MVP-UNR-09`, `TU-OQ-10`, `OQ-09`/`MVP-UNR-15`, plus `TU-OQ-02`, `TU-OQ-08`, `MVP-UNR-05`, `MVP-UNR-11`/`SEC-OQ-02`, `OQ-06`/`MVP-UNR-13`).

The task and its tracking updates were committed and pushed to `origin/master` (`3392a98`, `2026-12-23`). Task 2.6 is **Completed**, and **Task 2.7 — Learning workspace and material library** is now unblocked and ready to begin (currently **Not Started**).

### Task 2.5 Approval and Closure Status

The authentication and first-run onboarding wireframe, flow, and token/component mapping spec ([AUTH_AND_ONBOARDING_DESIGN.md](file:///d:/Project/gyaani/AUTH_AND_ONBOARDING_DESIGN.md), `v0.1.0`) was reviewed and approved by **Aditya Kumar Singh** on **`2026-12-23`** (`AO-AC-01`–`08` passed):
- Defines a calm shared Auth Shell (bilingual `Gyaani | ज्ञानी` lockup, `← Back to Home`, theme/text-size/language-stub utilities), provider-neutral Google OAuth (PKCE/`state`/`nonce`/CSRF) + Email/Password flows (`OQ-02` open), and desktop & mobile ASCII wireframes across all **5 screens**: `/signup`, `/login`, `/verify-email`, `/forgot-password` + `/reset-password`, and skippable 3-step `/onboarding`.
- Enforces security-UX guardrails: generic non-enumerating errors, rate-limit cooldowns (`429`), expandable `request_id` on unexpected errors, password show/hide toggles, unchecked consent defaults (`Terms`/`Privacy`, `ai_training_opt_in = false`, `leaderboard_opt_in = false`), no fake urgency, and offline honesty.
- Maps every screen strictly to Task 2.2 semantic tokens and Task 2.3 reusable components, with `320px`/`400%` zoom reflow, `44×44px` minimum touch floor, `WCAG 3.3.8` paste-friendly inputs (`autocomplete`/`inputmode`), ARIA/focus/reduced-motion rules, and 4-theme parity (`Light`, `Dark`, `Light HC`, `Dark HC`).
- Preserves all unresolved open questions intact (`OQ-02`, `SEC-OQ-03`, `TU-OQ-06`, `OQ-10`/`MVP-UNR-08`, `TU-OQ-09`, `TU-OQ-10`, plus `SEC-OQ-06`, `OQ-09`/`OQ-12`/`MVP-UNR-15`, `MVP-UNR-11`/`SEC-OQ-02`).

The task and its tracking updates were committed and pushed to `origin/master` (`1f1d580`, `2026-12-23`). Task 2.5 is **Completed**, and **Task 2.6 — Dashboard & Navigation Shell** is now unblocked and ready to begin (currently **Not Started**).

### Task 2.4 Approval and Closure Status

The landing page wireframe, content spec, and token/component mapping ([LANDING_PAGE_DESIGN.md](file:///d:/Project/gyaani/LANDING_PAGE_DESIGN.md), `v0.1.0`) was reviewed and approved by **Aditya Kumar Singh** on **`2026-12-23`** (`LP-AC-01`–`08` passed):
- Specifies desktop & mobile ASCII wireframes and content specs across all **6 sections**: (a) Sticky Top Nav Bar (bilingual `Gyaani / ज्ञानी` lockup, anchors, theme toggle, text-size stub, language stub, CTAs, mobile drawer), (b) Hero (tagline, value prop, CTAs, conceptual HTML/CSS preview placeholder — no SVG/PNG assets), (c) Problem → Solution (4 core learning problems) + 4-step workflow + 3-segment switcher, (d) Core Feature Highlights (5 teaching modes, 9 visual formats, 3 provenance badges, citations/uncertainty, Private Individual vs. Shared Group AI), (e) Trust, Privacy, Free-First & Accessibility band, and (f) 7-item FAQ Accordion & Footer.
- Enforces honest anti-hype positioning guardrails (100% free with fair-use limits, zero coaching hype, no panic countdowns, no exam rank/cutoff guarantees, no fake testimonials or fabricated user counts, accurate `.pdf`/`.pptx`/`.docx`/notes/OCR/HWR/1 YouTube URL w/ transcript scope and audio/video upload exclusion).
- Maps every section strictly to Task 2.2 semantic tokens and Task 2.3 reusable components, with `320px`/`400%` zoom reflow, `44×44px` minimum touch floor, keyboard/ARIA/`focus-visible`/reduced-motion rules, and 4-theme parity (`Light`, `Dark`, `Light HC`, `Dark HC`).
- Preserves all unresolved open questions intact (`TU-OQ-07`, `TU-OQ-09`, `OQ-10`/`MVP-UNR-08`, `OQ-06`/`MVP-UNR-13`, `TU-OQ-06`, `TU-OQ-10`, plus referenced cross-phase items).

The task and its tracking updates were committed and pushed to `origin/master` (`72c17f0`, `2026-12-23`). Task 2.4 is **Completed**, and **Task 2.5 — Authentication & Onboarding screens** is now unblocked and ready to begin (currently **Not Started**).

### Task 2.3 Approval and Closure Status

The reusable UI components and interaction patterns specification ([UI_COMPONENTS_AND_INTERACTION_PATTERNS.md](file:///d:/Project/gyaani/UI_COMPONENTS_AND_INTERACTION_PATTERNS.md), `v0.1.0`) was reviewed and approved by **Aditya Kumar Singh** on **`2026-12-22`** (`UC-AC-01`–`08` passed):
- Covers core form/action controls (5 button variants, inputs, password toggle, textarea, select/combobox, file dropzone, checkboxes/radios/toggles/segmented/tabs) with bilingual `EN`/`HI` expansion tolerance and inline validation.
- Covers containers & shell primitives (max 2-level Study Card, modals, destructive confirm dialogs, drawers, bottom sheets, popovers, tooltips, header w/ theme/text-size/language stub, collapsible sidebar/rail, mobile drawer, breadcrumbs, pagination/load-more).
- Covers Gyaani-specific academic/AI components (`Verified PYQ`/`AI-Generated`/`Student-Created` provenance badges, Private Individual vs. Shared Group AI pills, validated `chunk_id` citation chips, 5-mode Teaching Selector, 9-format Visual Container, canonical job status tracker, Low-Confidence/Insufficient-Context Banner), learning/feedback/calm-gamification patterns (quiz, flashcard, `tabular-nums` timer, Preparation Score, opt-in/hideable leaderboard), and keyboard/ARIA/4-theme/reflow rules using Task 2.2 tokens only.

The task and its tracking updates were committed and pushed to `origin/master` (`49c31e7`, `2026-12-22`). Task 2.3 is **Completed**, and **Task 2.4 — Design landing page** is now unblocked and ready to begin (currently **Not Started**).

### Task 2.2 Approval and Closure Status

The typography, spacing, color-token, and responsive-rules specification ([DESIGN_SYSTEM_TOKENS_AND_RULES.md](file:///d:/Project/gyaani/DESIGN_SYSTEM_TOKENS_AND_RULES.md), `v0.1.0`) was reviewed and approved by **Aditya Kumar Singh** on **`2026-12-22`** (`DS-AC-01`–`08` passed):
- Proposed open-source typography (`Inter`/`Noto Sans` + `Noto Sans Devanagari` + `JetBrains Mono` + KaTeX math fonts, verified in Phases 3 & 11), `display`–`code` type scale with Devanagari/LaTeX line heights, and 4 adjustable text-size tiers (`0.90×`–`1.30×`, `MVP-038`).
- Defines `4px`/`8px` spacing scale, max 2-level card nesting, 4/8/12-column responsive grid, border radius scale, and border-first elevation rules.
- Preserves exact core hexes (`#F3EDDA`, `#171717`, `#F25623`, `#4D4D4D`) and mathematically verifies WCAG 2.1 tokens across Light, Dark, Light HC, and Dark HC modes — including **`#AD320B`** Light accent text/focus, **`#C8C1AE`** Dark secondary neutral, **`#FF7E52`** Dark accent text/focus, and AAA-targeted HC pairs — serving as the **`MVP-UNR-14`** baseline pending commit/push.
- Establishes mobile-first breakpoints (`bp.xs`–`bp.2xl`), `320px` reflow rule, `44×44px` touch targets, density tiers, calm reduced-motion rules, focus visibility, and Light-safe PDF parity.

The task and its tracking updates were committed and pushed to `origin/master` (`731fc46`, `2026-12-22`). Task 2.2 is **Completed**, and **Task 2.3 — Design reusable UI components and interaction patterns** is now unblocked and ready to begin (currently **Not Started**).

### Task 2.1 Approval and Closure Status

The brand guidelines and visual direction deliverable ([BRAND_GUIDELINES_AND_VISUAL_DIRECTION.md](file:///d:/Project/gyaani/BRAND_GUIDELINES_AND_VISUAL_DIRECTION.md), `v0.1.0`) was reviewed and approved by **Aditya Kumar Singh** on **`2026-12-22`** (`BG-AC-01`–`09` passed):
- Preserves the approved core palette (**`#F3EDDA`**, **`#171717`**, **`#F25623`**, **`#4D4D4D`**) with mathematically verified **WCAG 2.1 contrast guardrails** (`#F25623` on `#F3EDDA` = `2.93:1`, `#FFFFFF` on `#F25623` = `3.43:1`, `#171717` on `#F25623` = `5.23:1`, `#4D4D4D` on `#171717` = `2.12:1`).
- Defines **Light**, **Dark**, and **High-Contrast** mode directions, bilingual **`Gyaani` / `ज्ञानी`** wordmark and stroke iconography direction (no SVG assets yet), academic visual hierarchy across all **5 teaching modes** and **9 visual formats**, and calm opt-in/hideable gamification styling.
- Preserves all Phase 2 open questions verbatim without invented answers (**`TU-OQ-07`**, **`TU-OQ-09`**, **`OQ-10`**, **`MVP-UNR-08`**, **`MVP-UNR-14`**, plus related cross-phase items).

The task and its tracking updates were committed and pushed to `origin/master` (`0739a00`, `2026-12-22`). Task 2.1 is **Completed**, and **Task 2.2 — Define typography, spacing, color and responsive rules** is now unblocked and ready to begin (currently **Not Started**).

---

## Phase 3: Project Foundation & Frontend (Detailed Status)

> [!NOTE]
> **Classification Note:** The 8-task Phase 3 sequence below is **`Approved`** as the execution plan (`2026-12-24`). Candidate libraries and exact package versions remain **`Proposed`** / `Pending Installation Verification (Phases 3–4)` per `TECH_STACK_AND_PACKAGES.md` (`v0.1.0`). All Phase 1 & Phase 2 `Open Question`, `Deferred`, and `Assumption` items carry forward unchanged.

| Task | Description | Core Scope & Key Guardrails | Deliverable / Commit | Status |
| :--- | :--- | :--- | :---: | :--- |
| **Task 3.1** | Frontend Scaffolding & Tooling | React + Vite + TypeScript setup, lint/format, `.gitignore`, `.env.example`, dev/build check *(no backend/DB code yet)* | `766b194` | **Completed** |
| **Task 3.2** | Design Tokens, Fonts & 4-Theme CSS | Light, Dark, Light HC, Dark HC, `bp.xs`–`bp.2xl`, `Inter`/`Noto Sans` + `Noto Sans Devanagari` + `JetBrains Mono`, `0.90×`–`1.30×` text scaling (`MVP-038`), `dvh`/safe-area, dedicated **`accent.onBg`** (`#171717` Light/Dark, `#000000` HC) | `728f7d0` | **Completed** |
| **Task 3.3** | Routing, Placeholder API Client & App State | Routes, typed mock API with canonical `request_id` error shape, offline detection (`MVP-047`), persisted theme/text-size context | `8259b86` | **Completed** |
| **Task 3.4** | Reusable UI Components | Task 2.3 components, `16px+` mobile inputs, modal/confirm **`Cancel` default**, provenance badges (`Verified PYQ`/`AI-Generated`/`Student-Created`), Private/Shared AI pill (`MEM-004`), `chunk_id` citations, Job Tracker, Low-Confidence Banner, sheet caps `85vh` (standard) / `92vh` (Ask AI) | `50caf9c` | **Completed** |
| **Task 3.5** | App Shell & Responsive Navigation | Sticky header, `44×44px` hit targets, desktop sidebar (`240px–264px`), tablet `bp.md` collapsed Icon Rail (`64px–72px`), focus-trapped mobile drawer, distraction-free Exam Sim header (`MVP-053`) | `9fd80a5` | **Completed** |
| **Task 3.6** | Landing, Auth & Onboarding Screens | Public landing, `/signup`, `/login`, `/verify-email`, `/forgot-password` + `/reset-password`, skippable 3-step `/onboarding`; unchecked consent defaults (**`ai_training_opt_in = false`**, **`leaderboard_opt_in = false`**) | `011b533` | **Completed** |
| **Task 3.7** | Core App Screens w/ Mock Data | `/dashboard`, `/workspaces` split-pane reader, `/practice`, `/revision`, Ask AI overlay, `/analytics`, `/planner`, `/history` *(using typed mock data only; zero live backend/AI calls)* | `86e97ae` | **Completed** |
| **Task 3.8** | Phase 3 Build Check, Responsive QA & Exit Gate | Production build check, code audit, 4 low-risk cleanup fixes (`eb09adc`); *live browser QA & automated tests deferred for manual verification* | `eb09adc` | **Completed** |

### Task 3.8 Closure & Phase 3 Exit Notes
- **Task 3.8 (`eb09adc`, `2026-12-26`, pushed to `origin/master`):** Completed read-only build verification/audit (`0` raw hexes outside `tokens.css`; `dark-hc` `#ff8760` hover verified `8.89:1` AAA) and applied 4 low-risk cleanup fixes: deleted unused `frontend/src/index.css`, moved `.gy-standalone-main` from `layouts.css` into `base.css`, replaced `filter: brightness(0.96)` on `.gy-btn--destructive:hover` with token-based error-color inversion (`6.67:1`–`11.02:1`), and added unmount focus-restore cleanup (`openerRef.current?.isConnected`) to `Modal`, `ConfirmDialog`, `Drawer`, and `BottomSheet` (`6 files changed, 56 insertions(+), 61 deletions(-)`; zero new npm packages; `prettier --check`, `eslint`, and `tsc -b && vite build` passed). **Task 3.8 and Phase 3 (`8/8`) are Completed.**
- **Deferred / Pending Manual Verification:** Live browser checks (`320px`/`768px`/`1024px`/`400%` zoom, 4 themes rendered live, screen reader, `Drawer`/`BottomSheet`/`ConfirmDialog` focus handling), unit/component tests, bundled fonts (`Inter`/`Noto Sans`/`Noto Sans Devanagari`/`JetBrains Mono`), OS `prefers-color-scheme` auto-sync, mock-only screen state (only `theme`/`textScale` persist), and open placeholders (`OQ-10`/`MVP-UNR-08`, `TU-OQ-06`, `SEC-OQ-03`, `OQ-02`). `PreferencesContext.tsx` retains its standard React Fast Refresh `eslint-disable` comment.
- **Next Phase / Task:** **Phase 4 — Backend & Database, Task 4.1** (**Not Started**).

### Task 3.7 Closure & Follow-Up Notes
- **Task 3.7 (`86e97ae`, `2026-12-25`, pushed to `origin/master`):** Added `frontend/src/data/mockAppData.ts` and core app screens (`DashboardPage.tsx`, `WorkspacesPage.tsx`, `PracticePage.tsx`, `RevisionPage.tsx`, `InsightsPages.tsx`, `SettingsPage.tsx`), appended semantic `gy-app-*`/`gy-ws-*` rules to `pages.css`, and wired all 8 authenticated routes in `AppRoutes.tsx` inside `<AppShell>` (`10 files changed, 2178 insertions(+), 85 deletions(-)`; zero new npm packages; zero raw hexes; `prettier --check`, `eslint`, and `tsc -b && vite build` passed). **Task 3.7 is Completed.**
- **Carried-Forward Notes:** No live browser/responsive QA (`320px`/`768px`/`1024px`/`400%` zoom, 4 themes, screen reader, `Drawer`/`BottomSheet`/`ConfirmDialog` focus handling) or unit tests yet (queued for Task 3.8 QA); all screen state in local component state only (only `theme`/`textScale` persist); no real file uploads, ingestion, OCR/HWR, AI inference, LaTeX (`KaTeX`), or charting library yet; `WorkspacesPage` uses `BottomSheet` (`92vh` cap) across all viewports for `Ask AI`.
- **Next Task:** **Task 3.8 — Phase 3 Build Check, Responsive QA & Exit Gate** (**Not Started**).

### Task 3.6 Closure & Follow-Up Notes
- **Task 3.6 (`011b533`, `2026-12-25`, pushed to `origin/master`):** Added `frontend/src/pages/` (`pages.css`, `LandingPage.tsx`, `AuthPages.tsx`, `OnboardingPage.tsx`, `index.ts`) and wired `/`, `/login`, `/signup`, `/verify-email`, `/forgot-password`, `/reset-password`, and `/onboarding` in `AppRoutes.tsx` (`6 files changed, 3051 insertions(+), 33 deletions(-)`; zero new npm packages; zero raw hexes in `pages/`; `prettier --check`, `eslint`, and `tsc -b && vite build` passed). **Task 3.6 is Completed.**
- **Carried-Forward Notes:** No live browser/responsive QA (`320px`/`768px`/`1024px`/`400%` zoom, 4 themes, screen reader, `Drawer` focus return) or unit tests yet (queued for Task 3.8 QA); deterministic mock auth (`@fail.test` demonstrates non-enumerating `request_id` error path); Step 1 & Step 3 onboarding selections live in local component state only; `EN`/`HI` UI-chrome toggle stubbed pending `OQ-10`/`MVP-UNR-08`; `TU-OQ-06`, `SEC-OQ-03`, and `OQ-02` remain open placeholders; `NotFoundView` still depends on `.gy-standalone-main` via `AppShell` importing `layouts.css`.
- **Next Task:** **Task 3.7 — Core App Screens w/ Mock Data** (**Not Started**).

### Task 3.5 Closure & Follow-Up Notes
- **Task 3.5 (`9fd80a5`, `2026-12-24`, pushed to `origin/master`):** Added `frontend/src/layouts/AppShell.tsx` & `layouts.css`, scoped `base.css` (removed temporary global `main` rule), and wrapped authenticated routes in `AppRoutes.tsx` incl. `/practice` `variant="exam"` preview (`4 files changed, 773 insertions(+), 33 deletions(-)`; zero new npm packages; `prettier --check`, `eslint`, and `tsc -b && vite build` passed). **Task 3.5 is Completed.**
- **Carried-Forward Notes:** Visual browser checks across `320px`/`768px`/`1024px`/`400%` zoom, 4 themes, `Drawer` focus return, and `components.css` HC focus/active-bar checks queued for Task 3.8 QA; tablet Icon Rail uses `title` + `aria-label`; header bell/language stub/account menu/`Ctrl+K` deferred; `.gy-standalone-main` relies on `AppShell` importing `layouts.css`.
- **Next Task:** **Task 3.6 — Landing, Auth & Onboarding Screens** (**Not Started**).

### Task 3.4 Closure & Follow-Up Notes
- **Task 3.4 (`50caf9c`, `2026-12-24`, pushed to `origin/master`):** Added 12 modular files under `frontend/src/components/` (`Button`, `Input`/`TextArea`, `StudyCard`, `Modal`/`ConfirmDialog`, `Drawer`/`BottomSheet`, `ProvenanceBadge`, `AiContextPill`, `CitationChip`, `JobTracker`, `LowConfidenceBanner`, `components.css`, `index.ts`) using Task 3.2 semantic tokens only (zero new npm packages; `12 files changed, 1364 insertions(+)`; `prettier --check`, `eslint`, and `tsc -b && vite build` passed). **Task 3.4 is Completed.**
- **Carried-Forward Notes:** Components not yet imported by routes (exercised live in Tasks 3.5–3.7); no unit/component tests yet; no drag-to-dismiss on `BottomSheet`; `JobTracker` status badges lack inline icons; unmount-while-open dialog focus restoration & `.gy-btn--destructive:hover` HC contrast to verify during QA/Task 3.8.
- **Next Task:** **Task 3.5 — App Shell & Responsive Navigation** (**Not Started**).

### Task 3.3 Closure & Follow-Up Notes
- **Task 3.3 (`8259b86`, `2026-12-24`, pushed to `origin/master`):** Installed `react-router-dom` (`^7.18.8`) and added `PreferencesContext.tsx`, `useOnlineStatus.ts`, `api/types.ts`, `api/client.ts` (canonical `request_id` error shape), and `routes/AppRoutes.tsx` (15 approved routes + `*` fallback) (`9 files changed, 401 insertions(+), 11 deletions(-)`; `prettier --check`, `eslint`, and `tsc -b && vite build` passed). **Task 3.3 is Completed.**
- **Carried-Forward Notes:** No unit/browser tests run yet (pending QA/Task 3.8); no OS `prefers-color-scheme` auto-sync yet; single-line `eslint-disable-next-line react-refresh/only-export-components` in `PreferencesContext.tsx`; auth/CSRF/refresh interceptors deferred to Phase 5.
- **Next Task:** **Task 3.4 — Reusable UI Components** (**Not Started**).

### Task 3.2 Closure & Follow-Up Notes
- **Task 3.2 (`728f7d0`, `2026-12-24`, pushed to `origin/master`):** Added `frontend/src/styles/tokens.css`, `frontend/src/styles/base.css`, and updated `frontend/src/main.tsx` (`3 files changed, 508 insertions(+), 1 deletion(-)`; `prettier --check`, `eslint`, and `tsc -b && vite build` passed). Includes dedicated **`accent.onBg`** (`#171717` Light/Dark, `#000000` HC), all 4 themes, `0.90×`–`1.30×` scaling, `100dvh`/safe-area utilities, `:focus-visible` double-ring HC, `:lang(hi)` rules, and `prefers-reduced-motion: reduce`. **Task 3.2 is Completed.**
- **Carried-Forward Notes:** Font stacks use system fallbacks pending bundling/verification; verify `dark-hc` hover contrast (`#ff8760` w/ `#000000`) during QA; scope/remove temporary `main` rule in `base.css` during Tasks 3.5–3.6; clean up unused `frontend/src/index.css` when convenient.
- **Next Task:** **Task 3.3 — Routing, Placeholder API Client & App State** (**Not Started**).

### Task 3.1 Closure & Dev Tooling Note
- **Task 3.1 (`766b194`, `2026-12-24`, pushed to `origin/master`):** Lightweight React + Vite + TypeScript scaffold inside `frontend/` (`16 files changed, 3059 insertions(+)`; `eslint`, `prettier --check`, and `tsc -b && vite build` passed; `0` npm vulnerabilities). **Task 3.1 is Completed.**
- **Dev Guardrails (`32ef893`, `2026-12-24`, pushed to `origin/master`):** Added workspace-only `ponytail` skills (`.agents/skills/ponytail*`) and `AGENTS.md` Gyaani guardrails (`8 files changed, 616 insertions(+)`). Not part of app dependencies.
- **Next Task:** **Task 3.2 — Design Tokens, Fonts & 4-Theme CSS** (**Not Started**), carrying forward the dedicated `accent.onBg` requirement (`#171717` Light/Dark, `#000000` HC).

---

## Phase 4: Backend & Database (Initial Status)

| Task | Description | Core Scope & Key Guardrails | Deliverable / Commit | Status |
| :--- | :--- | :--- | :---: | :--- |
| **Task 4.1** | Python Virtual Environment & FastAPI Service | `backend/.venv` (Python `3.13.5`), `backend/requirements.txt` (`fastapi 0.168.5`, `uvicorn 0.58.0`), `backend/app/main.py` (`GET /health` -> `{"status": "ok"}`), root `.gitignore` | `9a0642b` | **Completed** |
| **Task 4.2** | Backend Modules & Configuration Structure | Subpackage markers (`api/`, `core/`, `db/`, `services/`), frozen `Settings` dataclass & `get_settings()` in `backend/app/core/config.py`, wired into `backend/app/main.py`, non-secret `backend/.env.example` *(zero new deps)* | `b7608de` | **Completed** |
| **Task 4.3** | Configure Database & Migration Workflow | SQLAlchemy `2.1.10`, Alembic `1.20.1`, `psycopg[binary]` `3.3.11`; `Base` (`db/base.py`), lazy engine/session helpers (`db/session.py`), `alembic.ini` & `migrations/env.py` wired to `DATABASE_URL` *(PostgreSQL + `pgvector` + FTS remains **`Proposed`**; **`OQ-03`** open)* | `d0f7f1c` | **Completed** |
| **Task 4.4** | Users, Materials, Processing Jobs & Source-Reference Tables | 7 SQLAlchemy 2.x models (`user.py`, `workspace.py`, `material.py`, `job.py`) exported via `app.db.models`/`Base`; initial Alembic migration `20261230_0001_task_4_4_core_tables.py` *(no locked `pgvector` dimension; **`OQ-03`** open)* | `e1ed080` | **Completed** |
| **Task 4.5** | Quizzes, Questions, Attempts & Answer Tables | `Quiz`, `Question`, `QuizAttempt`, `AttemptResponse` (`models/quiz.py`), provenance check blocking `ai_generated`/`student_created` PYQ claims (`MVP-052`), `ON DELETE SET NULL` attribution, immutable snapshots; Alembic `20261230_0002_task_4_5_quiz_tables.py` | `d43f130` | **Completed** |
| **Task 4.6** | Flashcards, Revision Schedules & Learning Events Tables | `FlashcardDeck`, `Flashcard`, `FlashcardRevision`, `RevisionSchedule`, `LearningEvent` (`models/study.py`), stable `flashcard_id` history, private schedules/events; Alembic `20261231_0003_task_4_6_flashcard_schedule_event_tables.py` | `2a6d53a` | **Completed** |
| **Task 4.7** | Pydantic v2 Data Models & Validation Schemas | 6 files under `backend/app/schemas/` exporting `38` symbols, `16`-model ORM alignment (`0` mismatches), provenance & unchecked consent defaults | `45c73c1` | **Completed** |
| **Task 4.8** | Initial FastAPI `/api/v1/` Router Skeletons & Service Stubs | `13` files across `api/v1/`, `services/`, `api/__init__.py`, `services/__init__.py`, `main.py`; `19` OpenAPI paths, `501 NOT_IMPLEMENTED` w/ `X-Request-ID`, `GET /health` `200` | `af0593c` | **Completed** |
| **Task 4.9** | Backend Contract Hardening, Payload-Shape Validation, ID Guards & Smoke Tests | `44` schema exports, `validate_youtube_url`, `validate_options_for_type`, `PATH_BODY_ID_MISMATCH` `400` guards, `pytest-9.2.0` (`9 passed in 4.51s`) | `1be92f1` | **Completed** |

### Task 4.9 Closure & Follow-Up Notes
- **Task 4.9 (`1be92f1`, `2027-01-01`, pushed to `origin/master`):** Hardened schemas and `/api/v1/` route contracts and added minimal `pytest` smoke tests (`10 files changed, 466 insertions(+), 9 deletions(-)`): added `DeleteResponse`, `WorkspaceUpdate`, `MaterialUpdate`, `QuizUpdate`, `FlashcardDeckUpdate`, and `FlashcardUpdate` (`44` exports in `app.schemas.__all__`, preserving all `38` prior exports); added `validate_youtube_url` (`http`/`https` YouTube host allowlist) and `validate_options_for_type` (`mcq >= 2`, `true_false` `None` or `2`, `short_answer` `None`); added `error_response()` and `id_mismatch_response()` (`400`, `PATH_BODY_ID_MISMATCH`, `X-Request-ID`) wired into `quizzes.py` (`quiz_id`, `attempt_id`) and `study.py` (`deck_id`); installed `pytest-9.2.0` in gitignored `backend/.venv/`; and added `backend/tests/test_api_and_schemas.py` (**`9 passed in 4.51s`**). Task 4.8 tracking closure recorded in `207d1f6`. **Task 4.9 is Completed.**
- **Carried-Forward Notes:** `pytest-9.2.0` is installed in `backend/.venv/` only (not yet recorded in `backend/requirements.txt` or a `requirements-dev.txt`); `validate_youtube_url` checks scheme/host allowlist only (not video ID path/query structure or transcript availability, pending `OQ-04`); `QuestionCreate` checks option count only (not whether `correct_answer` matches an option); update/delete routes are not mounted yet (schemas only); all `/api/v1/*` handlers remain `501 NOT_IMPLEMENTED` stubs (no DB queries, auth/RBAC/`OQ-02` middleware, or workspace isolation yet); hitting stub routes without overriding `get_db()` or setting `DATABASE_URL` raises `RuntimeError`; no live DB connection, Alembic `upgrade`/`downgrade`, or ORM `from_attributes` round-trip yet (**`OQ-03`** remains **`Open Question`**; PostgreSQL + `pgvector` + FTS remains **`Proposed`** w/ no locked `pgvector` dimension); **`OQ-08`** and **`OQ-02`** remain **`Open Question`**; regex email validation without `email-validator`; no bound-TCP loopback check (`WinError 10061` in sandbox); offline `downgrade --sql` not executed; `uq_learning_events_user_client_id` / `uq_attempt_responses_attempt_question` allow multiple `NULL` keys; Phase 4–5/8/9 service-layer guards pending; `requirements.txt` unpinned; no `.env` loader yet.
- **Next Step:** **Phase 5 — Task 5.1 (`b870c58`)** subsequently completed; **Task 5.2 *(TBD unless explicitly confirmed)*** is **Not Started**.

### Task 4.8 Closure & Follow-Up Notes
- **Task 4.8 (`af0593c`, `2027-01-01`, pushed to `origin/master`):** Added FastAPI `/api/v1/` router skeletons and service-layer stubs wired to `get_db()` and Task 4.7 schemas (`13 files changed, 554 insertions(+)`) across `backend/app/api/v1/` (`__init__.py`, `router.py`, `workspaces.py`, `materials.py`, `quizzes.py`, `study.py`), `backend/app/services/` (`__init__.py`, `workspace_service.py`, `material_service.py`, `quiz_service.py`, `study_service.py`), `backend/app/api/__init__.py`, and `backend/app/main.py`. Verified `19` OpenAPI paths (`18` `/api/v1/*` paths / `19` operations + `GET /health`), `GET /health` `200` `{"status":"ok"}`, and canonical `501 NOT_IMPLEMENTED` stub response w/ echoed `X-Request-ID` via in-process ASGI (`alembic upgrade head` skipped because `DATABASE_URL` is unset). Task 4.7 tracking closure recorded in `6392748`. **Task 4.8 is Completed.**
- **Carried-Forward Notes:** All `/api/v1/*` routes are `501` stubs only — no DB queries, auth/RBAC/`OQ-02` middleware, workspace isolation, or path-vs-body ID checks (`quiz_id`, `deck_id`, `attempt_id`) yet; hitting stub routes without overriding `get_db()` or setting `DATABASE_URL` raises `RuntimeError`; only `GET /health` and `GET /api/v1/workspaces` were invoked via ASGI (remaining `17` `/api/v1/*` handlers verified via `app.openapi()` only); FastAPI `0.168.5` mounted sub-routers caused a naive `app.routes` loop to report `0` (use `app.openapi()["paths"]` for accurate inspection). Prior Phase 4 carry-forwards remain: no live DB connection or `upgrade`/`downgrade` run yet (**`OQ-03`** remains **`Open Question`**; PostgreSQL + `pgvector` + FTS remains **`Proposed`** w/ no locked `pgvector` dimension); **`OQ-08`** SR defaults provisional; regex email validation without `email-validator`; no live ORM `from_attributes` round-trip or `pytest` suite yet; no bound-TCP loopback check (`WinError 10061` in sandbox); deferred update/delete and `options_json`/`youtube_url` payload-shape validators; offline `downgrade --sql` not executed; `uq_learning_events_user_client_id` / `uq_attempt_responses_attempt_question` allow multiple `NULL` keys; Phase 4–5/8/9 service-layer guards pending; `requirements.txt` unpinned; no `.env` loader yet.
- **Next Task:** **Phase 4 — Task 4.9: Next backend/API task *(TBD)*** (**Not Started**).

### Task 4.7 Closure & Follow-Up Notes
- **Task 4.7 (`45c73c1`, `2027-01-01`, pushed to `origin/master`):** Added 6 Pydantic v2 schema modules under `backend/app/schemas/` (`__init__.py`, `common.py`, `auth_workspace.py`, `material_job.py`, `quiz.py`, `study.py`) exporting `38` symbols aligned with `/api/v1/` `snake_case` contracts and Tasks 4.4–4.6 ORM models (`6 files changed, 571 insertions(+)`; `16`-model ORM alignment check with `0` mismatches; `8` negative validation checks passed; valid payload checks passed; `GET /health` verified `200` `{"status":"ok"}` via in-process ASGI). Task 4.6 tracking closure recorded in `6037a90`. **Task 4.7 is Completed.**
- **Carried-Forward Notes:** Regex email validation without `email-validator`; no live ORM `from_attributes` round-trip or `pytest` suite yet; no bound-TCP loopback check (`WinError 10061` in sandbox); update/delete schemas and stricter payload-shape validators (`options_json` per `question_type`, `youtube_url` format) deferred until corresponding API routes. Prior Phase 4 carry-forwards remain: no live DB connection or `upgrade`/`downgrade` run yet (**`OQ-03`** remains **`Open Question`**; PostgreSQL + `pgvector` + FTS remains **`Proposed`** w/ no locked `pgvector` dimension); **`OQ-08`** SR defaults provisional; offline `downgrade --sql` not executed; `uq_learning_events_user_client_id` / `uq_attempt_responses_attempt_question` allow multiple `NULL` keys; Phase 4–5/8/9 service-layer guards pending; `requirements.txt` unpinned; no `.env` loader yet.
- **Next Task:** **Phase 4 — Task 4.8: Next backend/API task *(TBD)*** (**Not Started**).

### Task 4.6 Closure & Follow-Up Notes
- **Task 4.6 (`2a6d53a`, `2026-12-31`, pushed to `origin/master`):** Added `FlashcardDeck`, `Flashcard`, `FlashcardRevision`, `RevisionSchedule`, and `LearningEvent` in `backend/app/db/models/study.py`, exported via `backend/app/db/models/__init__.py`, and added Alembic revision `backend/migrations/versions/20261231_0003_task_4_6_flashcard_schedule_event_tables.py` chaining off `20261230_0002` (`3 files changed, 495 insertions(+)`; `16` tables on `Base.metadata`; `alembic heads` -> `20261231_0003 (head)`; full offline PostgreSQL upgrade SQL rendered; `GET /health` verified `200` `{"status":"ok"}` via in-process ASGI). **Task 4.6 is Completed.**
- **Carried-Forward Notes:** No live DB connection or `upgrade`/`downgrade` run yet (`OQ-03` remains **`Open Question`**; PostgreSQL + `pgvector` + FTS remains **`Proposed`** w/ no locked `pgvector` dimension); offline `downgrade --sql` not executed; `scheduler_algorithm="sm2_baseline"` / `ease_factor=2.5` defaults provisional pending **`OQ-08`**; Phase 9 cross-workspace consistency & revision-version incrementing pending; `uq_learning_events_user_client_id` allows multiple `NULL` `client_event_id` rows (consider partial unique index note when finalizing DB); `requirements.txt` unpinned; no `.env` loader yet; host TCP loopback check (`WinError 10061` in sandbox) pending.
- **Next Task:** **Phase 4 — Task 4.7: Next backend/API task** (**Not Started**).

### Task 4.5 Closure & Follow-Up Notes
- **Task 4.5 (`d43f130`, `2026-12-31`, pushed to `origin/master`):** Added `Quiz`, `Question`, `QuizAttempt`, and `AttemptResponse` in `backend/app/db/models/quiz.py`, exported via `backend/app/db/models/__init__.py`, and added Alembic revision `backend/migrations/versions/20261230_0002_task_4_5_quiz_tables.py` chaining off `20261230_0001` (`3 files changed, 450 insertions(+)`; `11` tables on `Base.metadata`; `alembic heads` -> `20261230_0002 (head)`; full offline PostgreSQL upgrade SQL rendered; `GET /health` verified `200` `{"status":"ok"}` via in-process ASGI). **Task 4.5 is Completed.**
- **Carried-Forward Notes:** No live DB connection or `upgrade`/`downgrade` run yet (`OQ-03` remains **`Open Question`**; PostgreSQL + `pgvector` + FTS remains **`Proposed`** w/ no locked `pgvector` dimension); offline `downgrade --sql` not executed; `attempt_responses` snapshot immutability & cross-workspace FK consistency (`quiz.workspace_id == attempt.workspace_id`) deferred to Phase 8 services; `uq_attempt_responses_attempt_question` allows multiple `NULL` `question_id` rows under standard SQL/PostgreSQL semantics; `requirements.txt` unpinned; no `.env` loader yet; host TCP loopback check (`WinError 10061` in sandbox) pending.
- **Next Task:** **Phase 4 — Task 4.6: Flashcards, revision schedules and learning events tables** (**Not Started**).

### Task 4.4 Closure & Follow-Up Notes
- **Task 4.4 (`e1ed080`, `2026-12-30`, pushed to `origin/master`):** Added 7 SQLAlchemy 2.x models (`users`, `workspaces`, `workspace_members`, `materials`, `material_source_assets`, `source_references`, `processing_jobs`) across `backend/app/db/models/{user,workspace,material,job,__init__}.py`, wired `app.db.models` in `backend/app/db/__init__.py` & `backend/migrations/env.py`, and added Alembic revision `backend/migrations/versions/20261230_0001_task_4_4_core_tables.py` (`8 files changed, 712 insertions(+), 1 deletion(-)`; `GET /health` verified `200` `{"status":"ok"}` via in-process ASGI; `alembic heads` -> `20261230_0001 (head)`; offline PostgreSQL SQL rendered). **Task 4.4 is Completed.**
- **Carried-Forward Notes:** No live DB connection or `upgrade`/`downgrade` run yet (`OQ-03` remains **`Open Question`**; PostgreSQL + `pgvector` + FTS remains **`Proposed`** w/ no locked `pgvector` dimension); offline SQL output was sliced (`First 45`) and offline `downgrade --sql` not executed; app-level lifecycle guards (sole-owner transfer/delete, single-owner `personal` workspace, email normalization, `ON DELETE RESTRICT` on active source links) belong to Phase 4–5 services; `requirements.txt` unpinned; no `.env` loader yet; host TCP loopback check (`WinError 10061` in sandbox) pending.
- **Next Task:** **Phase 4 — Task 4.5: Quizzes, questions, attempts and answer tables** (**Not Started**).

### Task 4.3 Closure & Follow-Up Notes
- **Task 4.3 (`d0f7f1c`, `2026-12-30`, pushed to `origin/master`):** Added `backend/app/db/base.py` (`Base`), `backend/app/db/session.py` (lazy `get_engine()`, `get_session_factory()`, `get_db()` raising safe `RuntimeError` when `DATABASE_URL` is unset), exported `Base` in `backend/app/db/__init__.py`, added `backend/alembic.ini`, `backend/migrations/env.py`, `script.py.mako`, `versions/.gitkeep`, and updated `backend/requirements.txt` (`sqlalchemy 2.1.10`, `alembic 1.20.1`, `psycopg[binary] 3.3.11`) (`8 files changed, 199 insertions(+)`; `GET /health` verified `200` `{"status":"ok"}` via in-process ASGI; `alembic heads` exited `0`). **Task 4.3 is Completed.**
- **Carried-Forward Notes:** No live DB connection or migration `upgrade`/`downgrade` run yet (`OQ-03` remains **`Open Question`**; PostgreSQL + `pgvector` + FTS remains **`Proposed`**); `requirements.txt` remains unpinned; `get_settings()` reads process env vars directly (no `.env` loader yet); live TCP loopback probe (`WinError 10061` in sandbox) still needs local re-verification.
- **Next Task:** **Phase 4 — Task 4.4: Users, materials, processing jobs and source-reference tables** (**Not Started**).

### Task 4.2 Closure & Follow-Up Notes
- **Task 4.2 (`b7608de`, `2026-12-27`, pushed to `origin/master`):** Added `backend/app/{api,core,db,services}/__init__.py`, frozen `Settings` dataclass & `get_settings()` in `backend/app/core/config.py`, updated `backend/app/main.py` to use `Settings` (`title`, `version`), and added non-secret `backend/.env.example` (`7 files changed, 42 insertions(+), 1 deletion(-)`; zero new external dependencies; `GET /health` verified `200` `{"status":"ok"}` via in-process ASGI check). **Task 4.2 is Completed.**
- **Carried-Forward Notes:** `get_settings()` reads process env vars directly (no `.env` loader yet); live TCP loopback probe (`WinError 10061` in sandbox) still needs local re-verification; `requirements.txt` remains unpinned (`fastapi`, `uvicorn`); PostgreSQL + `pgvector` + FTS stays **`Proposed`** pending **`OQ-03`** (`Open Question`, must be resolved before locking Task 4.3 database configuration).
- **Next Task:** **Phase 4 — Task 4.3: Configure database and migration workflow** (**Not Started**).

### Task 4.1 Closure & Follow-Up Notes
- **Task 4.1 (`9a0642b`, `2026-12-27`, pushed to `origin/master`):** Scaffolded `backend/` (`requirements.txt`, `app/__init__.py`, `app/main.py`) and root `.gitignore` (`4 files changed, 22 insertions(+)`; `backend/.venv/` gitignored). Python `3.13.5`, `fastapi 0.168.5`, `uvicorn 0.58.0`. `GET /health` returned `200` `{"status":"ok"}` via in-process ASGI check (**Task 4.1 is Completed**).
- **Carried-Forward Notes:** Live TCP loopback probe (`http://127.0.0.1:8019/health`) hit `WinError 10061` in the sandbox and still needs local verification outside the sandbox; `requirements.txt` remains unpinned (`fastapi`, `uvicorn`); PostgreSQL + `pgvector` + FTS stays **`Proposed`** pending **`OQ-03`** (`Open Question`, to be finalized before Task 4.3 database configuration).
- **Next Task:** **Phase 4 — Task 4.2: Backend modules and configuration structure** (**Not Started**).

---

## Phase 5: Authentication & User Management (Initial Status)

| Task | Description | Core Scope & Key Guardrails | Deliverable / Commit | Status |
| :--- | :--- | :--- | :---: | :--- |
| **Task 5.1** | Authentication & User Management Foundation | `backend/app/core/security.py` (stdlib `hashlib.scrypt` placeholder, token/session dataclasses, Bearer/CSRF/cookie extractors), `schemas/auth.py` + `schemas/__init__.py` (`44` → `48` exports, `ai_training_opt_in=False`, `leaderboard_opt_in=False`), `services/auth_service.py` stubs, `api/v1/auth.py` (`6` routes, `18` → `24` `/api/v1` paths / `25` total, `501 NOT_IMPLEMENTED` w/ `X-Request-ID`), mounted in `api/v1/router.py` | `b870c58` | **Completed** |
| **Task 5.2** | Smoke Test Count Sync & Auth Foundation Tests | Updated `backend/tests/test_api_and_schemas.py` (`24` `/api/v1` paths, `25` total OpenAPI paths, `48` `app.schemas.__all__` exports); added `backend/tests/test_auth_foundation.py` (`39 passed in 8.94s`) | `adb43ba` | **Completed** |

### Task 5.2 Closure & Follow-Up Notes
- **Task 5.2 (`adb43ba`, `adb43ba88bc5b64b744514909747db53fdd73016`, `2027-01-02`, pushed to `origin/master`):** Updated Phase 4 smoke test counts and added auth foundation unit/ASGI tests (`2 files changed, 285 insertions(+), 3 deletions(-)`): updated `backend/tests/test_api_and_schemas.py` (`18` → `24` `/api/v1` paths, `19` → `25` total OpenAPI paths, `44` → `48` `app.schemas.__all__` exports) and added `backend/tests/test_auth_foundation.py` covering `security.py` hashing/verification & malformed-hash rejections, Bearer/CSRF/refresh-cookie extraction, `SessionTokens` masked `__repr__`, `auth.py` schema validation & `False` consent defaults, and all 6 `/api/v1/auth/*` routes returning `501 NOT_IMPLEMENTED` w/ echoed/generated `X-Request-ID`. Verified **`39 passed in 8.94s`**. Task 5.1 tracking closure recorded in `3df1a01`. **Task 5.2 is Completed.**
- **Carried-Forward Notes:** All 6 `/api/v1/auth/*` routes remain `501 NOT_IMPLEMENTED` stubs (no real token signing, CSRF/Origin enforcement, `token_family_id` persistence, rate limiting, or password-hash storage yet); calling stub routes without `get_db` override or `DATABASE_URL` raises `RuntimeError`; `_asgi_request` is duplicated locally in `test_auth_foundation.py` (no shared `conftest.py` yet); no live DB, Alembic `upgrade`/`downgrade`, TCP loopback (`WinError 10061` in sandbox), or HTTP `422` ASGI check run; `pytest-9.2.0` remains in `backend/.venv/` only (not yet listed in `backend/requirements.txt` or a `requirements-dev.txt`); stdlib `hashlib.scrypt` is provisional pending **`OQ-02`** (**`Open Question`**); password length bounds (`8..128`) are provisional pending **`SEC-OQ-03`** (**`Open Question`**); Google OAuth start/callback and password-reset endpoints/schemas remain deferred pending `OQ-02` / `SEC-OQ-03`. Prior Phase 4 carry-forwards remain: `validate_youtube_url` host/scheme-only pending `OQ-04`; `QuestionCreate` option-count-only check; update/delete routes not mounted yet; regex email validation without `email-validator`; no ORM `from_attributes` round-trip run yet (**`OQ-03`** and **`OQ-08`** remain **`Open Question`**; PostgreSQL + `pgvector` + FTS remains **`Proposed`** w/ no locked `pgvector` dimension); offline `downgrade --sql` not executed; `uq_learning_events_user_client_id` / `uq_attempt_responses_attempt_question` allow multiple `NULL` keys; Phase 4–5/8/9 service-layer guards pending; `requirements.txt` unpinned; no `.env` loader yet.
- **Next Task:** **Phase 5 — Task 5.3 *(TBD unless explicitly confirmed)*** (**Not Started**).

### Task 5.1 Closure & Follow-Up Notes
- **Task 5.1 (`b870c58`, `b870c5811da00725d8ec0dbfa3f57b0e6b0871c4`, `2027-01-02`, pushed to `origin/master`):** Added the vendor-neutral authentication and user-management foundation inside `backend/app/` (`6 files changed, 399 insertions(+), 1 deletion(-)`): `backend/app/core/security.py`, `backend/app/schemas/auth.py`, `backend/app/schemas/__init__.py` (`44` → `48` exports), `backend/app/services/auth_service.py`, `backend/app/api/v1/auth.py` (`POST /register`, `POST /login`, `POST /refresh`, `POST /logout`, `POST /logout-all`, `GET /me`; `18` → `24` `/api/v1` paths, `25` total), and `backend/app/api/v1/router.py`. Verified `GET /health` `200` `{"status":"ok"}` and `SELF_CHECK: OK` via in-process ASGI. Task 4.9 tracking closure recorded in `eeff15e`. **Task 5.1 is Completed.**
- **Carried-Forward Notes:** All 6 `/api/v1/auth/*` endpoints remain `501 NOT_IMPLEMENTED` stubs (no real token signing, CSRF/Origin enforcement, `token_family_id` persistence, rate limiting, or password-hash storage yet); calling stub routes without overriding `get_db()` or setting `DATABASE_URL` raises `RuntimeError`; stdlib `hashlib.scrypt` is a provisional placeholder pending **`OQ-02`** (**`Open Question`**); password length bounds (`8..128`) are provisional pending **`SEC-OQ-03`** (**`Open Question`**); the 2 expected count-assertion failures in `backend/tests/test_api_and_schemas.py` (`18` → `24` v1 paths, `44` → `48` schema exports) were subsequently resolved in Task 5.2 (`adb43ba`, `39 passed in 8.94s`); Google OAuth start/callback and password-reset endpoints/schemas remain deferred pending `OQ-02` / `SEC-OQ-03`. Prior Phase 4 carry-forwards remain: `pytest-9.2.0` not in `requirements.txt`/dev requirements; `validate_youtube_url` host/scheme-only pending `OQ-04`; `QuestionCreate` option-count-only check; update/delete routes not mounted yet; regex email validation without `email-validator`; no live DB, Alembic `upgrade`/`downgrade`, ORM `from_attributes` round-trip, or TCP loopback check (`WinError 10061` in sandbox) run yet (**`OQ-03`** and **`OQ-08`** remain **`Open Question`**; PostgreSQL + `pgvector` + FTS remains **`Proposed`** w/ no locked `pgvector` dimension); offline `downgrade --sql` not executed; `uq_learning_events_user_client_id` / `uq_attempt_responses_attempt_question` allow multiple `NULL` keys; Phase 4–5/8/9 service-layer guards pending; `requirements.txt` unpinned; no `.env` loader yet.
- **Next Task:** **Phase 5 — Task 5.2 (`adb43ba`)** subsequently completed; **Task 5.3 *(TBD unless explicitly confirmed)*** is **Not Started**.

---

## Phases 6–14: Upcoming Phases (Pending Task Planning)

Detailed task breakdowns for Phases 6 through 14 have not yet been planned and remain **Not Started**. Per `MVP_SCOPE.md`, internal development across later phases may occur incrementally, but public Day-One launch is gated until all finalized MVP requirements are implemented, tested, secured, and verified.
