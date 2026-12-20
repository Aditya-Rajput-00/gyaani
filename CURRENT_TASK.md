# Current Task: Gyaani (ज्ञानी)

**Last Updated:** 2026-12-21
**Current Phase:** Phase 1 — Product Planning & Architecture

---

## Task 1.7 Closure

**Task 1.7 — Security, Privacy & Threat Model Design**

**Status:** **Completed**

- **Approved deliverable:** [SECURITY_PRIVACY_AND_THREAT_MODEL.md](file:///d:/Project/gyaani/SECURITY_PRIVACY_AND_THREAT_MODEL.md) (`v0.1.0`), reviewed and approved as a security/privacy **design and requirements document** (not proof of implementation or security certification).
- **Approved coverage:** 9 threat categories (**61 threat IDs**), **21 asset groups** (`AST-01`–`AST-21`), **9 trust boundaries** (`TB-01`–`TB-09`), the approved **8-step account-deletion purge sequence**, **10 downstream verification gates** (`GATE-AUTH-01`–`GATE-LOG-01`), and new open questions (`SEC-OQ-01`–`SEC-OQ-06`) alongside carried-forward upstream open questions.
- **Technology boundary:** Task 1.7 remains technology-neutral. Concrete database, vector/search, auth, AI/OCR/HWR, queue/broker, KMS, logging, CRDT/OT, and PDF/diagram choices remain deferred to Task 1.8.
- **Verified Git Details:**
  - **Branch:** `master`
  - **Remote:** `origin/master` (Push successful)
  - **Commit:** `b83939f` (`2026-12-21`)
  - **Commit Message:** `docs: approve Task 1.7 security, privacy and threat model and update tracking`
  - **Committed Scope:** 6 files changed, 643 insertions, 29 deletions

---

## Next Task (Not Started)

**Task 1.8 — Technology Stack & Package Versions** *(pending final definition)*

**Status:** **Not Started**. With Task 1.7 closed (`b83939f`), Task 1.8 is unblocked and ready to begin as the next task.

- **Deferred scope:** Evaluate and finalize concrete technology choices referenced across Tasks 1.4–1.7 (primary DB & local 8 GB RAM dev DB, vector/FTS engine, queue/Pub/Sub broker, auth provider/KDF, LLM/OCR/HWR vendors, CRDT/OT library, visual/PDF rendering engines, object storage, KMS, email, WAF/observability, secret scanning, and offline storage wrapper).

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

- `b83939f` — Task 1.7 (`SECURITY_PRIVACY_AND_THREAT_MODEL.md` `v0.1.0` + project tracking updates)
- `b6d715a` — Task 1.6 (`DATABASE_SCHEMA_AND_RELATIONSHIPS.md` `v0.1.2` + project tracking updates)
- `a7dbeff` — Task 1.5 (`FRONTEND_BACKEND_AI_COMMUNICATION.md` `v0.1.1` + project tracking docs)
- `75be863` — Task 1.4 (`SYSTEM_ARCHITECTURE.md` `v0.1.2`)
- `03a3857` — Task 1.3 (`MVP_SCOPE.md` `v0.1.4`)
- `f04407b` — Task 1.2 (`TARGET_USERS_AND_PROBLEMS.md`, initial approved version)
- `d3fa05d` — Task 1.1 (`PRD.md` `v0.2.0`)
