# Project Roadmap: Gyaani (ज्ञानी)

**Tagline:** *Learn Smarter. Remember Better.*
**Last Updated:** 2026-12-20
**Current Phase:** Phase 1 — Product Planning & Architecture
**Overall Phase 1 Progress:** 6/10 tasks Completed; 1/10 approved and awaiting commit/push; 3/10 tasks Not Started (Tasks 1.8–1.10)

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
| **Phase 1** | Product Planning & Architecture | **In Progress** | 6/10 Completed; 1/10 approved and awaiting commit/push; 3/10 Not Started (Tasks 1.8–1.10) |
| **Phase 2** | UI/UX & Design System | **Not Started** | Pending Phase 1 completion |
| **Phase 3** | Project Foundation & Frontend | **Not Started** | Pending Phase 1 & Phase 2 |
| **Phase 4** | Backend & Database | **Not Started** | Pending Phase 1 |
| **Phase 5** | Authentication & User Management | **Not Started** | Pending planning & foundation |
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
| **Task 1.7** | Security, Privacy & Threat Model Design | [SECURITY_PRIVACY_AND_THREAT_MODEL.md](file:///d:/Project/gyaani/SECURITY_PRIVACY_AND_THREAT_MODEL.md) (`v0.1.0`) | — | **Approved — Awaiting Commit/Push** |
| **Task 1.8** | Pending definition *(technology choices noted in architecture docs as deferred to Task 1.8)* | — | — | **Not Started** |
| **Task 1.9** | Pending definition | — | — | **Not Started** |
| **Task 1.10** | Pending definition | — | — | **Not Started** |

### Task 1.7 Approval and Closure Status

The technology-neutral security, privacy, and threat model design ([SECURITY_PRIVACY_AND_THREAT_MODEL.md](file:///d:/Project/gyaani/SECURITY_PRIVACY_AND_THREAT_MODEL.md), `v0.1.0`) has been reviewed and approved as a **design and requirements document** (not proof of implementation or security certification):
- Covers **9 threat areas** (**61 threat IDs**), **21 asset groups** (`AST-01`–`AST-21`), and **9 trust boundaries** (`TB-01`–`TB-09`).
- Captures the approved **8-step account-deletion purge sequence** (physical `USER` row deletion, no terminal tombstone, `"Deleted User"` attribution via `ON DELETE SET NULL`, and sole-owner transfer-or-delete pre-gate).
- Defines **10 downstream verification gates** (`GATE-AUTH-01`–`GATE-LOG-01`) for Phases 4–12 and Build Stage E, and records new open questions (`SEC-OQ-01`–`SEC-OQ-06`) alongside carried-forward upstream open questions.
- Remains strictly technology-neutral, with concrete vendor, engine, and library choices deferred to **Task 1.8**.

The task remains **Approved — Awaiting Commit/Push**. It is not marked **Completed** until final Git closure is done; **Task 1.8** remains **Not Started** until Task 1.7 is fully closed.

### Task 1.6 Approval and Closure Status

The technology-neutral logical schema (`DATABASE_SCHEMA_AND_RELATIONSHIPS.md`, `v0.1.2`) has passed independent technical review and is approved, including the following policies:
- Shared workspace contributions belong to the workspace. On account deletion, shared attribution references use `ON DELETE SET NULL` and display as **“Deleted User”**; a sole owner must transfer ownership or delete the shared workspace before account deletion can proceed.
- Account deletion purges the approved personal data through the deletion workflow and physically deletes the `USER` row after the purge; it does not retain a terminal user tombstone.
- Canonical topic identity and private canonical topic mastery support personal cross-workspace aggregation without revealing another workspace's existence, materials, or scores. Lightweight flashcard revisions preserve stable card identity and revision schedules.

The task and its tracking updates were committed and pushed to `origin/master` (`b6d715a`, `2026-12-20`). Task 1.6 is **Completed**.

### Task 1.7 Definition (Baseline Scope & Acceptance Criteria)

**Task 1.7 — Security, Privacy & Threat Model Design** (`SECURITY_PRIVACY_AND_THREAT_MODEL.md`, `v0.1.0`) is now **Approved — Awaiting Commit/Push** against the baseline scope below:

- **Deliverable:** [SECURITY_PRIVACY_AND_THREAT_MODEL.md](file:///d:/Project/gyaani/SECURITY_PRIVACY_AND_THREAT_MODEL.md) (`v0.1.0`, approved; awaiting commit/push).
- **Scope:** A design and requirements document covering purpose and boundaries; protected assets; trust boundaries and attack surfaces; threats and scenarios for authentication/session security, authorization/workspace isolation, roles and collaboration, uploaded files and processing, AI/prompt injection/private-data leakage, personal data and memory, deletion/retention, API abuse and denial of service, and external integrations/OAuth; impacts; proposed mitigations and security requirements; privacy/data-handling requirements; logging, monitoring and incident considerations; dependencies on approved architecture, communication contracts and schema; deliverables, measurable acceptance criteria, exclusions, and deferred decisions.
- **Acceptance criteria:** The document covers each listed threat area and required section; connects scenarios to impacts and mitigations; clearly labels approved existing requirements, proposed controls requiring later approval, and open questions; remains consistent with approved source documents and technology-neutral where choices are deferred; defines measurable acceptance criteria; and makes no claim that controls are implemented or that the system is already secure.

### Task 1.5 Closure Checklist
- [x] `FRONTEND_BACKEND_AI_COMMUNICATION.md` (`v0.1.1`) reviewed and approved
- [x] Core project tracking documents (`PROJECT_ROADMAP.md`, `PROJECT_CONTEXT.md`, `CURRENT_TASK.md`, `CHANGELOG.md`, `DECISIONS.md`) consolidated
- [x] Independent verification of project control documents
- [x] Git commit and push to `origin/master` (`a7dbeff`)

---

## Phases 2–14: Upcoming Phases (Pending Task Planning)

Detailed task breakdowns for Phases 2 through 14 have not yet been planned and remain **Not Started**. Per `MVP_SCOPE.md`, internal development across later phases may occur incrementally, but public Day-One launch is gated until all finalized MVP requirements are implemented, tested, secured, and verified.
