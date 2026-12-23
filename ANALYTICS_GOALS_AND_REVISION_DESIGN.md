# Analytics, Goals & Revision Design: Gyaani (ज्ञानी)

**Tagline:** *Learn Smarter. Remember Better.*

---

## 1. Document Metadata, Purpose, Scope Boundaries & Taxonomy

| Attribute | Value |
| :--- | :--- |
| **Product Name** | Gyaani (ज्ञानी) |
| **Document Title** | Learning Analytics, Preparation Score, Study Goals, Adaptive Planner / Google Calendar, Revision Queue & Calm Gamification Design — Phase 2, Task 2.9 |
| **Roadmap Phase** | Phase 2: UI/UX & Design System (14-Phase Project Roadmap) |
| **Version** | `v0.1.0` — Approved — Awaiting Git Commit/Push |
| **Status** | Approved — Awaiting Git Commit/Push (not yet Completed) |
| **Last Updated** | 2026-12-23 |
| **Upstream Baseline** | Phase 1 Completed (`daa3ea8`, closure `1d27d42`); Task 2.1 (`0739a00`, closure `9db06eb`); Task 2.2 (`731fc46`, closure `41013ad`); Task 2.3 (`49c31e7`, closure `a896b1b`); Task 2.4 (`72c17f0`, closure `8def64a`); Task 2.5 (`1f1d580`, closure `06111e0`); Task 2.6 (`3392a98`, closure `2d5b2dd`); Task 2.7 (`c25d5b0`, closure `f97240a`); Task 2.8 (`QUIZ_FLASHCARD_AND_ASK_AI_DESIGN.md` `v0.1.0`, `879ecca`, closure `f42ee22`) |
| **Next Sequential Tasks** | Phase 2, Tasks 2.10–2.11 — Remaining UI/UX screens, Settings / Memory Inspector, responsive audit & Phase 2 sign-off *(Not Started)* |

### 1.1 Document Purpose

This specification defines the **desktop and mobile ASCII wireframes, interaction flows, privacy/honesty boundaries, state matrices, semantic token mapping, reusable component mapping, and accessibility rules** for Gyaani's continuity and insight surfaces:
1. **Learning Analytics & Preparation Score** (`/analytics` — strictly private `Self` readiness score, cross-workspace `CANONICAL_TOPIC_MASTERY` privacy boundary, quiz history w/ provenance filters, active study-time trends, coverage indicators, and color-blind-safe charts + accessible data-table fallbacks)
2. **Study Goals, Adaptive Planner & Google Calendar** (`/planner` — multi-goal creation & tracking, `Flexible`/`Balanced`/`Intensive` adaptive planner, explicit conflict detection & student approval flow before rescheduling, and two-way Google Calendar sync panel w/ safe-sync note, `Disconnect`, and offline honesty)
3. **Revision Queue Overview & Calm Gamification** (`/revision` queue view + reminder preferences — unified due-today/upcoming/overdue queue linking into Task 2.8's Flip-Card review session, `Manual` vs. `AI-Recommended` priority badges, calm reminder settings, and opt-in/hideable Streak, Daily Goal & Leaderboard card)

All three surfaces plug directly inside the **Task 2.6 persistent Global App Navigation Shell** (`DASHBOARD_AND_NAVIGATION_DESIGN.md` `v0.1.0`) and link seamlessly into Task 2.8's active-recall session (`/revision`) and `/practice`.

### 1.2 Explicit Scope Boundaries & Disclaimers

> [!WARNING]
> **Documentation-Only Analytics, Planner & Revision Spec — Not Code, Assets, or Locked Formulas:**
> 1. **No Implementation Code:** Contains **no** React/TSX, HTML, CSS, Tailwind configuration, JSON token exports, or chart-library code (implementation belongs in **Phase 3**).
> 2. **No Generated Visual Assets:** Contains **no** SVG charts, icons, calendar graphics, or screenshots. Layouts use ASCII structural wireframes only.
> 3. **No Locked Formulas, Thresholds, or Algorithms:** **Preparation Score** weighting & minimum assessment threshold (`TU-OQ-03` / `OQ-07` / `MVP-UNR-09`), **SM-2 vs. FSRS** algorithm & intervals (`OQ-08` / `MVP-UNR-09`), **active study-time idle timeout** (`TU-OQ-02`), **burnout-safe missed-goal adjustment rules** (`TU-OQ-08`), **anti-guessing XP scoring** (`MVP-UNR-09`), and **material-deletion impact on historical analytics** (`OQ-14`) remain **`Open Question`** items.
> 4. **No Silent Resolution of Open Questions:** Unresolved items (`TU-OQ-02`, `TU-OQ-03`, `TU-OQ-07`, `TU-OQ-08`, `TU-OQ-09`, `TU-OQ-10`, `OQ-07`, `OQ-08`, `OQ-10`, `OQ-14`, `MVP-UNR-08`, `MVP-UNR-09`) are preserved verbatim in Section 8.
> 5. **Not Accessibility or Privacy Certification:** Contrast, `MEM-004` isolation, deterministic scoring, calendar safeguards, and keyboard/ARIA rules reflect approved contracts; live QA occurs in **Phases 3–12**.

### 1.3 Decision Classification Taxonomy

| Tag | Meaning |
| :--- | :--- |
| **`Approved`** | Privacy boundary, deterministic rule, conflict-approval flow, calendar safeguard, calm gamification rule, or accessibility requirement finalized in Phase 1 or Tasks 2.1–2.8. |
| **`Proposed`** | Recommended screen layout, chart-table toggle, calendar panel layout, or draft microcopy awaiting Task 2.9 approval. |
| **`Open Question`** | Unresolved formula, threshold, algorithm, idle timeout, goal granularity, localization, or deletion-analytics decision preserved verbatim without invented answers. |
| **`Deferred`** | Assigned to Tasks 2.10–2.11, Phase 3 assets/code, Phases 9–11 backend engines, or Phases 3–12 live QA. |
| **`Assumption`** | Unvalidated premise about cohort analytics usage, goal preferences, or planning cadence (`TU-OQ-10`). |

---

## 2. Learning Analytics & Preparation Score (`/analytics`)

*(Renders inside Task 2.6 persistent Global App Navigation Shell. **Strictly private (`Self` only — `MEM-004`):** none of these metrics, topic weaknesses, or canonical cross-workspace rollups are ever exposed to shared workspace peers or Group AI.)*

### 2.1 Desktop Wireframe (`>= bp.lg`, 12-Col Grid, Max `1280px–1440px`)

```text
+-----------------------------------------------------------------------------+
| Learning Analytics            [Scope: Overall v] [Range: 30d v] [TableView] |
| [Lock] Private to you — Never shared with workspaces or Group AI (MEM-004). |
|-----------------------------------------------------------------------------+
| (a) PREPARATION SCORE (12 col — APR-001 to APR-003, strictly deterministic) |
| +-------------------------------------------------------------------------+ |
| |  STATE A (Default when readiness_state = 'insufficient_data'):          | |
| |  [Dash Icon]  Not enough data yet   (neutral state — NEVER 0% or red!)  | |
| |  Complete more quizzes/practice to unlock. [Start Practice ->]          | |
| |                                                                         | |
| |  STATE B (When readiness_state = 'computed', TU-OQ-03 / OQ-07 open):    | |
| |  [ 74% ]  (tabular-nums)  Basis: 42 recorded items  [How calculated? v] | |
| |  Disclaimer: "Reflects recorded practice on your materials only — NOT a | |
| |               guarantee of exam ranks, cutoffs, or results." (APR-002)  | |
| +-------------------------------------------------------------------------+ |
|-----------------------------------------------------------------------------+
| (b) TOPIC MASTERY & WEAK AREAS (7 col) | (c) STUDY-TIME TRENDS (5 col)      |
| +------------------------------------+ | +--------------------------------+ |
| | Filter: [This WS | All Canonical*] | | | Active Time (daily/weekly)     | |
| | *Cross-WS canonical rollup is 100% | | | [Bar chart w/ direct labels +  | |
| |  private — peers can't see WS refs.| | |  hatch/solid patterns]         | |
| | • Gauss's Law   [====   ] 48% Weak | | | Completed: 12 • Int.: 3        | |
| | • Snell's Law   [=======] 82% Good | | | [View as Table] [Timer Report] | |
| | • Eigenvalues   [===    ] 41% Weak | | | *Idle timeout open (TU-OQ-02). | |
| | [Practice Weak Topic ->]           | | +--------------------------------+ |
| +------------------------------------+ +----------------------------------+ |
|-----------------------------------------------------------------------------+
| (d) QUIZ & ASSESSMENT HISTORY (12 col)                                      |
| Provenance: [All] [Verified PYQ] [AI-Generated] [Student-Created] (MVP-052) |
| +-------------------------------------------------------------------------+ |
| | Assessment           | Source       | Date       | Score   | Accuracy   | |
| | JEE Main 2024 Set 1  | Verified PYQ | 2026-12-20 | 14 / 20 | 70.0%      | |
| | Optics Ch. 2 Drill   | AI-Generated | 2026-12-22 |  8 / 10 | 80.0%      | |
| | My Formula Sheet Qs  | Student-Cr.  | 2026-12-23 |  5 /  5 | 100.0%     | |
| +-------------------------------------------------------------------------+ |
| Showing 3 of 18 attempts    [Prev] [1] [2] [Next]  •  [Retry Incorrect]     |
|-----------------------------------------------------------------------------+
| (e) SYLLABUS COVERAGE & READINESS INDICATORS (12 col — Color-blind-safe)    |
| [Chart | Accessible Table]  Solid/dashed lines + circle/square markers +    |
| direct % labels. Note: "Coverage reflects completed Gyaani items only;      |
| unassessed topics appear neutral, not zero mastery."                        |
+-----------------------------------------------------------------------------+
```

### 2.2 Mobile Wireframe (`bp.xs`, `320px–639px`, Single-Column Stack)

```text
+-----------------------------------+
| Learning Analytics                |
| [Lock] Private to you (MEM-004)   |
| [Scope: Overall v] [Range: 30d v] |
|-----------------------------------|
| +-------------------------------+ |
| | (a) Preparation Score         | |
| | [Dash] Not enough data yet    | |
| | (or 74% • "Practice only...") | |
| | [How calculated? v]           | |
| +-------------------------------+ |
| +-------------------------------+ |
| | (b) Topic Mastery             | |
| | [This WS | Canonical (priv.)] | |
| | • Gauss's Law   48% [Weak]    | |
| | • Snell's Law   82% [Good]    | |
| | [View Full Table]             | |
| +-------------------------------+ |
| +-------------------------------+ |
| | (c) Study Time (tabular-nums) | |
| | 6h 20m • 12 done / 3 int.     | |
| | [Chart <-> Table]             | |
| +-------------------------------+ |
| +-------------------------------+ |
| | (d) Assessment History        | |
| | Filter: [All v] (PYQ/AI/Stud.)| |
| | • Optics Ch.2 • AI • 8/10     | |
| | [Load More]                   | |
| +-------------------------------+ |
+-----------------------------------+
```

### 2.3 Analytics Privacy, Provenance & Honesty Rules

| Element | Rule & Schema Alignment | Open Item / Guardrail | Tag |
| :--- | :--- | :--- | :--- |
| **Preparation Score (`PREPARATION_SNAPSHOT`)** | Strictly deterministic (`AIR-007`, `APR-001`) — never AI-estimated. Enforces neutral **`"Not enough data yet"`** state (`state.insufficient.*`, dash icon) when `readiness_state = 'insufficient_data'` (`score_value IS NULL`) — **never** `0%` or red warning. Active numeric score pairs with **`"How calculated?"`** disclosure popover + persistent **no-exam-rank/cutoff-guarantee disclaimer** (`APR-002`). | Exact weighting formula & min assessment threshold remain open under **`TU-OQ-03` / `OQ-07` / `MVP-UNR-09`**. | `Approved` *(rules)* / `Open Question` *(`TU-OQ-03`/`OQ-07`)* |
| **Topic Mastery & Cross-Workspace Privacy** | Supports workspace-scoped **`TOPIC_MASTERY`** and personal cross-workspace **`CANONICAL_TOPIC_MASTERY`** rollups. Peers, workspace Owners/Editors, and Group AI **cannot discover** a student's other workspaces, private materials, or canonical scores (`MEM-004`). | Material-deletion impact on historical aggregate analytics stays open under **`OQ-14`**. | `Approved` *(`MEM-004`)* / `Open Question` *(`OQ-14`)* |
| **Quiz History & Provenance Filters** | Displays `EXAM_ATTEMPT` history (strictly private `Self`) with **`Verified PYQ`** / **`AI-Generated`** / **`Student-Created`** filter pills (`MVP-052`, color + icon + text). Retains `quiz_title_snapshot` if source quiz/workspace is later deleted. | Explicit pagination / `Load More` (no trap infinite scroll). | `Approved` |
| **Active Study-Time Trends** | Summarizes `STUDY_TIMER_SESSION` durations (`tabular-nums`), completed vs. interrupted counts (`MVP-030`, `044`), and link to manual time correction audit (`TIMER_CORRECTION_AUDIT`). | Exact idle-timeout / active-time measurement rule remains open under **`TU-OQ-02`**. | `Approved` *(tracking)* / `Open Question` *(`TU-OQ-02`)* |
| **Charts + Data-Table Fallback** | Every chart (trend line, bar, coverage strip) uses **color-blind-safe encoding** (solid/dashed/dotted strokes, marker shapes, hatching, direct value labels) + **one-click accessible `Chart | Data Table` toggle** (`<table>` w/ `<thead>`, `<th scope>`, keyboard scroll wrapper). | Zero color-only legends (`WCAG 1.4.1`). | `Approved` |

---

## 3. Study Goals, Adaptive Planner & Google Calendar (`/planner`)

*(Renders inside Task 2.6 persistent Global App Navigation Shell — sidebar highlights **`Planner & Goals`**.)*

### 3.1 Desktop Wireframe (`>= bp.lg`, 12-Col Grid)

```text
+-----------------------------------------------------------------------------+
| Study Goals & Adaptive Planner     [+ New Goal] [Style: Balanced v] [Sync]  |
|-----------------------------------------------------------------------------+
| [!] CONFLICT DETECTED — ACTION REQUIRED (MVP-043 — never auto-overwrites!)  |
|   "Physics Revision (Thu 18:00) overlaps your JEE Mock block + exceeds      |
|    Balanced weekly cap. Review proposed adjustment before applying."        |
|   [ Review & Edit Proposal ]                         [ Keep My Schedule ]   |
|-----------------------------------------------------------------------------+
| (a) ACTIVE GOALS (5 col — MVP-026)     | (b) ADAPTIVE SCHEDULE (7 col)      |
| +------------------------------------+ | [Week | Day]  < Dec 21–27, 2026 >  |
| | Goal 1: Optics & Waves Exam Prep   | | • Mon 18:00–19:00 [Study] Optics   |
| | Style: Balanced • Due: 2027-01-15  | |   Goal 1 • Planned  [Edit] [Done]  |
| | [======>        ] 45% (2/4 miles.) | | • Tue 19:00–19:30 [Revise] Flux    |
| | • [v] Ch. 1 Notes  • [ ] Ch. 2 Qs  | |   Synced w/ Google Cal [Cal Icon]  |
| | [Edit] [Pause] [Milestones v]      | | • Thu 18:00–19:00 [!] Conflict     |
| +------------------------------------+ |   2 blocks overlap • Awaiting you  |
| | Goal 2: Daily 20 Flashcards        | | • Sun 09:00–12:00 [Exam] JEE Mock  |
| | Style: Flexible • Daily target     | |   (UTC + Asia/Kolkata stored)      |
| | *Initial goal types open: TU-OQ-08 | |                                    |
| +------------------------------------+ | [ + Add Study Block ]              |
|-----------------------------------------------------------------------------+
| (c) GOOGLE CALENDAR TWO-WAY SYNC PANEL (12 col — MVP-028, SYS-ARCH I.1)     |
| Status: [Check] Connected (student@example.com)  •  Last sync: 4m ago       |
| Synced types: [x] Study sessions  [x] Revisions  [x] Exam dates [x] Deadl.  |
| Safe-sync note: Uses idempotent sync keys (calendar_connection_id,          |
| idempotency_key) & etag/local_version checks — conflicts ask you first.     |
| [ Sync Now ]                                   [ Disconnect Calendar ]      |
| *(Offline: "Sync paused while offline — changes queue safely until online.")|
+-----------------------------------------------------------------------------+
```

### 3.2 Conflict-Approval & Disconnect Modals (Keyboard & Safety First)

```text
+-----------------------------------------------------------------------+
| Review Proposed Schedule Change (MVP-043)                         [X] |
| Conflict: Thu 18:00 Physics Revision overlaps JEE Mock (17:30–20:30). |
|                                                                       |
|  BEFORE (Your Block)             PROPOSED (Editable before saving)    |
|  Thu 18:00–19:00 Physics Rev. -> Fri 17:00–18:00 Physics Rev. [Edit]  |
|                                                                       |
|  [ Reject / Keep Mine ]*    [ Edit & Approve ]    [ Approve Change ]  |
|  (*Secondary default focus; NO silent overwrite of student blocks!)   |
+-----------------------------------------------------------------------+
```

- **Disconnect Google Calendar Confirmation Dialog:** Focus-trapped modal with explicit impact summary (*"Stops two-way sync and revokes stored OAuth tokens immediately; existing events already on Google Calendar won't be silently deleted unless you remove them there."*), placing **default focus on secondary `Cancel`**, paired with destructive **`Disconnect`**.

### 3.3 Mobile Wireframe (`bp.xs`, `320px–639px`)

```text
+-----------------------------------+
| Planner & Goals    [+ New Goal]   |
| [!] 1 conflict  [Review Proposal] |
|-----------------------------------|
| Tabs: [Goals*] [Schedule] [Sync]  | <- Prevents cramped 3-way stack
|-----------------------------------|
| +-------------------------------+ |
| | Optics & Waves • Balanced     | |
| | Due 2027-01-15 • 2/4 miles.   | |
| | [======>        ] 45%         | |
| | [Edit] [Pause]                | |
| +-------------------------------+ |
| (Schedule tab: vertical day list  |
|  w/ UTC+local timezone cue)       |
| (Sync tab: status, event-type     |
|  checkboxes, Sync Now, Disconnect)|
+-----------------------------------+
```

### 3.4 Goals, Planner & Calendar Safeguards

- **Multi-Goal & Styles (`Approved` — `MVP-026`):** Supports multiple simultaneous **`LEARNING_GOAL`** records (`Flexible` / `Balanced` / `Intensive`), each with target date, **`GOAL_MILESTONE`** checklist, progress bar (`tabular-nums`), and revision recommendations. Initial goal-type granularity and burnout-safe missed-goal adjustment rules remain **`Open Question` `TU-OQ-08`**.
- **Conflict Detection & Mandatory Student Approval (`Approved` — `MVP-043`):** Workload/time overlaps create **`PLAN_ADJUSTMENT_PROPOSAL`** (`pending_approval`) banners/modals showing clear `Before -> Proposed` diff. Students can **`Approve`**, **`Edit & Approve`**, or **`Reject / Keep Mine`** — Gyaani **never** silently overwrites a student's manual schedule block.
- **Two-Way Google Calendar Sync (`Approved` — `MVP-028`, `SYS-ARCH` I.1):** Displays connection status (`active` / `paused` / `revoked` / disconnected), connected email, last-sync timestamp, explicit student-selected event types (`study_session`, `revision_schedule`, `exam_date`, `deadline`), UTC + IANA timezone note, **`(calendar_connection_id, idempotency_key)`** duplicate-safe sync notice + `etag`/`local_version` conflict protection, **`Sync Now`**, and **`Disconnect`** button. Offline mode disables `Sync Now` with explanatory tooltip (`MVP-047`).

---

## 4. Revision Queue Overview & Calm Gamification (`/revision` Queue + Reminders)

*(Connects directly into Task 2.8's active Flip-Card review view on `/revision` — reusing the Task 2.6 persistent shell.)*

### 4.1 Desktop Wireframe (`>= bp.lg`, 12-Col Grid)

```text
+-----------------------------------------------------------------------------+
| Revision Queue                     [Start Due Review (10) ->] [Reminders v] |
|-----------------------------------------------------------------------------+
| LEFT: UNIFIED REVISION QUEUE (8 col)   | RIGHT: REMINDERS & HABITS (4 col)  |
| Tabs: [Due Today (10)*] [Upcoming (14)]| (c) REMINDER PREFERENCES (MVP-045) |
|       [Overdue (3)]                    | +--------------------------------+ |
|                                        | | Baseline channel: [In-app*]    | |
| • Electrostatics — 6 cards [Offline]   | |   [ ] Email* (open: OQ-08)     | |
|   [Manual]  Due today                  | | Cadence: [Daily | Weekly | Cus]| |
|   [Review ->]  (opens Task 2.8 flip)   | | [Pause reminders] [Mute WS v]  | |
|                                        | +--------------------------------+ |
| • Gauss's Law — 4 cards    [Offline]   |                                    |
|   [AI-Recommended]  Due today          | (d) STREAK, GOALS & RANK [Hide]    |
|   Why? "2 missed quiz Qs + overdue     | +--------------------------------+ |
|    interval" (tooltip/inline row)      | | Daily Goal: 3 / 5  [====>    ] | |
|   [Review ->]                          | | Streak: 4 days (calm, no panic)| |
|                                        | | XP: 240  •  Badges: 2 earned   | |
| • Linear Algebra — 3 cards [Online*]   | |  *Anti-guessing XP: MVP-UNR-09 | |
|   [AI-Recommended]  Overdue (2 days)   | |                                | |
|   Why? "Low recall on last review"     | | Leaderboard (opt-in, OFF def.):| |
|   [Review ->] [Snooze / Override]      | | ( ) Show me on group/public    | |
|                                        | |     rankings (hide anytime)    | |
| *(SM-2 vs. FSRS open: OQ-08/MVP-UNR-09)| | [Zero panic/guilt messaging]   | |
+----------------------------------------+ +--------------------------------+ |
```

### 4.2 Mobile Wireframe (`bp.xs`, `320px–639px`)

```text
+-----------------------------------+
| Revision Queue   [Reminders]      |
| [   Start Due Review (10) ->    ] |
|-----------------------------------|
| Tabs: [Due (10)*][Soon][Over (3)] |
|-----------------------------------|
| +-------------------------------+ |
| | Electrostatics • 6  [Offline] | |
| | [Manual]            [Review]  | |
| +-------------------------------+ |
| +-------------------------------+ |
| | Gauss's Law • 4     [Offline] | |
| | [AI-Rec.] Why: 2 missed Qs    | |
| | [Review ->]                   | |
| +-------------------------------+ |
| +-------------------------------+ |
| | Calm Habits [Hide]            | |
| | Goal 3/5 • 4d streak • 240 XP | |
| | Leaderboard: Hidden (opt-in)  | |
| +-------------------------------+ |
+-----------------------------------+
```

### 4.3 Queue, Reminder & Calm Gamification Rules

- **Unified Due / Upcoming / Overdue Queue (`Approved` — `MVP-023`):** Groups cards/topics cleanly across `Due Today`, `Upcoming`, and `Overdue`, launching directly into **Task 2.8's Flip-Card session** (`QUIZ_FLASHCARD_AND_ASK_AI_DESIGN.md`). Students may override or skip any **`AI-Recommended`** item freely.
- **`Manual` vs. `AI-Recommended` + `"Why this is recommended"` (`Approved` / `Proposed`):** Distinct icon+text priority badges (`MVP-023`) paired with a calm 1-line deterministic rationale (*e.g., `"2 missed quiz Qs"` / `"Low recall on last review"`*) — zero invented AI claims.
- **Calm Reminder Preferences (`Approved` — `MVP-027`, `045` / `Open Question` `OQ-08`):** Controls read/unread, daily/weekly/custom cadence, **`Pause`** & **`Disable`**, and workspace/conversation muting (`REMINDER_RULE`, `NOTIFICATION_PREFERENCE`). Baseline channel scope (**in-app only vs. opt-in email**) remains **`Open Question` `OQ-08`**.
- **Calm Opt-In & Hideable Gamification (`Approved` — `MVP-031`, `046`, `MEM-004`):** Displays daily goal progress, understated streak, XP, earned badges/milestones, and optional individual/group leaderboard (`leaderboard_opt_in = false` by default!). Public/group rankings **never** leak private memory, weak topics, or Preparation Scores. **Zero** pulsing flames, *"STREAK IN DANGER!"* banners, or guilt copy. Anti-guessing XP rules remain **`Open Question` `MVP-UNR-09`**.

---

## 5. Key States (ASCII & Matrix)

### 5.1 First-Run Empty / Insufficient Data State

```text
+-----------------------------------------------------------------------------+
|  [Neutral Dash / Compass Icon]                                              |
|  Not enough practice data yet                                               |
|  Complete a quiz or review a few flashcards to unlock topic insights,       |
|  revision suggestions, and goal progress. (Nothing here is "0%" or failed.) |
|  [ Start Practice Quiz ]    [ Create First Goal ]    [ Browse Revisions ]   |
+-----------------------------------------------------------------------------+
```

### 5.2 Loading Skeleton State

- Shape-matched `surface.subtle` placeholders matching exact heights of Preparation Score card, chart containers, goal rows, and queue cards (`CLS`-safe).
- Gentle opacity pulse when motion allowed; **static flat blocks** under `prefers-reduced-motion: reduce`; `aria-hidden="true"` paired with single `role="status"` (*"Loading analytics and goals…"*).

### 5.3 Offline / Pending Sync State (`MVP-029`, `MVP-047`)

| Surface | Allowed Offline | Disabled Offline *(with Explanatory Tooltip)* |
| :--- | :--- | :--- |
| **`/revision` Queue** | Browse cached decks/queue (`[Offline]` badge), launch Task 2.8 Flip-Card session; ratings queue locally via UUIDv4 **`client_event_id`** for safe reconnect sync. | Generating new AI flashcards; live sync of non-cached decks. |
| **`/analytics`** | Read last cached snapshot labeled with *"Last updated [timestamp] — offline copy"*. | Live Preparation Score recompute; pulling new server assessment history. |
| **`/planner`** | View locally cached goals and scheduled study blocks. | Live **Google Calendar Sync** (`Sync Now`), AI conflict-proposal generation, server-confirmed schedule approval. |

### 5.4 Unexpected Error State

- Inline `state.error.*` card scoped **strictly** to the failing widget/panel (e.g., if Google Calendar API fails, Goals and Revision Queue remain fully usable!): plain-language message + **`Retry`** button + expandable monospace **`request_id`** (`type.code`) — zero stack traces or OAuth token leaks.

---

## 6. Token & Component Mapping Table

All mappings strictly use **Task 2.2 semantic tokens** (`DESIGN_SYSTEM_TOKENS_AND_RULES.md` `v0.1.0`) and **Task 2.3 reusable components** (`UI_COMPONENTS_AND_INTERACTION_PATTERNS.md` `v0.1.0`) — **zero duplicated raw hex tables** for guaranteed **Light**, **Dark**, **Light HC**, and **Dark HC** parity.

| Surface / Element | Task 2.2 Semantic Tokens Used | Task 2.3 Reusable Components Used | Key Rules |
| :--- | :--- | :--- | :--- |
| **Preparation Score Card (`/analytics`)** | `surface.card`, `state.insufficient.*` (`"Not enough data yet"`), `border.subtle`, `text.primary`, `text.secondary`, `text.muted`, `type.h1` (`tabular-nums`), `type.caption`, `radius.lg`, `elevation.1`, `space.3`–`space.6` | **Preparation Score Display**, **Popover** (`"How calculated?"`), **Buttons** (`Start Practice`) | **Never** `0%`/red below threshold; persistent no-guarantee disclaimer (`APR-002`); private `Self` only. |
| **Topic Mastery, Charts & Data Tables** | `surface.card`, `surface.subtle`, `border.subtle`, `border.default`, `state.warning.*`, `state.success.*`, `state.info.*`, `type.h3`, `type.body.sm`, `type.badge`, `radius.md`–`radius.lg`, `space.2`–`space.5` | **Study Card**, **Segmented Control** (`This WS | Canonical`, `Chart | Table`), **Visual Format Container** (color-blind-safe charts), **Accessible Data Table**, **Pagination** | `CANONICAL_TOPIC_MASTERY` private; solid/dashed + shape + direct labels; keyboard scroll wrapper. |
| **Quiz History Table & Filters** | `surface.card`, `surface.subtle`, `state.info.*` (`Verified PYQ`), `state.success.*` (`Student-Created`), `border.default`, `type.body.sm`, `type.badge`, `radius.sm`–`radius.lg` | **Provenance Badges** (3 distinct), **Select / Filter Chips**, **Pagination / Load More**, **Buttons** (`Retry Incorrect`) | `MVP-052` provenance separation; `quiz_title_snapshot` preserved if source deleted. |
| **Goals, Adaptive Planner & Conflict Modal** | `surface.card`, `surface.elevated`, `state.warning.*` (conflict banner), `border.default`, `border.strong`, `accent.bg`, `type.h2`–`type.h3`, `type.label`, `radius.md`–`radius.xl`, `elevation.1`, `elevation.3` | **Study Card**, **Inline Alert Banner**, **Modal Dialog** (`Review Proposal` — `Reject` default focus), **Progress Bar** (`tabular-nums`), **Checkbox** (milestones), **Select**, **Buttons** | Explicit approval before modifying student blocks (`MVP-043`); UTC + IANA timezone note. |
| **Google Calendar Sync Panel & Disconnect** | `surface.card`, `surface.elevated`, `state.success.*` (connected), `state.offline.*`, `state.error.*` (disconnect destructive), `border.default`, `border.strong`, `type.body.sm`, `type.caption`, `radius.md`–`radius.xl`, `elevation.3` | **Study Card**, **Checkbox Group** (event types), **Confirmation Dialog** (`Disconnect` — `Cancel` default focus), **Tooltips** (offline paused reason), **Buttons** | Idempotent sync note (`calendar_connection_id`, `idempotency_key`); tokens never exposed. |
| **Revision Queue, Reminders & Calm Habits** | `surface.card`, `surface.subtle`, `state.info.*` (`AI-Recommended`), `state.offline.*`, `state.success.*`, `accent.bg`, `type.h3`, `type.body.sm`, `type.badge`, `radius.full`, `radius.lg`, `space.2`–`space.5` | **Tabs** (`Due`/`Upcoming`/`Overdue`), **Badge Pills** (`Manual`/`AI-Recommended`/`Offline`), **Tooltips** (`"Why recommended"`), **Toggle Switch** (leaderboard opt-in, reminders pause), **Calm Habit Gamification Widget** | `leaderboard_opt_in = false` default; zero panic copy; links into Task 2.8 Flip-Card view. |
| **States (Empty / Skeleton / Offline / Error)** | `surface.card`, `surface.subtle` (skeleton), `state.insufficient.*`, `state.offline.*`, `state.error.*`, `type.h3`, `type.body`, `type.code` (`request_id`), `radius.md`–`radius.lg`, `space.3`–`space.8` | **Empty State**, **Skeleton Loaders**, **Inline Alert Banners**, **Tooltips**, **Buttons** (`Retry`) | Scoped partial widget errors; `prefers-reduced-motion` halts shimmer. |

---

## 7. Responsive, Accessibility & Theme-Parity Rules

### 7.1 Mobile-First Breakpoint Matrix (`bp.xs`–`bp.2xl`)

| Breakpoint Token | Viewport Width | `/analytics` | `/planner` | `/revision` Queue |
| :--- | :---: | :--- | :--- | :--- |
| **`bp.xs`** *(base)* | `< 640px` (`320px–639px`) | 1-col stack; `Chart | Table` toggle; compact card history list | Tabbed `Goals | Schedule | Sync`; full-width conflict modal/sheet | 1-col queue cards; stacked `Reminders` & `Calm Habits` |
| **`bp.sm`** | `640px–767px` | 1-col cards; 2-col summary chips | Tabbed or stacked goals + schedule | 1–2 col queue summary cards |
| **`bp.md`** | `768px–1023px` | 8-col stack + side-by-side mastery/time cards | 2-col Goals + Schedule; full-width Calendar card | Queue + collapsible Reminders panel |
| **`bp.lg`** | `1024px–1279px` | 12-col: full Score card + 7+5 Mastery/Time + full History table | 12-col: 5-col Goals + 7-col Schedule + full Calendar panel | 12-col: 8-col Queue + 4-col Reminders & Calm Habits |
| **`bp.xl`–`bp.2xl`** | `>= 1280px` (`1440px` max) | Centered `1440px` max container w/ generous whitespace | Spacious 5+7 col grid; roomy Day/Week view | Spacious 8+4 col grid |

### 7.2 Reflow, Zoom, Touch Targets & Accessible Charts

- **`320px` Reflow & `400%` Zoom (`WCAG 2.1 1.4.10`):** Zero page-level horizontal scrolling. Data tables, wide trend charts, and schedule grids scroll strictly inside their own bordered container with keyboard-focusable scroll focus (`tabindex="0"` + `aria-label`).
- **Minimum Touch Targets (`44×44px`):** Every tab, filter chip, `Chart | Table` switch, goal edit/pause button, milestone checkbox, calendar `Sync Now`/`Disconnect`, queue `Review` button, `Hide` widget button, and leaderboard opt-in toggle maintains **`>= 44×44px`** hit target (`>= 8px` `space.2` gap).
- **Color-Blind-Safe Visualizations (`WCAG 1.4.1`):** All analytics charts combine **color + line style / hatching / marker shape + direct text labels** AND expose a full semantic **`<table>` fallback**.

### 7.3 Keyboard Navigation, Focus, ARIA & Theme Parity

- **Focus & Confirmation Safeguards:** Destructive/high-impact dialogs (**`Disconnect Google Calendar`**, **`Review Proposed Schedule Change`**, **`Delete Goal`**) trap focus, close on `Escape`, restore focus to exact trigger, and place **default focus on secondary `Cancel` / `Reject / Keep Mine`**.
- **Tabs, Disclosures & Toggles:** Arrow-key navigation (`Left`/`Right`, `Home`/`End`) on `Due/Upcoming/Overdue`, `Goals/Schedule/Sync`, and `Chart/Table`; `aria-expanded` on `"How calculated?"`, milestones, and `"Why recommended"`; `aria-pressed` / `role="switch"` on leaderboard opt-in and pause toggles.
- **Live Regions (`aria-live`):** `role="status"` (`polite`) for calendar sync complete, goal saved, conflict approved/rejected, offline→synced confirmation, reminder pause; `role="alert"` (`assertive`) for blocking fetch/sync errors. Visible `2px–3px` `accent.focus` `:focus-visible` ring (double ring in HC).
- **Calm Motion & `prefers-reduced-motion: reduce`:** Subtle `120ms–200ms` transitions for tabs/drawers/modals; instant swaps or `<= 80ms` fades under `prefers-reduced-motion: reduce` (skeleton shimmer halted).
- **Four-Theme Parity (`Light`, `Dark`, `Light HC`, `Dark HC`):** Inherit Task 2.2 semantic tokens exclusively — zero hard-coded hexes, solid `2px` borders and double `:focus-visible` rings in HC, and Devanagari expansion tolerance (`1.65–1.75` line heights, zero fixed-height `overflow: hidden` clipping).

---

## 8. Carried-Forward Open Questions, Deferred Items & Acceptance Criteria

### 8.1 Open Questions Preserved Intact (Zero Invented Answers)

| ID | Open Question / Unresolved Item | Impact on Task 2.9 | Target Resolution | Tag |
| :--- | :--- | :--- | :--- | :--- |
| **`TU-OQ-02`** | **Study Time Measurement & Idle Timeout Definition** | Active study-time trend card displays recorded timer totals without inventing an idle cutoff rule. | **Phase 10** Analytics Design | `Open Question` |
| **`TU-OQ-03` / `OQ-07`** | **Preparation Score Formula, Min Assessment Threshold & Weak-Topic Cutoffs** | Neutral `"Not enough data yet"` state & `"How calculated?"` placeholder avoid invented numbers or weights. | **Phases 9–10** Analytics Design | `Open Question` |
| **`TU-OQ-07`** | **Notes vs. Summaries UX Distinction** | Revision & coverage links reference materials neutrally. | UX Research / **Phase 2** | `Open Question` |
| **`TU-OQ-08`** | **Goal-Based Personalization Granularity & Burnout-Safe Missed-Goal Rules** | Multi-goal cards show placeholder goal types without locking exact burnout/missed-goal adjustment formulas. | **Phase 11** / Research | `Open Question` |
| **`TU-OQ-09`** | **Hindi Output Terminology Style** | Analytics/planner bilingual labels stay general without locking terminology sub-modes. | **Phase 2** / V1–V2 Research | `Open Question` |
| **`TU-OQ-10`** | **Empirical Cohort Validation (V1–V3)** | Default chart choices, goal card hierarchy, and planner style assumptions remain unvalidated hypotheses. | V1–V3 User Research | `Open Question` |
| **`OQ-08` / `MVP-UNR-09`** | **SM-2 vs. FSRS Algorithm, Recall Intervals, Reminder Channel (In-App vs. Email) & Anti-Guessing XP** | Revision queue leaves exact SR math/intervals, email reminder baseline, and anti-guessing XP rules open. | **Phases 9–11** | `Open Question` |
| **`OQ-10` / `MVP-UNR-08`** | **Full Day-One Hindi UI Chrome Localization** | Labels reserve ~25–40% Hindi expansion; Day-One UI localization decision remains open. | **Phase 2** Frontend/UX Plan | `Open Question` |
| **`OQ-14`** | **Material Deletion Impact on Aggregate Historical Analytics** | Assessment history notes snapshot retention (`quiz_title_snapshot`); aggregate deletion policy stays open. | **Phase 10** Analytics Design | `Open Question` |

### 8.2 Explicitly Deferred from Task 2.9

| Item | Target Task / Phase | Tag |
| :--- | :--- | :--- |
| **Settings / Personalization & Memory Inspector**, **Saved History**, **Tablet/Mobile Responsive Audit** & **Final Phase 2 Screen Sign-Off** | **Phase 2, Tasks 2.10–2.11** | `Deferred` |
| SVG chart/calendar icons, React/TSX components, Tailwind/CSS, chart library wiring (`Recharts` candidate) & state hooks | **Phase 3** (`Project Foundation & Frontend`) | `Deferred` |
| Backend analytics engine, deterministic Preparation Score, SM-2/FSRS scheduler, adaptive planner conflict engine, reminder dispatcher & Google Calendar two-way OAuth sync | **Phases 9–11** (`Revision`, `Analytics`, `Goals/Reminders/Calendar`) | `Deferred` |
| Live `@axe-core/playwright` audits, NVDA/VoiceOver screen-reader passes, `320px`/`400%` zoom QA & 4-theme screenshot diffing | **Phases 3–12** | `Deferred` |

### 8.3 Task 2.9 Acceptance Criteria (Pass/Fail Review Checklist)

| Check ID | Acceptance Criterion | Status |
| :--- | :--- | :---: |
| **`AG-AC-01`** | Documents metadata, verified upstream baselines (`daa3ea8` through `879ecca`/`f42ee22`), documentation-only/no-code/no-SVG/no-locked-formula boundaries, and the 5-tag taxonomy (`Approved`, `Proposed`, `Open Question`, `Deferred`, `Assumption`). | **Pass** |
| **`AG-AC-02`** | Specifies desktop & mobile ASCII wireframes for **`/analytics`** (reusing Task 2.6 shell): strictly private **Preparation Score** (`Self`, neutral `"Not enough data yet"` never `0%`/red, no-guarantee disclaimer, `"How calculated?"`), cross-workspace private **`CANONICAL_TOPIC_MASTERY`**, quiz history w/ provenance filters (`MVP-052`), active study-time trends (`TU-OQ-02` open), coverage indicators, and **color-blind-safe charts + accessible data-table fallback**. | **Pass** |
| **`AG-AC-03`** | Specifies desktop & mobile ASCII wireframes for **`/planner`**: multi-goal tracking (`MVP-026`, `TU-OQ-08` open), adaptive schedule w/ explicit **Conflict Detection & User Approval** flow (`MVP-043`, `Reject` default focus — never silently overwrites), and two-way **Google Calendar Sync** panel (status, last sync, `(calendar_connection_id, idempotency_key)` safe-sync note, `Disconnect` w/ `Cancel` default focus, offline honesty). | **Pass** |
| **`AG-AC-04`** | Specifies **`/revision` Queue Overview & Calm Gamification**: unified due-today/upcoming/overdue queue linking into Task 2.8's Flip-Card session, **`Manual`** vs. **`AI-Recommended`** (`MVP-023`) + *"Why recommended"*, calm reminder preferences (`OQ-08` baseline channel open), and opt-in/hideable Streak, Goal & Leaderboard (`leaderboard_opt_in = false` default, zero panic copy, `MVP-UNR-09` open). | **Pass** |
| **`AG-AC-05`** | Covers all 4 key states: First-Run Empty / Insufficient Data, Loading Skeleton (`prefers-reduced-motion`-safe), Offline / Pending Sync (`client_event_id` queue; live Calendar sync & analytics recompute paused w/ tooltips), and Unexpected Error (`Retry` + expandable monospace `request_id`; scoped partial failures). | **Pass** |
| **`AG-AC-06`** | Maps every element strictly to **Task 2.2 semantic tokens only** (zero duplicated raw hex tables) and **Task 2.3 reusable components**; documents `bp.xs`–`bp.2xl`, `320px`/`400%` reflow, `44×44px` touch floor, color-blind-safe charts + table fallback, keyboard/`Cancel`-default dialogs/`:focus-visible`/`aria-live`/`prefers-reduced-motion`, 4-theme parity, and Devanagari expansion tolerance. | **Pass** |
| **`AG-AC-07`** | Preserves all open questions (`TU-OQ-02`, `TU-OQ-03`, `TU-OQ-07`, `TU-OQ-08`, `TU-OQ-09`, `TU-OQ-10`, `OQ-07`, `OQ-08`, `OQ-10`, `OQ-14`, `MVP-UNR-08`, `MVP-UNR-09`) verbatim; creates **only** `ANALYTICS_GOALS_AND_REVISION_DESIGN.md` (`v0.1.0` draft) with zero code/SVGs/edits to earlier files/Git write actions. | **Pass** |
| **`AG-AC-08`** | **User Review & Approval:** Formally reviewed and approved by Aditya Kumar Singh before updating tracking docs and beginning Task 2.10. | **Pass (Approved 2026-12-23)** |
