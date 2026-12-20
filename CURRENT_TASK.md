# Current Task: Gyaani (ज्ञानी)

**Last Updated:** 2026-12-16
**Current Phase:** Phase 1 — Product Planning & Architecture

---

## Task 1.6 Closure

**Task 1.6 — Database Schema and Relationships**

**Status:** **Approved — Awaiting Git Commit/Push** (not yet Completed)

- **Approved deliverable:** [DATABASE_SCHEMA_AND_RELATIONSHIPS.md](file:///d:/Project/gyaani/DATABASE_SCHEMA_AND_RELATIONSHIPS.md) (`v0.1.2`), independently reviewed and approved.
- **Approved policies:** Shared workspace contributions remain with the workspace; account-deletion attribution FKs use `ON DELETE SET NULL` and render as **“Deleted User”**; a sole-owner shared workspace must have ownership transferred or be deleted before account deletion. Account deletion follows the approved purge workflow and physically deletes the `USER` row. Approved logical refinements include canonical topic identity, strictly user-private canonical-topic mastery across workspaces, and lightweight flashcard revision history that preserves card IDs and revision schedules.
- **Technology boundary:** Task 1.6 remains technology-neutral. Database-engine/vendor and storage choices remain deferred to Task 1.8.
- **Remaining closure action:** Commit and push the approved schema and related project updates. Do not mark Task 1.6 Completed before that closure.

---

## Next Task (Not Started)

**Task 1.7 — Security, Privacy & Threat Model Design**

**Status:** **Not Started**. Task 1.7 must not begin until Task 1.6 is fully closed.

- **Planned deliverable:** `SECURITY_PRIVACY_AND_THREAT_MODEL.md` (not yet created).
- **Scope:** Design and requirements for security/privacy purpose and boundaries; assets; trust boundaries and attack surfaces; threat scenarios and impacts for authentication/session security, authorization/workspace isolation, roles/collaboration, uploads/file processing, AI/prompt injection/private-data leakage, personal data and AI memory, account deletion/retention, API abuse/denial of service, and external integrations/OAuth; proposed mitigations and requirements; privacy/data handling; security logging, monitoring and incidents; dependencies on approved architecture, communication contracts and schema; measurable acceptance criteria; exclusions and deferred decisions.
- **Acceptance criteria:** All listed threat areas and required document sections are covered; scenarios link to impacts and mitigations; approved existing requirements, proposed controls requiring later approval, and open questions are distinctly labeled; content is consistent with approved sources and respects deferred technology choices; measurable acceptance criteria are stated; no implementation or security assurance is claimed.

The document content is deferred until Task 1.6 is fully closed; Task 1.7 remains a planned deliverable, not work in progress.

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

- `a7dbeff` — Task 1.5 (`FRONTEND_BACKEND_AI_COMMUNICATION.md` `v0.1.1` + project tracking docs)
- `75be863` — Task 1.4 (`SYSTEM_ARCHITECTURE.md` `v0.1.2`)
- `03a3857` — Task 1.3 (`MVP_SCOPE.md` `v0.1.4`)
- `f04407b` — Task 1.2 (`TARGET_USERS_AND_PROBLEMS.md`, initial approved version)
- `d3fa05d` — Task 1.1 (`PRD.md` `v0.2.0`)
