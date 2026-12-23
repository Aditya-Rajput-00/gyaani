# Dashboard & Navigation Shell Design: Gyaani (ज्ञानी)

**Tagline:** *Learn Smarter. Remember Better.*

---

## 1. Document Metadata, Purpose, Scope Boundaries & Taxonomy

| Attribute | Value |
| :--- | :--- |
| **Product Name** | Gyaani (ज्ञानी) |
| **Document Title** | Dashboard & Global App Navigation Shell Wireframes, Widget Specs & Mapping — Phase 2, Task 2.6 |
| **Roadmap Phase** | Phase 2: UI/UX & Design System (14-Phase Project Roadmap) |
| **Version** | `v0.1.0` — Approved — Awaiting Git Commit/Push |
| **Status** | Approved — Awaiting Git Commit/Push (not yet Completed) |
| **Last Updated** | 2026-12-23 |
| **Upstream Baseline** | Phase 1 Completed (`daa3ea8`, closure `1d27d42`); Task 2.1 (`0739a00`, closure `9db06eb`); Task 2.2 (`731fc46`, closure `41013ad`); Task 2.3 (`49c31e7`, closure `a896b1b`); Task 2.4 (`72c17f0`, closure `8def64a`); Task 2.5 (`AUTH_AND_ONBOARDING_DESIGN.md` `v0.1.0`, `1f1d580`, closure `06111e0`) |
| **Next Sequential Tasks** | Phase 2, Tasks 2.7–2.10 — Core workspace, study kit, AI, quiz/exam, planner & settings wireframes *(Not Started)* |

### 1.1 Document Purpose

This specification defines the **persistent authenticated Global App Navigation Shell** (reused across Tasks 2.7–2.10) and the **authenticated Dashboard (`/dashboard`) wireframes, widget specifications, cohort profile adaptations, key UI states, semantic token mapping, reusable component mapping, and accessibility rules**. It builds directly on Tasks 2.1–2.5 and Phase 1 approved contracts (`PRD.md` `v0.2.0`, `TARGET_USERS_AND_PROBLEMS.md`, `MVP_SCOPE.md` `v0.1.4`, `DECISIONS.md`, `PROJECT_CONTEXT.md`).

### 1.2 Explicit Scope Boundaries & Disclaimers

> [!WARNING]
> **Documentation-Only Dashboard & Shell Spec — Not Code, Assets, or Locked Formulas:**
> 1. **No Implementation Code:** Contains **no** React/TSX, HTML, CSS, Tailwind configuration, JSON token exports, or drag-and-drop implementation code (implementation belongs in **Phase 3**).
> 2. **No Generated Visual Assets:** Contains **no** SVG icons, logo binaries, chart raster renders, or screenshots. Layouts use ASCII structural wireframes only.
> 3. **No Locked Analytics or Spaced-Repetition Formulas:** Preparation Score weighting, minimum assessment threshold, weak-topic numeric cutoffs, SM-2 vs. FSRS choice, active study-time idle rules, and anti-guessing XP heuristics remain **`Open Question`** items (`TU-OQ-02`, `TU-OQ-03`, `OQ-07`, `OQ-08`, `MVP-UNR-09`).
> 4. **No Silent Resolution of Open Questions:** Unresolved items (`TU-OQ-07`, `TU-OQ-09`, `OQ-10`/`MVP-UNR-08`, `TU-OQ-03`/`OQ-07`/`MVP-UNR-09`, `TU-OQ-10`, `OQ-09`/`MVP-UNR-15`) are preserved verbatim in Section 8.
> 5. **Not Accessibility Certification:** Contrast, keyboard, focus-trap, ARIA, and reflow specs reflect Task 2.2/2.3 contracts; live verification (`@axe-core/playwright`, screen-reader passes, `320px`/`400%` zoom QA) occurs in **Phases 3–12**.

### 1.3 Decision Classification Taxonomy

| Tag | Meaning |
| :--- | :--- |
| **`Approved`** | Product feature, isolation rule, honesty guardrail, brand direction, or accessibility requirement finalized in Phase 1 or Tasks 2.1–2.5. |
| **`Proposed`** | Recommended shell layout, widget structure, keyboard reorder UX, draft copy, or cohort default awaiting Task 2.6 approval. |
| **`Open Question`** | Unresolved algorithm, localization, taxonomy, UX, or numeric threshold decision preserved verbatim without invented answers. |
| **`Deferred`** | Assigned to Tasks 2.7–2.10, Phase 3 assets/code, Phases 9–10 analytics/SR engines, or Phases 3–12 live QA. |
| **`Assumption`** | Unvalidated premise about cohort preferences, widget priority, or density habits requiring empirical research (`TU-OQ-10`). |

---

## 2. Global App Navigation Shell (Desktop & Mobile Wireframes)

The persistent authenticated shell wraps `/dashboard` and all core application routes designed in Tasks 2.7–2.10 *(note: Exam Simulation mode in `MVP-053` may optionally collapse non-essential sidebar/gamification chrome for distraction-free focus per Task 2.2 Sec. 5.3)*.

### 2.1 Desktop Shell (`>= bp.lg`, `1024px–1440px+` Max Centered Workspace)

#### Expanded Sidebar (`240px–264px`) + Top Header (`min-h 56px–64px`)

```text
+---------------------------------------------------------------------------------+
| [Skip to main content] (revealed on keyboard focus -> jumps to <main>)          |
+---------------------+-----------------------------------------------------------+
| [Mark] Gyaani|ज्ञानी | [Search notes, docs, chats... (Ctrl+K)]   [Offline pill*] |
| [<| Collapse]       |             [Bell 2] [Theme v] [A v] [EN*] [Account v]    |
|---------------------|-----------------------------------------------------------|
| [>] Dashboard       |  <main id="main-content">                                 |
| [ ] Workspaces      |                                                           |
|     & Folders       |  Breadcrumb (sub-pages only): e.g., Dashboard / Physics   |
| [ ] Question Bank / |                                                           |
|     Exam Practice   |  +-----------------------------------------------------+  |
| [ ] Revision Queue  |  |                                                     |  |
| [ ] Planner & Goals |  |             Active Route Content Area               |  |
| [ ] Study Timer     |  |              (max-w 1280px - 1440px)                |  |
| [ ] Saved History   |  |                                                     |  |
|---------------------|  +-----------------------------------------------------+  |
| [ ] Settings        |                                                           |
|---------------------|                                                           |
| Profile: [College v]|                                                           |
+---------------------+-----------------------------------------------------------+
* Offline/Sync status pill shows ONLY when offline or syncing queued changes.
* [EN*] Language Selector stub preserves OQ-10 / MVP-UNR-08 open.
```

#### Collapsed Icon Rail (`64px–72px`, Desktop Toggle)

```text
+-------+-------------------------------------------------------------------------+
| [G]   | [Search...]                        [Bell 2] [Theme] [A] [EN*] [Acct v]  |
| [|>]  |-------------------------------------------------------------------------|
|-------|                                                                         |
| [>H]  |  <- Active item: left accent bar + filled/heavier icon + surface pill   |
| [ W]  |  <- Tooltips appear on hover AND keyboard focus (WCAG 1.4.13)           |
| [ Q]  |  <- Mandatory aria-label on every icon-only nav button                  |
| [ R]  |                                                                         |
| [ P]  |                     Active Route Content Area                           |
| [ T]  |                                                                         |
| [ S]  |                                                                         |
|-------|                                                                         |
| [ *]  |  (Settings)                                                             |
+-------+-------------------------------------------------------------------------+
```

### 2.2 Mobile / Tablet Shell (`< bp.lg`, `320px–1023px`)

```text
MOBILE TOP BAR (bp.xs: 320px-639px, min-h 56px)
+-----------------------------------+
| [=] [G] Gyaani   [Q] [Bell] [Acct]|  <- 44x44px hit targets; compact utilities
+-----------------------------------+     move into Drawer or Account/Utility menu
| [Offline pill — only when active] |     if < 360px width to avoid crowding
+-----------------------------------+
          |
          v  (Left Slide-Over Mobile Drawer — focus trapped, Escape closes)
+-----------------------------------+
| [Mark] Gyaani | ज्ञानी       [X]  |
|-----------------------------------|
| [>] Dashboard                     |  <- Active: accent bar + bold + pill
| [ ] Workspaces & Folders          |
| [ ] Question Bank / Exam Practice |
| [ ] Revision Queue                |
| [ ] Planner & Goals               |
| [ ] Study Timer                   |
| [ ] Saved History                 |
| [ ] Settings                      |
|-----------------------------------|
| Study Profile: [ College      v ] |
| Theme:         [ Light | Dark | HC|
|                  | Match Device ] |
| Text Size:     [0.9|1|1.15|1.3x]  |
| Language*:     [ EN | HI stub ]   |
+-----------------------------------+
```

### 2.3 Navigation Shell Item Spec

| Zone | Control / Item | Route / Behavior | Key Rule & Requirement Link | Tag |
| :--- | :--- | :--- | :--- | :--- |
| **Sidebar Nav** | **Dashboard** | `/dashboard` | Default authenticated home; active state uses **left accent bar + bold label + `surface.subtle` pill** (`aria-current="page"`, never color alone). | `Approved` (`a11y`) / `Proposed` (`IA`) |
| **Sidebar Nav** | **Workspaces & Folders** | `/workspaces` *(Task 2.7)* | Multi-workspace + nested folder organization (Personal & Shared, `MVP-050`). Expandable mini-tree optional later. | `Approved` (`MVP-050`) / `Deferred` *(page)* |
| **Sidebar Nav** | **Question Bank / Exam Practice** | `/practice` *(Task 2.8/2.9)* | Question Bank, mock exams, timed exams, verified PYQs, exam simulation (`MVP-034`, `052`, `053`). | `Approved` / `Deferred` *(page)* |
| **Sidebar Nav** | **Revision Queue** | `/revision` *(Task 2.9)* | Due spaced-repetition flashcards & weak-topic recommendations (`MVP-023`). | `Approved` / `Deferred` *(page)* |
| **Sidebar Nav** | **Planner & Goals** | `/planner` *(Task 2.10)* | Multiple simultaneous goals, Flexible/Balanced/Intensive adaptive planner, conflict review, Google Calendar sync (`MVP-026`, `028`, `043`). | `Approved` / `Deferred` *(page)* |
| **Sidebar Nav** | **Study Timer** | Shortcut toggling dockable Timer Strip / opening `/timer` | Pomodoro `25/5` + custom durations; runs quietly while navigating (`MVP-030`, `044`). | `Approved` / `Proposed` *(shortcut)* |
| **Sidebar Nav** | **Saved History** | `/history` *(Task 2.7/2.10)* | Processing history, completed study kits, PDF exports, past attempts (`MVP-024`, `028`, `041`). | `Approved` / `Deferred` *(page)* |
| **Sidebar Nav** | **Settings** | `/settings` *(Task 2.10)* | Account, privacy/deletion, **Personalization & Memory Inspector** (`MEM-002`–`003`), notifications, calendar OAuth, theme/text-size. | `Approved` / `Deferred` *(page)* |
| **Sidebar Footer** | **Profile Switcher** | Switch between `School`, `College`, `Competitive Exams` | Dynamic non-destructive switch without losing study data (`MVP-042`). | `Approved` |
| **Top Header** | **Global Search Trigger** | Opens Search Modal/Popover (`Ctrl+K` / `Cmd+K` desktop) | Permission-filtered search across workspaces, docs, notes, summaries, flashcards & AI chats w/ filters (`MVP-051`; exact indexing open under `MVP-UNR-05`). | `Approved` (`MVP-051`) / `Proposed` *(shortcut)* |
| **Top Header** | **Offline / Sync Pill** | Displays only when offline or pending reconnect sync | Cloud-off / sync-pending icon + *"Offline — Saved materials available"* / *"N changes pending sync"* (`MVP-029`, `047`). | `Approved` |
| **Top Header** | **Notification Bell** | Opens slide-over Notification Drawer | Unread count badge (`tabular-nums`), read/unread, muting, pause/disable recurring reminders (`MVP-027`, `045`). | `Approved` |
| **Top Header** | **Theme / Text-Size / Language Stub** | Popovers (`elevation.2`) | Theme (`Light`/`Dark`/`Light HC`/`Dark HC`/`Follow Device`), Text Size (`0.90×`–`1.30×`), Language stub (**`OQ-10`/`MVP-UNR-08`** open). | `Approved` (`MVP-038`/`039`) / `Open Question` (`MVP-UNR-08`) |
| **Top Header** | **Account Menu** | Popover: Profile, Settings, Help, **Log Out** | Logout revokes session & clears account-scoped offline cache (`COMM` Sec. 5.2, `THR-AUTH-08`). | `Approved` |

*(Tablet `bp.md` `768px–1023px`: defaults to collapsed icon rail or mobile drawer so main content retains generous horizontal room without wrapping cards tightly.)*

---

## 3. Dashboard Overview (`/dashboard`) Wireframes & Widget Spec

### 3.1 Desktop Wireframe (`>= bp.lg`, 12-Col Grid Inside Main Area, Max `1280px–1440px`)

```text
+-------------------------------------------------------------------------+
| (a) Good afternoon, [Name]          [Profile: College v] [Customize]    |
|     Calm subtitle: "Pick up where you left off."                        |
|-------------------------------------------------------------------------|
| (b) QUICK ACTIONS (4 equal calm buttons / chips, wrap gracefully)       |
|     [+ Upload Material] [New Study Kit] [Ask AI] [Start Revision]       |
|-------------------------------------------------------------------------|
| MAIN 12-COLUMN GRID (8 cols Left Primary  |  4 cols Right Side Column)  |
| +---------------------------------------+ +---------------------------+ |
| | (c) CONTINUE STUDYING / RECENT        | | (f) PREPARATION SCORE     | |
| |     • Thermodynamics Ch. 3  [PDF]     | |     [Not enough data yet] | |
| |       [Open]  Status: Ready           | |     or XX% (tabular-nums) | |
| |     • Lecture 07 Slides     [PPTX]    | |     [How calculated? v]   | |
| |       [Generating... Job Tracker]     | |     "Practice only — not  | |
| |     • Organic Notes (OCR)   [IMG]     | |      an exam guarantee."  | |
| |       [Review text — Low conf]        | +---------------------------+ |
| +---------------------------------------+ +---------------------------+ |
| | (d) DUE REVISIONS / SR QUEUE          | | (g) STUDY TIMER [Hide]    | |
| |     • Electrostatics — 6 cards [Due]  | |     25:00  [Study phase]  | |
| |       [Manual] [AI Recommended]       | |     [Start] [Reset] [25/5]| |
| |     • Linear Algebra — 4 cards [Due]  | |     Today: 2 done / 1 int.| |
| |     [Review Due Queue ->]             | +---------------------------+ |
| +---------------------------------------+ +---------------------------+ |
| | (e) WEAK TOPICS / NEXT BEST ACTION    | | (h) STREAK, GOALS & RANK  | |
| |     • Gauss's Law symmetry (quiz ref) | |     Daily Goal: 3 / 5     | |
| |     • Matrix eigenvalues (recall ref) | |     [======>       ]      | |
| |     [Practice Weak Topic ->]          | |     Streak: 4 days (calm) | |
| |                                       | |     Leaderboard: Hidden   | |
| +---------------------------------------+ |     [Toggle opt-in]       | |
|                                           +---------------------------+ |
+-------------------------------------------------------------------------+
*(Max 2-level card nesting: page canvas -> Study Card -> hairline dividers
  / flat rows. Never card-inside-card-inside-card.)*
```

### 3.2 Customize Dashboard Mode Bar (`MVP-039` — Keyboard Accessible)

When the student toggles **`Customize`**, each widget card gains a calm top control bar (zero drag-only lock-in):

```text
+-------------------------------------------------------------------------+
| Customize mode active  •  Arrange or hide widgets       [Reset] [Done]  |
+-------------------------------------------------------------------------+
| [:: Move Up] [Move Down]   (c) Continue Studying         [Show/Hide v]  |
| *(Pointer drag handle optional; keyboard Up/Down buttons MUST exist     |
|   alongside drag-and-drop so keyboard & screen-reader users have full   |
|   reorder control — WCAG 2.1 2.1.1 / 2.5.7.)*                           |
+-------------------------------------------------------------------------+
```

- Hidden widgets sit in a compact **`Hidden Widgets`** recovery drawer/strip inside Customize mode so students can restore any widget (including **Study Timer** or **Streak/Goal/Leaderboard**) anytime with one click.

### 3.3 Mobile Wireframe (`bp.xs`, `320px–639px`, Single-Column Stack)

```text
+-----------------------------------+
| (a) Good afternoon, [Name]        |
|     [Profile: College v] [Custom] |
|-----------------------------------|
| (b) Quick Actions (2x2 grid)      |
| [ Upload ]       [ Study Kit ]    |
| [ Ask AI ]       [ Revision  ]    |
|-----------------------------------|
| (c) Continue Studying / Recent    |
| +-------------------------------+ |
| | Thermodynamics Ch. 3   [Open] | |
| | Lecture 07 Slides [Generating]| |
| +-------------------------------+ |
| (d) Due Revisions / SR Queue      |
| +-------------------------------+ |
| | Electrostatics (6 due)  [Go]  | |
| +-------------------------------+ |
| (e) Weak Topics / Next Action     |
| +-------------------------------+ |
| | Gauss's Law symmetry  [Drill] | |
| +-------------------------------+ |
| (f) Preparation Score             |
| +-------------------------------+ |
| | [Not enough data yet]         | |
| | "Recorded practice only..."   | |
| +-------------------------------+ |
| (g) Study Timer (Hideable)        |
| +-------------------------------+ |
| | 25:00 [Start] [25/5]   [Hide] | |
| +-------------------------------+ |
| (h) Daily Goal & Streak (Calm)    |
| +-------------------------------+ |
| | Goal 3/5 • Streak 4d          | |
| | Leaderboard: Hidden (opt-in)  | |
| +-------------------------------+ |
+-----------------------------------+
```

### 3.4 Widget-by-Widget Functional & Honesty Specification

| Widget | Core Data & Actions | Honesty, Privacy & Open-Item Guardrails | Tag |
| :--- | :--- | :--- | :--- |
| **(a) Greeting, Profile & Customize Bar** | Time-neutral/calm greeting (`<h1>`), active **Study Profile** indicator/switcher (`School` / `College` / `Competitive Exams`), and **`Customize`** toggle (`MVP-039`, `042`). | Zero guilt copy (*"Welcome back, 12 tasks overdue!"* banned). Customize supports both optional pointer drag and **keyboard Move Up / Move Down + Show/Hide**; changes persist per user. | `Approved` (`MVP-039`, `042`) / `Proposed` *(layout)* |
| **(b) Quick Actions Row** | 4 balanced shortcuts: **`Upload Material`**, **`New Study Kit`**, **`Ask AI`**, **`Start Revision`**. | `Upload Material` opens ingestion flow (Tasks 2.7/modal: `.pdf`, `.pptx`, `.docx`, notes, OCR/HWR, max 1 YouTube URL/chat; no audio/video uploads). Disabled with explanatory tooltip when **offline** (`MVP-047`) except `Start Revision` for cached flashcards. | `Proposed` |
| **(c) Continue Studying / Recent Materials** | Lists recent personal + authorized shared materials with workspace tag, material type pill (`PDF`/`PPTX`/`DOCX`/`Note`/`YT`), **Processing Job Tracker** inline bar during `queued`/`processing`/`failed`/`cancelled` (`COMM` lifecycle), and Low-Confidence OCR/HWR badge (*"Review text"*) where applicable. | Respects permission scoping (`Owner`/`Editor`/`Viewer`). Shows **real progress or calm indeterminate bar** (no fake percentage timers). Mentions notes vs. summaries neutrally (**`TU-OQ-07`** open). | `Approved` (`MVP-006`, `028`, `COMM`) / `Open Question` (`TU-OQ-07`) |
| **(d) Due Revisions / Spaced-Repetition Queue** | Compact queue of due flashcards and topics with count (`tabular-nums`), clear source badges (**`Manual`** vs. **`AI-Recommended`**), and **`Review Due Queue`** CTA. | Allows students to override AI priority freely. Exact SR algorithm (**SM-2 vs. FSRS**) and interval labels remain **`Open Question` `OQ-08`/`MVP-UNR-09`**. | `Approved` (`MVP-023`) / `Open Question` (`OQ-08`/`MVP-UNR-09`) |
| **(e) Weak Topics / Next Best Action** | Lists topics flagged from recorded quiz accuracy, recall ratings, or overdue reviews, paired with **1 deterministic action** (*"Practice Weak Topic"* / *"Review Notes"*). | Driven strictly by **recorded assessment data** (zero AI-invented weakness claims). Displays neutral empty state (*"Complete a quiz to see focus areas"*) when no assessment history exists. Exact thresholds open under `TU-OQ-03`/`OQ-07`/`MVP-UNR-09`. | `Approved` (`APR-004`, `005`) / `Open Question` (`MVP-UNR-09`) |
| **(f) Preparation Score Card** | Two states strictly enforced: (1) **Neutral Insufficient-Data State** (default when `score_value IS NULL` below threshold): `state.insufficient.*` surface, dash/empty-gauge icon, **`"Not enough data yet"`** — **explicitly NEVER `0%` or red warning**; (2) **Active Deterministic Score State**: `tabular-nums` percentage/ring + **`"How this is calculated"`** explainer popover + persistent micro-disclaimer **`"Reflects recorded practice only — not a guarantee of exam results."`** | Deterministic only — never AI-estimated (`AIR-007`, `APR-001`–`003`, `MVP-025`). Strictly **private** (`Self`) — never exposed to shared workspace members (`MEM-004`). Exact formula & min threshold open under **`TU-OQ-03`/`OQ-07`/`MVP-UNR-09`**. | `Approved` (`APR-001`–`003`, `MVP-025`) / `Open Question` (`TU-OQ-03`/`OQ-07`/`MVP-UNR-09`) |
| **(g) Hideable Study Timer Widget** | Pomodoro **`25:00` study / `05:00` break** default + custom preset selector, `tabular-nums` countdown, **Start/Pause/Resume/Stop**, subject/topic tag, separate **completed vs. interrupted** daily count, and **Hide/Collapse** toggle (stays active quietly in header if collapsed). Link to reports/manual correction (`MVP-044`). | Active study-time idle measurement rule remains **`Open Question` `TU-OQ-02`**. Offline timer logs queue via `client_event_id` for safe reconnect sync (`MVP-047`). | `Approved` (`MVP-030`, `044`) / `Open Question` (`TU-OQ-02`) |
| **(h) Calm Opt-In Streak / Goal / Leaderboard Widget** | Supports **multiple simultaneous goals** (`MVP-026`) via compact stacked progress bars, understated streak count (`tabular-nums`), weekly challenge summary, and **hideable opt-in Leaderboard** panel with direct **`Hide / Opt In`** toggle switch. | **`leaderboard_opt_in = false` by default** (`GATE-MEM-01`). Displays opt-in ranking metrics only (zero private memory, weak-topic, or Preparation Score leakage per `MEM-004`). **ZERO** pulsing flames, countdown panic clocks, or *"STREAK IN DANGER!"* copy (`MVP-031`, `046`). Burnout-safe missed-goal rules open under `TU-OQ-08`; anti-guessing XP rules open under `MVP-UNR-09`. | `Approved` (`MVP-026`, `031`, `046`, `MEM-004`) / `Open Question` (`TU-OQ-08`, `MVP-UNR-09`) |

---

## 4. Three Cohort Dashboard Profiles (`MVP-042`, `TU-OQ-10` Assumptions)

> [!NOTE]
> **Research Status (`TU-OQ-10`):** The three profile segments below are **`Approved`** scope (`TARGET_USERS_AND_PROBLEMS.md`, `MVP-042`), while the specific density and default widget-order adaptations below are unvalidated **`Assumption`** hypotheses awaiting V1–V3 cohort research. **One unified design system and underlying data store** powers all three profiles—switching profiles never deletes or hides study data permanently.

| Cohort Profile | Default Density Tier (Task 2.2) | Default Left-Column Priority (`8 cols`) | Default Right-Column Priority (`4 cols`) | Calm Visual Emphasis | Tag |
| :--- | :---: | :--- | :--- | :--- | :--- |
| **School Students (Classes 6–12)** | **Relaxed** (`space.6` card padding, generous `type.body` breathing room) | 1. Continue Studying / Chapters<br>2. Due Revisions (Flashcards)<br>3. Weak Topics (plain-language) | 1. Daily Goal & Calm Streak *(Leaderboard hidden)*<br>2. Study Timer (`25/5`)<br>3. Preparation Score *(neutral/calm)* | Fewer concurrent items visible, approachable plain-language empty states, zero childish cartoon clutter. | `Approved` *(profile)* / `Assumption` *(defaults, `TU-OQ-10`)* |
| **College Students (UG/PG)** | **Balanced** (`space.4`–`space.5` padding, multi-course list density) | 1. Continue Studying / Recent Course Materials<br>2. Due Revisions / SR Queue<br>3. Weak Topics / Next Best Action | 1. Preparation Score<br>2. Study Timer<br>3. Goals, Streak & Optional Leaderboard | Balanced multi-source material scanning, clear personal vs. shared group-project workspace tags. | `Approved` *(profile)* / `Assumption` *(defaults, `TU-OQ-10`)* |
| **Competitive Exam Aspirants** | **Focused Compact** (`space.3`–`space.4` tighter rows, strong `tabular-nums` alignment) | 1. Due Revisions / SR Queue<br>2. Weak Topics / Next Best Action *(+ Question Bank shortcut)*<br>3. Continue Studying / Recent | 1. Preparation Score *(w/ disclaimer)*<br>2. Study Timer & Reports<br>3. Multi-Goal Tracker & Opt-In Leaderboard | High-clarity readiness & revision density, unmistakable `Verified PYQ` vs. `AI-Generated` cues — **zero** flashing panic countdowns or rank promises. | `Approved` *(profile)* / `Assumption` *(defaults, `TU-OQ-10`)* |

---

## 5. Key Dashboard States (ASCII & Behavior Matrix)

### 5.1 First-Run Empty State (New User or Skipped `/onboarding`)

```text
+-------------------------------------------------------------------------+
| Welcome to Gyaani, [Name]                [Profile: Balanced v] [Custom] |
|-------------------------------------------------------------------------|
|  +-------------------------------------------------------------------+  |
|  |                     [Minimal Book/Upload Icon]                    |  |
|  |                                                                   |  |
|  |            Start with one note, slide deck, or PDF                |  |
|  |    Upload study material (or paste notes / 1 YouTube link with    |  |
|  |    accessible captions) to build your first grounded study kit.   |  |
|  |                                                                   |  |
|  |            [  Upload your first note or PDF  ]                    |  |
|  |                  Browse Question Bank instead                     |  |
|  |                                                                   |  |
|  |   Supported: .pdf • .pptx • .docx • Notes • OCR/HWR • 1 YT/chat   |  |
|  |   Not supported: Audio/video file uploads (.mp3, .mp4, .wav)      |  |
|  +-------------------------------------------------------------------+  |
|                                                                         |
|  +-----------------------------------+  +----------------------------+  |
|  | (f) Preparation Score             |  | (g) Study Timer            |  |
|  |     [Not enough data yet]         |  |     25:00  [Start]         |  |
|  |     Complete a quiz to unlock.    |  |     Ready when you are.    |  |
|  +-----------------------------------+  +----------------------------+  |
+-------------------------------------------------------------------------+
```

### 5.2 Loading Skeleton State

- Mirrors exact final card geometry (`surface.subtle` blocks, `radius.sm`–`radius.lg`) to prevent layout shift (`CLS`).
- Gentle opacity pulse when motion is allowed; **static flat blocks** under `prefers-reduced-motion: reduce`.
- Skeleton shapes carry `aria-hidden="true"` paired with one screen-reader-only `role="status"` (`"Loading dashboard…"`).

### 5.3 Offline / Pending Sync Mode (`MVP-029`, `MVP-047`)

```text
+-------------------------------------------------------------------------+
| [Cloud-Off] Offline — Saved materials & flashcards remain readable.     |
| 3 review changes pending sync (will sync safely when you reconnect).    |
+-------------------------------------------------------------------------+
| Quick Actions: [Upload (Off)*] [New Kit (Off)*] [Ask AI (Off)*] [Revise]|
| (*Tooltips explain: "Needs internet connection while offline.")         |
+-------------------------------------------------------------------------+
| (c) Cached Study Materials -> [Open offline copy]                       |
| (d) Cached Flashcard Queue -> [Review offline — syncs later]            |
| (g) Study Timer            -> [Runs locally — logs sync on reconnect]   |
+-------------------------------------------------------------------------+
```

- **Strict Offline Boundary (`Approved`):** Offline AI generation, new uploads, global live search, and live collaboration remain **disabled cleanly** with explanatory tooltips (`MVP-047`). Queued flashcard ratings and timer logs reconcile safely via `client_event_id` on reconnect (`COMM` Sec. 10; exact cache/encryption stack open under `MVP-UNR-11` / `SEC-OQ-02`).

### 5.4 Unexpected Error State

```text
+-------------------------------------------------------------------------+
| [!] We couldn't load your latest dashboard updates.                     |
|     Your saved materials are safe. Check your connection or try again.  |
|     [ Retry ]     [v Technical details: request_id: req_9a8b... ]      |
+-------------------------------------------------------------------------+
```

- Uses `state.error.*` with plain-language cause, explicit **`Retry`** button, and subtle expandable monospace **`request_id`** (`type.code`) — **zero** stack traces or raw server errors (`COMM` Sec. 4.3, `GATE-LOG-01`). Partial widget failures isolate cleanly inside the affected card rather than blanking the whole dashboard!

---

## 6. Token & Component Mapping Table

All mappings reference **Task 2.2 semantic token names** (`DESIGN_SYSTEM_TOKENS_AND_RULES.md` `v0.1.0`) and **Task 2.3 reusable components** (`UI_COMPONENTS_AND_INTERACTION_PATTERNS.md` `v0.1.0`) exclusively — **zero duplicated raw hex tables** for guaranteed **Light**, **Dark**, **Light HC**, and **Dark HC** parity.

| Shell / Dashboard Element | Task 2.2 Semantic Tokens Used | Task 2.3 Reusable Components Used | Key Contract Rules |
| :--- | :--- | :--- | :--- |
| **App Shell Frame & Sidebar / Rail** | `surface.canvas`, `surface.card`, `surface.subtle` (active pill), `border.subtle`, `border.default`, `border.strong` (HC), `text.primary`, `text.secondary`, `accent.text`, `accent.focus`, `type.body.sm`, `type.label`, `radius.md`, `space.2`–`space.6` | **Collapsible Desktop Sidebar / Icon Rail**, **Mobile Drawer Nav** (`< bp.lg`), **Skip-to-Content Link**, **Tooltips** (collapsed rail icons) | Active item uses left bar + bold + pill (`aria-current="page"`); `240px–264px` expanded / `64px–72px` collapsed; Devanagari expansion tolerance. |
| **Top Header Bar** | `surface.canvas` / `surface.card`, `border.subtle`, `border.strong` (HC), `state.offline.*`, `accent.bg` (unread dot + ink), `accent.focus`, `type.label`, `type.badge`, `radius.md`, `radius.full`, `elevation.2` | **Global Search Trigger** (modal/popover), **Offline / Pending-Sync Pill**, **Notification Bell + Slide-Over Drawer**, **Theme / Text-Size / Language-Stub Popovers**, **Account Menu Popover**, **Icon-Only Buttons** | `min-h 56px–64px`; `44×44px` touch floor; opaque header + `2px` border in HC; `Escape` closes drawers/popovers. |
| **(a) Greeting, Profile & Customize Bar** | `surface.canvas`, `surface.subtle`, `border.default`, `text.primary`, `text.secondary`, `accent.focus`, `type.h1`, `type.body`, `type.label`, `radius.md`, `space.2`–`space.6` | **Select / Combobox** (profile switcher), **Buttons** (Secondary `Customize`, Ghost `Reset`, Primary `Done`), **Inline Move Up/Down & Show/Hide Controls** | Single `<h1>`; keyboard reorder alternative mandatory alongside optional drag handle; hidden widgets recoverable. |
| **(b) Quick Actions Row** | `surface.card`, `border.default`, `accent.bg` / `accent.bgHover` / `accent.bgActive`, `accent.focus`, `type.label`, `radius.md`, `space.2`–`space.4` | **Buttons** (Primary `Upload Material`, Secondary `New Study Kit` / `Ask AI` / `Start Revision`), **Tooltips** (offline disabled reason) | `min-h 44px–48px`; wraps 2×2 on mobile `bp.xs` without horizontal overflow. |
| **(c) Continue Studying / Recent** | `surface.card`, `surface.subtle`, `border.subtle` / `border.default`, `state.uncertainty.*` (low-confidence OCR badge), `type.h3`, `type.body.sm`, `type.caption`, `radius.lg`, `elevation.1`, `space.3`–`space.6` | **Study Card** (max 2-level nesting), **Processing Job Status Tracker** (inline sub-stage/status pill), **Low-Confidence Badge**, **Buttons** (`Open`, `Review text`) | Distinct hit separation between row link and nested actions (no `<button>` inside `<a>`); real progress or indeterminate bar only. |
| **(d) Due Revisions / SR Queue** | `surface.card`, `border.subtle`, `state.info.*` (`AI-Recommended` badge), `text.primary`, `text.secondary`, `type.h3`, `type.badge`, `type.body.sm`, `radius.sm`–`radius.lg`, `space.2`–`space.6` | **Study Card**, **Badge pills** (`Manual` vs. `AI-Recommended`), **Buttons** (`Review Due Queue`) | `tabular-nums` counts; SM-2 vs. FSRS open (`OQ-08`/`MVP-UNR-09`). |
| **(e) Weak Topics / Next Best Action** | `surface.card`, `border.subtle`, `state.insufficient.*` (empty state), `text.primary`, `text.secondary`, `type.h3`, `type.body.sm`, `radius.md`–`radius.lg`, `space.3`–`space.6` | **Study Card**, **Empty State** (no quizzes yet), **Buttons** (`Practice Weak Topic`) | Deterministic evidence only; zero AI-invented weakness labels. |
| **(f) Preparation Score Card** | `surface.card`, `state.insufficient.*` (`"Not enough data yet"`), `text.primary`, `text.secondary`, `text.muted`, `accent.bg` (optional restrained ring/bar), `type.h3`, `type.display` / `type.h1` (`tabular-nums`), `type.caption`, `radius.lg`, `space.3`–`space.6` | **Preparation Score Display**, **Popover** (`"How this is calculated"` explainer), **Buttons** (`How calculated?`) | **Never** `0%` or red below threshold; persistent no-exam-guarantee micro-disclaimer; strictly private (`Self`). |
| **(g) Hideable Study Timer Widget** | `surface.card`, `border.default`, `text.primary`, `text.secondary`, `type.h2` (`tabular-nums`), `type.label`, `type.caption`, `radius.md`–`radius.lg`, `space.2`–`space.5` | **Study Timer Strip / Card** (`Start`/`Pause`/`Resume`/`Stop`, `Hide`), **Segmented Control / Select** (preset) | Persists quietly when collapsed; tracks completed vs. interrupted separately (`MVP-030`, `044`). |
| **(h) Calm Streak / Goal / Leaderboard** | `surface.card`, `border.subtle`, `state.success.*` (completed goal bar), `accent.bg` (active goal bar w/ dark ink), `text.primary`, `text.secondary`, `type.h3`, `type.body.sm`, `type.caption`, `radius.full`, `radius.lg`, `space.2`–`space.6` | **Calm Habit Gamification Widget**, **Toggle Switch** (`Hide / Opt In` leaderboard), **Buttons** (goal link) | `leaderboard_opt_in = false` default; zero panic/countdown styling; multi-goal stacked bars (`MVP-026`). |
| **States (Empty / Skeleton / Offline / Error)** | `surface.card`, `surface.subtle` (skeleton), `state.offline.*`, `state.error.*`, `type.h3`, `type.body`, `type.code` (`request_id`), `radius.md`–`radius.lg`, `space.3`–`space.8` | **Empty State**, **Skeleton Loaders**, **Inline Alert Banners** (offline, error), **Buttons** (Primary upload CTA, `Retry`) | `prefers-reduced-motion` stops skeleton shimmer; partial widget errors never crash the whole page. |

---

## 7. Responsive, Accessibility & Theme-Parity Rules

### 7.1 Mobile-First Breakpoint Matrix (`bp.xs`–`bp.2xl`)

| Breakpoint Token | Viewport Width | Navigation Shell Behavior | Dashboard Grid Layout |
| :--- | :---: | :--- | :--- |
| **`bp.xs`** *(base)* | `< 640px` (`320px–639px`) | Mobile Top Bar (`56px`) + Left Slide-Over Drawer (`[=]`) | 1-col stack; Quick Actions 2×2 grid; `space.4` (`16px`) outer gutters |
| **`bp.sm`** | `640px–767px` | Mobile Top Bar + Left Slide-Over Drawer | 1-col primary stack with 2-col compact utility cards (Score + Timer) where text fits cleanly |
| **`bp.md`** | `768px–1023px` | Collapsed Icon Rail (`64px–72px`) **or** Mobile Drawer (user/viewport choice) | 8-col grid (`space.5` gutters): 2-col balanced widget pairs; Quick Actions 4-up if Devanagari/zoom allows, else 2×2 |
| **`bp.lg`** | `1024px–1279px` | Expandable Desktop Sidebar (`240px` default / `64px` collapsed) | 12-col grid (`space.6` gutters): 8-col left primary + 4-col right side column |
| **`bp.xl`** | `1280px–1535px` | Expanded Sidebar (`240px–264px`) | Comfortable 12-col grid (`max 1280px–1440px` centered inside content pane) |
| **`bp.2xl`** | `>= 1536px` | Expanded Sidebar (`264px`) | Centered `1440px` max content width with calm outer margins — never stretching widgets edge-to-edge |

### 7.2 Reflow, Zoom & Touch Targets

- **`320px` Reflow & `400%` Zoom (`WCAG 2.1 1.4.10`):** Zero horizontal page scrolling across `/dashboard`, Customize mode, Global Search modal, and Notification drawer. Action bars, pills, and 2×2 Quick Actions wrap cleanly; tables/charts introduced in future tasks scroll inside their own bordered wrappers.
- **Minimum Touch Targets (`44×44px`):** Every sidebar link, collapsed rail icon, header button, Quick Action, widget action button, Customize Up/Down/Show-Hide control, Timer control, and Toggle Switch maintains **`>= 44×44px`** hit target on touch screens (`>= 36×36px` dense desktop fallback only within WCAG `2.5.8` + generous gap) with **`>= 8px` (`space.2`)** separation.

### 7.3 Keyboard Navigation, Focus & ARIA Contracts

- **Skip Link & Landmarks:** **`Skip to main content`** first focusable link → `<header>`, `<nav aria-label="Primary">`, `<main id="main-content">`, optional `<aside>` (side column/timer), `<footer>` (minimal app footer if present). Single `<h1>` (Greeting heading).
- **Focus Indicators:** Visible `2px–3px` `accent.focus` `:focus-visible` ring (`2px` offset; double ring in HC) on every interactive item.
- **Mobile Drawer, Search Modal & Notification Drawer:** Trap `Tab`/`Shift+Tab` inside; `Escape` closes; focus restores cleanly to the exact triggering button.
- **Customize Dashboard Mode (Keyboard First):** Explicit `Move Up` / `Move Down` / `Show` / `Hide` buttons on every widget card; announce reorder results via `aria-live="polite"` (*"Due Revisions moved to position 1"*).
- **Live Regions (`aria-live`):**
  - `role="status"` (`polite`): Dashboard loaded summary, Customize reorder/hide feedback, offline→synced confirmation, study timer phase change (*do not announce every timer second!*), job stage completion.
  - `role="alert"` (`assertive`): Blocking dashboard fetch error or session-expired notice.
- **Tooltips (`WCAG 1.4.13`):** Triggered by hover **and** keyboard focus on collapsed icon-rail items and disabled offline Quick Actions; dismissible with `Escape`.

### 7.4 Motion, Four-Theme Parity & Bilingual Expansion

- **Calm Motion & `prefers-reduced-motion: reduce`:** Subtle `120ms–200ms` transitions for sidebar collapse, popovers, and widget toggle; `200ms–260ms` drawer slide. Under `prefers-reduced-motion: reduce`, degrade to instant swaps or `<= 80ms` opacity fades; stop skeleton shimmer pulse completely.
- **Four-Theme Parity (`Light`, `Dark`, `Light HC`, `Dark HC`):** Inherit Task 2.2 semantic tokens exclusively — zero hard-coded white/black assumptions, solid `2px` borders and double `:focus-visible` rings in HC, monochrome wordmark in HC, zero translucent glass blurs hiding underlying text.
- **Bilingual Expansion Tolerance (`EN` / `HI`):** Sidebar nav items, buttons, badges, and Quick Actions accommodate ~25–40% longer Hindi strings and Devanagari vertical *matras* without fixed-height `overflow: hidden` clipping, negative letter-spacing, or `text-transform: uppercase`.

---

## 8. Carried-Forward Open Questions, Deferred Items & Acceptance Criteria

### 8.1 Open Questions Preserved Intact (Zero Invented Answers)

| ID | Open Question / Unresolved Item | Dashboard & Shell Impact | Target Resolution | Tag |
| :--- | :--- | :--- | :--- | :--- |
| **`TU-OQ-07`** | **Notes vs. Summaries UX Distinction** | Recent Materials & Quick Actions label items neutrally without locking final separation. | **Tasks 2.7–2.10** UX flows | `Open Question` |
| **`TU-OQ-09`** | **Hindi Output Terminology Style** (everyday academic Hindi + inline English terms vs. formal-Hindi toggle) | Language control & bilingual copy stay general. | **Phase 2** / V1–V2 Research | `Open Question` |
| **`OQ-10` / `MVP-UNR-08`** | **Full Day-One Hindi UI Chrome Localization** | Header/drawer language control remains a **stub**; nav & widget labels allow expansion. | **Phase 2** Frontend/UX Plan | `Open Question` |
| **`TU-OQ-03` / `OQ-07` / `MVP-UNR-09`** | **Preparation Score Formula, Min Assessment Threshold, SM-2 vs. FSRS, Anti-Guessing XP Rules** | Neutral `"Not enough data yet"` state & generic SR/weak-topic/XP slots designed with zero invented numbers or algorithms. | **Phases 9–10** Analytics/SR Design | `Open Question` |
| **`TU-OQ-10`** | **Empirical Cohort Validation (V1–V3)** | School / College / Competitive dashboard profiles, density tiers, and default widget orders remain unvalidated hypotheses. | V1–V3 User Research | `Open Question` |
| **`OQ-09` / `MVP-UNR-15`** | **Exact Numerical Fair-Use Quotas & Log/Backup Retention** | Quota/rate-limit notices remain non-numeric placeholders. | Before Beta Launch | `Open Question` |

#### Related Cross-Phase Open Items Referenced Without Invented Answers

- **`TU-OQ-02`:** Active study-time measurement & idle timeout rule for Study Timer widget. **`Open Question`**
- **`TU-OQ-08`:** Goal types & burnout-safe missed-goal adjustment rules. **`Open Question`**
- **`MVP-UNR-05`:** Global search indexing engine & workspace sharing limits. **`Open Question`**
- **`MVP-UNR-11` / `SEC-OQ-02`:** Offline IndexedDB storage/sync wrapper & optional encryption model. **`Open Question`**
- **`OQ-06` / `MVP-UNR-13`:** Visual diagram & PDF export engines. **`Open Question`**

### 8.2 Explicitly Deferred from Task 2.6

| Item | Target Task / Phase | Tag |
| :--- | :--- | :--- |
| Core screen wireframes: **Workspaces & Folder Tree**, **Study Kit & Editable Materials**, **Ask AI / Doubt Solver**, **Quizzes / Question Bank / Exam Simulation**, **Revision Queue**, **Planner & Calendar**, **Saved History & Settings / Memory Inspector** | **Phase 2, Tasks 2.7–2.10** | `Deferred` |
| SVG logo/wordmark/icon artwork, React/TSX components, Tailwind/CSS, Radix wiring, Drag-and-Drop lib integration & font bundling | **Phase 3** (`Project Foundation & Frontend`) | `Deferred` |
| Live backend analytics, deterministic Preparation Score calculation, SM-2/FSRS engine, anti-guessing XP & active study-timer reporting | **Phases 9–10** (`Personalized Revision Engine` / `Dashboard & Analytics`) | `Deferred` |
| Live `@axe-core/playwright` audits, NVDA/VoiceOver screen-reader passes, `320px`/`400%` zoom QA & 4-theme screenshot diffing | **Phases 3–12** | `Deferred` |

### 8.3 Task 2.6 Acceptance Criteria (Pass/Fail Review Checklist)

| Check ID | Acceptance Criterion | Status |
| :--- | :--- | :---: |
| **`DB-AC-01`** | Documents metadata, verified upstream baselines (`daa3ea8`, `0739a00`, `731fc46`, `49c31e7`, `72c17f0`, `1f1d580`/`06111e0`), documentation-only/no-code/no-SVG/no-locked-formula boundaries, and the 5-tag taxonomy (`Approved`, `Proposed`, `Open Question`, `Deferred`, `Assumption`). | **Pass** |
| **`DB-AC-02`** | Specifies desktop & mobile ASCII wireframes for the **Global App Navigation Shell**: collapsible desktop sidebar/icon rail (`240px–264px` / `64px–72px` w/ tooltips, all 8 nav links, non-color active state), top header (`56px–64px`, search `MVP-051`, offline pill, bell `MVP-045`, theme, text-size `MVP-038`, language stub `MVP-UNR-08`, account menu), and focus-trapped mobile drawer (`< bp.lg`). | **Pass** |
| **`DB-AC-03`** | Specifies desktop (12-col, `1280px–1440px`) & mobile (`bp.xs`) ASCII wireframes and functional/honesty specs for all **8 dashboard widgets** `(a)`–`(h)`: Greeting/Profile/Customize (w/ keyboard Up/Down + Show/Hide), Quick Actions, Continue Studying (w/ inline Job Tracker), Due Revisions (`Manual`/`AI-Recommended`), Weak Topics, Preparation Score (neutral `"Not enough data yet"` + explainer + no-guarantee disclaimer), Hideable Study Timer (`25/5` + custom, `tabular-nums`, completed vs. interrupted), and Calm Opt-In Streak/Goal/Leaderboard (`leaderboard_opt_in = false` default, zero panic copy). | **Pass** |
| **`DB-AC-04`** | Adapts density (`Relaxed` / `Balanced` / `Focused Compact`) and default widget priority across **School (Classes 6–12)**, **College (UG/PG)**, and **Competitive Exam Aspirants** (`MVP-042`), explicitly tagging behavioral specifics as unvalidated `Assumption` hypotheses pending `TU-OQ-10`. | **Pass** |
| **`DB-AC-05`** | Covers all 4 key dashboard states: First-Run Empty State, Loading Skeleton (`prefers-reduced-motion`-safe), Offline / Pending Sync Mode (disabled live AI/uploads w/ tooltips), and Unexpected Error State (Retry + expandable monospace `request_id`). | **Pass** |
| **`DB-AC-06`** | Maps every shell & dashboard element strictly to **Task 2.2 semantic tokens only** (zero duplicated raw hex tables) and **Task 2.3 reusable components**, and documents `bp.xs`–`bp.2xl`, `320px`/`400%` reflow, `44×44px` touch floor, skip-to-content/ARIA/keyboard/`prefers-reduced-motion`/4-theme parity, and Devanagari expansion tolerance. | **Pass** |
| **`DB-AC-07`** | Preserves all open questions (`TU-OQ-07`, `TU-OQ-09`, `OQ-10`/`MVP-UNR-08`, `TU-OQ-03`/`OQ-07`/`MVP-UNR-09`, `TU-OQ-10`, `OQ-09`/`MVP-UNR-15`, plus `TU-OQ-02`, `TU-OQ-08`, `MVP-UNR-05`, `MVP-UNR-11`/`SEC-OQ-02`, `OQ-06`/`MVP-UNR-13`) verbatim; creates **only** `DASHBOARD_AND_NAVIGATION_DESIGN.md` (`v0.1.0` draft) with zero code/SVGs/edits to earlier files/Git write actions. | **Pass** |
| **`DB-AC-08`** | **User Review & Approval:** Formally reviewed and approved by Aditya Kumar Singh before updating tracking docs and beginning Task 2.7. | **Pass (Approved 2026-12-23)** |
