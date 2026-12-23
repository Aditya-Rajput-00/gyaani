# Quiz, Flashcard & Ask AI Interface Design: Gyaani (ज्ञानी)

**Tagline:** *Learn Smarter. Remember Better.*

---

## 1. Document Metadata, Purpose, Scope Boundaries & Taxonomy

| Attribute | Value |
| :--- | :--- |
| **Product Name** | Gyaani (ज्ञानी) |
| **Document Title** | Quiz/Exam Practice, Flashcard Review & Source-Grounded Ask AI / Doubt Solver Design — Phase 2, Task 2.8 |
| **Roadmap Phase** | Phase 2: UI/UX & Design System (14-Phase Project Roadmap) |
| **Version** | `v0.1.0` — Approved — Awaiting Git Commit/Push |
| **Status** | Approved — Awaiting Git Commit/Push (not yet Completed) |
| **Last Updated** | 2026-12-23 |
| **Upstream Baseline** | Phase 1 Completed (`daa3ea8`, closure `1d27d42`); Task 2.1 (`0739a00`, closure `9db06eb`); Task 2.2 (`731fc46`, closure `41013ad`); Task 2.3 (`49c31e7`, closure `a896b1b`); Task 2.4 (`72c17f0`, closure `8def64a`); Task 2.5 (`1f1d580`, closure `06111e0`); Task 2.6 (`3392a98`, closure `2d5b2dd`); Task 2.7 (`WORKSPACE_AND_MATERIAL_LIBRARY_DESIGN.md` `v0.1.0`, `c25d5b0`, closure `f97240a`) |
| **Next Sequential Tasks** | Phase 2, Tasks 2.9–2.10 — Detailed Revision/Planner/Calendar, History & Settings/Memory Inspector *(Not Started)* |

### 1.1 Document Purpose

This specification defines the **desktop and mobile ASCII wireframes, interaction flows, provenance/isolation cues, state matrices, semantic token mapping, reusable component mapping, and accessibility rules** for Gyaani's three primary active-learning interfaces:
1. **Quiz, Question Bank & Exam Practice** (`/practice` — quiz generator/picker, strict `Verified PYQ` / `AI-Generated` / `Student-Created` provenance separation, active quiz player + Question Palette, post-submission 5-part wrong-answer feedback, and distraction-free Exam Simulation)
2. **Flashcard Deck & Active-Recall Review** (`/revision` — deck/queue browser w/ `Manual` vs. `AI-Recommended` badges & offline-cached indicator, reduced-motion Flip-Card view w/ LaTeX + Devanagari + citations + `"Deleted User"` attribution, `44–48px` recall rating bar, and calm session-complete summary)
3. **Source-Grounded Ask AI & Multimodal Doubt Solver** (desktop side drawer/panel inside Task 2.6/2.7 workspace & mobile full-height sheet/tab — persistent Private vs. Shared Group AI pill, 5 teaching modes, `EN`/`HI` output selector, validated `chunk_id` citations, honest `"Not enough information in your materials"` fallback, max 1 YouTube URL/chat reminder, and image/handwriting Doubt Solver strip)

All three surfaces plug directly inside the **Task 2.6 persistent Global App Navigation Shell** (`DASHBOARD_AND_NAVIGATION_DESIGN.md` `v0.1.0`) and **Task 2.7 workspace/material context** (`WORKSPACE_AND_MATERIAL_LIBRARY_DESIGN.md` `v0.1.0`).

### 1.2 Explicit Scope Boundaries & Disclaimers

> [!WARNING]
> **Documentation-Only Interface Spec — Not Code, Assets, or Locked Algorithms:**
> 1. **No Implementation Code:** Contains **no** React/TSX, HTML, CSS, Tailwind configuration, JSON token exports, or state-management code (implementation belongs in **Phase 3**).
> 2. **No Generated Visual Assets:** Contains **no** SVG icons, badges, diagrams, or rendered math images. Layouts use ASCII structural wireframes only.
> 3. **No Locked Spaced-Repetition, Grading, or RAG Threshold Choices:** **SM-2 vs. FSRS** and exact recall-interval labels (`OQ-08` / `MVP-UNR-09`), short-answer rubric grading scale (`AI-OQ-04`), OCR/HWR low-confidence threshold (`AI-OQ-02`), RAG `insufficient_context` cutoff (`AI-OQ-03`), Preparation Score threshold (`TU-OQ-03` / `OQ-07`), and wrong-answer drill sourcing/quotas (`TU-OQ-04`) remain **`Open Question`** items.
> 4. **No Silent Resolution of Open Questions:** Unresolved items (`TU-OQ-03`, `TU-OQ-04`, `TU-OQ-05`, `TU-OQ-07`, `TU-OQ-09`, `TU-OQ-10`, `OQ-07`, `OQ-08`, `OQ-10`, `MVP-UNR-08`, `MVP-UNR-09`, `AI-OQ-02`, `AI-OQ-03`, `AI-OQ-04`) are preserved verbatim in Section 8.
> 5. **Not Accessibility, Security, or AI-Quality Certification:** Grounding, `MEM-004` isolation, keyboard/ARIA, and 4-theme rules reflect approved contracts; live verification (`@axe-core/playwright`, `DS-01`–`DS-08` AI benchmarks, `320px`/zoom QA) happens in **Phases 3–12**.

### 1.3 Decision Classification Taxonomy

| Tag | Meaning |
| :--- | :--- |
| **`Approved`** | Product requirement, provenance rule, isolation boundary, 5-part feedback, teaching mode, or accessibility rule finalized in Phase 1 or Tasks 2.1–2.7. |
| **`Proposed`** | Recommended wireframe layout, panel placement, shortcut, or draft microcopy awaiting Task 2.8 approval. |
| **`Open Question`** | Unresolved algorithm, threshold, grading scale, localization, exam-pattern depth, or terminology decision preserved verbatim without invented answers. |
| **`Deferred`** | Assigned to Tasks 2.9–2.10, Phase 3 assets/code, Phases 7–9 AI/assessment backend, or Phases 3–12 live QA. |
| **`Assumption`** | Unvalidated premise about quiz/flashcard pacing, drawer ergonomics, or cohort study habits (`TU-OQ-10`). |

---

## 2. Quiz, Question Bank & Exam Practice (`/practice`)

*(Reuses Task 2.6 persistent shell — sidebar highlights **`Question Bank / Exam Practice`**. During **Exam Simulation** (`MVP-053`), the sidebar and gamification chrome may collapse into a calm distraction-free header per Task 2.2 Sec. 5.3.)*

### 2.1 Desktop Quiz Generator & Question Bank Picker (`>= bp.lg`, 12-Col Grid)

```text
+-----------------------------------------------------------------------------+
| Practice & Question Bank      [+ Generate Quiz] [Custom Set] [Test History] |
| Role note: Shared WS Owner/Editor can generate shared quizzes; Viewer takes |
|            quizzes privately or generates in Personal Workspace.            |
|-----------------------------------------------------------------------------|
| TABS: [ Generate Quiz* ]  [ Question Bank ]  [ Bookmarks ]  [ Mock Exams ]  |
|-----------------------------------------------------------------------------|
| QUIZ GENERATOR (8 col)                         | PREVIEW & GUARDS (4 col)   |
| Topic / Material: [ Optics Ch. 2 (PDF)    v ]  | Source Provenance Key:     |
| Questions: [ 10 v ]   Difficulty: [ Medium v ] | [Shield] Verified PYQ      |
| Formats: [x] MCQ  [x] True/False               |   (Official exam/year)     |
|          [x] Short Answer (rubric preview)     | [Spark]  AI-Generated      |
|   *Pattern-dependent formats (MSQ/NAT/Case/    |   (Never labeled PYQ!)     |
|    Long Answer/Coding) shown per verified      | [Pencil] Student-Created   |
|    exam pattern when selected (MVP-034).       |                            |
| Output Lang: [ EN | HI ]  Mode: [ Exam    v ]  | [!] Pattern Notice:        |
| [x] Timed mode (optional): [ 20 ] min          |  "Exam pattern uncertain/  |
|                                                |   outdated? Confirm before |
| [  Generate Practice Quiz ->  ]                |   starting (MVP-052)."     |
+------------------------------------------------+----------------------------+
| Question Bank Filters (when on Question Bank tab — MVP-034):                |
| [Exam] [Board/Univ] [Subject] [Chapter] [Topic/Subtopic] [Diff] [Fmt] [Year]|
| Showing 20 of 142  •  [Retry Incorrect Questions]  [Prev] [1] [2] [Next]    |
+-----------------------------------------------------------------------------+
```

### 2.2 Active Quiz-Taking View & Question Palette (Desktop `>= bp.lg`)

```text
+-----------------------------------------------------------------------------+
| Practice Quiz: Optics Ch. 2   Q 3 / 10   [Difficulty: Medium]   [Bookmark*] |
| Provenance: [Spark] AI-Generated  (or [Shield] Verified PYQ • JEE Main 2024 |
|                                    or [Pencil] Student-Created)  +1 / -0.33 |
+-------------------------------------------+---------------------------------+
| QUESTION CARD (8 col)                     | QUESTION PALETTE (4 col)        |
|                                           | Legend (shape + border + label):|
| If net electric flux through a closed     | [#] Answered  [^] Flagged       |
| surface is zero, what follows?            | [ ] Unanswered [>] Current      |
| (LaTeX renders cleanly: $\oint \vec{E}\cdot|                                 |
|  d\vec{A} = 0$)                           |  [#1] [#2] [>3] [^4] [ 5]       |
|                                           |  [ 6] [ 7] [ 8] [ 9] [10]       |
|  ( ) A.  E = 0 everywhere                 |                                 |
|  (o) B.  Net enclosed charge is zero      | Answered: 2 • Flagged: 1        |
|  ( ) C.  No charges exist outside         | Remaining: 7 (tabular-nums)     |
|  ( ) D.  Flux is constant                 |                                 |
|                                           | [ Mark for Review ]             |
| (Short Answer variant: Auto-grow textarea | [ Clear Response ]              |
|  + draft saved hint + rubric shown ONLY   |                                 |
|  after submission per AIR-006.)           |                                 |
|                                           |                                 |
| [ <- Previous ]         [ Save & Next -> ]| [ Submit Quiz -> ]              |
+-------------------------------------------+---------------------------------+
```

### 2.3 Post-Submission 5-Part Wrong-Answer Feedback (`MVP-033`, Desktop & Mobile)

```text
+-----------------------------------------------------------------------------+
| Q 3  [X Your choice — Incorrect]   [Spark] AI-Generated   (-0.33 marks)     |
|-----------------------------------------------------------------------------|
| (1) SUBMITTED vs. CORRECT ANSWER                                            |
|     • Your answer:    A. E = 0 everywhere                                   |
|     • Correct answer: B. Net enclosed charge is zero                        |
|     *(Short Answer variant shows expected-answer rubric points + AI-assisted|
|       semantic feedback; exact rubric scale open under AI-OQ-04.)*          |
|                                                                             |
| (2) EXPLANATION                                                             |
|     By Gauss's Law ($\oint \vec{E}\cdot d\vec{A} = q_{\text{enc}} /       |
|     \varepsilon_0$), zero net flux implies total enclosed charge is zero —  |
|     individual field lines may still enter and exit the surface.            |
|                                                                             |
| (3) WEAK-CONCEPT LINK                                                       |
|     Topic: [ Gauss's Law & Flux Symmetry -> Review Notes ]                  |
|                                                                             |
| (4) VALIDATED SOURCE REFERENCE                                              |
|     [ p. 3 — Physics_Notes.pdf ]  (Click -> Snippet Popover / Bottom Sheet) |
|                                                                             |
| (5) TARGETED NEXT PRACTICE ACTION                                           |
|     [ Practice 3 similar questions ] *(Reserve vs. on-demand: TU-OQ-04 open)|
+-----------------------------------------------------------------------------+
```

### 2.4 Mobile Quiz View (`bp.xs`, `320px–639px`, Single-Column Stack)

```text
+-----------------------------------+
| Practice: Optics Ch. 2    Q 3/10  |
| [Spark] AI-Generated • Medium     |
| [Palette (3/10) v]   [Bookmark]   | <- Palette opens in Bottom Sheet
|-----------------------------------|
| If net electric flux through a    |
| closed surface is zero...         |
| +-------------------------------+ |
| | ( ) A. E = 0 everywhere       | | <- min-h 48px touch cards
| +-------------------------------+ |
| +-------------------------------+ |
| | (o) B. Net enclosed charge=0  | |
| +-------------------------------+ |
| [Mark Review] [Clear]             |
| [<- Prev]        [Save & Next ->] |
| [        Submit Quiz ->         ] |
+-----------------------------------+
```

### 2.5 Optional Exam Simulation Layout (`MVP-053`)

```text
+-----------------------------------------------------------------------------+
| [Distraction-Free Header] JEE Mock 01   Sections: [Physics*][Chem][Math]    |
| Time left: 01:42:18 (tabular-nums — calm, NO red panic flash!)  [Submit v]  |
+-----------------------------------------------------------------------------+
| (Sidebar, streaks, XP, and Ask AI remain hidden/collapsed during Exam Sim.) |
| Active question + Mark for Review + Section Submit + Palette (`44px` touch).|
+-----------------------------------------------------------------------------+
| CONFIRM SUBMISSION MODAL (Focus trapped; Cancel receives default focus)     |
|   Section Physics:  18 Answered • 2 Marked for Review • 5 Unanswered        |
|   "Timer auto-submits when it reaches 00:00:00. Are you sure?"              |
|   [ Cancel (Continue Exam) ]                        [ Confirm & Submit ]    |
+-----------------------------------------------------------------------------+
```

- **Strict Provenance Separation (`Approved` — `MVP-052`):**
  - **`Verified PYQ` (`verified_pyq`):** `state.info.*` + shield/check-badge icon + `"Verified PYQ"` (+ exam/year, read-only to student edits).
  - **`AI-Generated` (`ai_generated`):** `surface.subtle` + `border.default` + spark/node icon + `"AI-Generated"`. **Never** borrows the shield icon or `state.info.*` verified badge tone (`is_official_pyq_verified = false`).
  - **`Student-Created` (`student_created`):** `state.success.*` + pencil/user icon + `"Student-Created"`.
- **Role & Privacy Rules (`Approved` — `COMM` Sec. 5.3, `MEM-004`):** `Owner`/`Editor` can generate shared workspace quizzes; `Viewer` takes workspace quizzes **privately** (`EXAM_ATTEMPT` and `ATTEMPT_RESPONSE` belong strictly to `user_id`, never visible to workspace peers or Group AI).
- **Calm Timing & Pattern Confirmation:** Zero pulsing red banners or countdown panic clocks. When an exam pattern is uncertain or outdated (`needs_confirmation_warning = true`), show a dashed `state.uncertainty.*` confirmation prompt before starting (`MVP-052`). *(Specialized competitive exam pattern depth remains tracked under `TU-OQ-05`.)*

---

## 3. Flashcard Deck & Active-Recall Review (`/revision`)

*(Reuses Task 2.6 persistent shell — sidebar highlights **`Revision Queue`**.)*

### 3.1 Desktop Deck Browser & Active Flip-Card View (`>= bp.lg`)

```text
+-----------------------------------------------------------------------------+
| Revision Queue & Flashcards          [+ New Card] [Generate Deck] [Filter v]|
|-----------------------------------------------------------------------------|
| DECK / QUEUE BROWSER (list/cards)                                           |
| • Electrostatics — 6 due      [Manual]          [Offline copy]   [Review ->]|
| • Gauss's Law Terms — 4 due   [AI-Recommended]  [Offline copy]   [Review ->]|
| • Optics Formulas — 0 due     [Manual]          [Online only*]   [Browse]   |
+-----------------------------------------------------------------------------+
| ACTIVE REVIEW SESSION: Gauss's Law Terms     Card 2 / 6  [===--->      ]    |
|-----------------------------------------------------------------------------|
|         +---------------------------------------------------------+         |
|         |  [FRONT / BACK]    Topic: Electric Flux     [Edit] [p.2]|         |
|         |                                                         |         |
|         |   विद्युत फ्लक्स (Electric Flux) का SI मात्रक क्या है?     |         |
|         |                                                         |         |
|         |   (Flipped Back Face):                                  |         |
|         |   $\text{N}\cdot\text{m}^2/\text{C}$  या  $\text{V}\cdot\text{m}$ |
|         |                                                         |         |
|         |   [p. 2 — Physics_Notes.pdf]     Ed: Deleted User • v2  |         |
|         |              (Space / Enter to flip)                    |         |
|         +---------------------------------------------------------+         |
|                                                                             |
|         Before flip:   [        Show Answer (Space)        ]                |
|         After flip (44-48px height; SM-2 vs. FSRS labels OPEN — OQ-08):     |
|         [ 1: Again ]   [ 2: Hard ]   [ 3: Good ]   [ 4: Easy ]              |
|         *(Exact 3- vs. 4-button scale & next-interval hints pending         |
|           OQ-08 / MVP-UNR-09 — do not lock fixed algorithm math in UI.)*    |
+-----------------------------------------------------------------------------+
| CALM SESSION COMPLETE SUMMARY (replaces card when queue finishes)           |
|   Session complete • 6 of 6 cards reviewed  •  Time: 04:12 (tabular-nums)   |
|   "Saved to your review queue. Come back when your next set is due."        |
|   *(NO streak-danger banners, NO confetti bursts, NO guilt copy.)*          |
|   [ Back to Revision Queue ]                    [ Return to Dashboard ]     |
+-----------------------------------------------------------------------------+
```

### 3.2 Mobile Active Review View (`bp.xs`, `320px–639px`)

```text
+-----------------------------------+
| <- Gauss's Law       Card 2 / 6   |
| [===--->              ]  [Offline]|
|-----------------------------------|
| +-------------------------------+ |
| | FRONT         [Edit]   [p. 2] | |
| |                               | |
| | विद्युत फ्लक्स (Electric Flux) | |
| | का SI मात्रक क्या है?           | |
| |                               | |
| | (Tap card or button to flip)  | |
| | Ed: Deleted User • v2         | |
| +-------------------------------+ |
|                                   |
| (After flip — 2x2 grid, 44-48px): |
| [ 1: Again ]      [ 2: Hard ]     |
| [ 3: Good  ]      [ 4: Easy ]     |
| *(Scale pending OQ-08/MVP-UNR-09)*|
+-----------------------------------+
```

### 3.3 Flashcard & Active-Recall Rules

- **`Manual` vs. `AI-Recommended` Provenance (`Approved` — `MVP-023`):** Deck/queue rows display clear text+icon pills distinguishing student-selected **`Manual`** decks from **`AI-Recommended`** due queues. Students can freely override AI priority.
- **Reduced-Motion Flip (`Approved` — Task 2.2/2.3):** Standard click/tap or `Space`/`Enter` triggers a calm `200ms–260ms` flip; under **`prefers-reduced-motion: reduce`**, switches to an **instant swap / `<= 80ms` fade**. Screen readers announce only the currently visible face (`aria-hidden` on hidden face) without double-reading.
- **Bilingual + LaTeX + Attribution (`Approved` — `LR-005`–`006`, Task 1.6):** Devanagari *matras* and KaTeX expressions share generous mixed-script line heights (`1.70`). Inline `chunk_id` citation chip (`[p. 2]`) opens source snippet popover/bottom sheet (`"Source removed"` if deleted). Individual card edits record lightweight **`FLASHCARD_REVISION`** rows (`MVP-010`, `011`) preserving stable `flashcard_id` and private `REVISION_SCHEDULE` — attributing removed shared-workspace editors as **`"Deleted User"`** (`ON DELETE SET NULL`).
- **Offline Playability (`Approved` — `MVP-029`, `047`):** Previously cached decks show `[Offline copy]` badge and stay reviewable offline across reloads. Recall ratings append to the account-scoped IndexedDB queue with UUIDv4 `client_event_id` for idempotent sync via `POST /api/v1/sync/batch` on reconnect.

---

## 4. Source-Grounded Ask AI & Multimodal Doubt Solver

*(Mounted as a **right-hand Side Drawer / Split Panel** inside Task 2.7's Learning Workspace on `>= bp.lg`, or accessible as a **full-height Bottom Sheet / dedicated tab** on `bp.xs`–`bp.md` — reusing the Task 2.6 shell and active workspace sources.)*

### 4.1 Desktop Side Drawer / Panel (`>= bp.lg`, `400px–480px` Docked or Dedicated View)

```text
+-------------------------------------------------------+
| Ask AI & Doubt Solver            [Expand] [History] [X]|
|-------------------------------------------------------|
| [Lock] Private Individual AI — Only you can see this  |
|   (or in shared room:                                 |
|   [Group] Shared Group AI — Personal memory off)      |
|   *Viewer in shared room: Group AI read-only; switch  |
|    to Private Individual AI to ask personally.*       |
|-------------------------------------------------------|
| Sources: [Optics_Ch2.pdf] [+ Attach YT (0/1)]         |
| Mode: [Explain][Deep][Socratic*][Exam][Quick Rev.]    |
| Output: [ EN | HI* ]  (TU-OQ-09 style open)           |
|-------------------------------------------------------|
| YOU: Explain Gauss's Law symmetry from our notes.     |
|                                                       |
| GYAANI [Socratic • HI]:                               |
| गॉस के नियम के लिए Gaussian surface चुनते समय         |
| **symmetry** सबसे महत्वपूर्ण है। यदि spherical charge  |
| distribution लें, तो $E$ सतह पर समान क्यों रहता है?   |
| Source: [ p. 4 — Physics_Notes.pdf ]  (validated ID)  |
|                                                       |
| -- Fallback when context missing (AIR-002/AI-OQ-03) - |
| + - - - - - - - - - - - - - - - - - - - - - - - - - + |
| | [?] Not enough information in your materials      | |
| |     to answer this reliably. Upload relevant notes| |
| |     or adjust your question. (Zero invented facts)| |
| + - - - - - - - - - - - - - - - - - - - - - - - - - + |
|                                                       |
| -- Doubt Solver: Image / Handwriting Upload Strip --- |
| + - - - - - - - - - - - - - - - - - - - - - - - - - + |
| | [!] Low handwriting/OCR confidence on line 2.     | |
| |     Verify recognized text before trusting steps. | |
| |     [ Edit recognized text ]  (AI-OQ-02 open)     | |
| + - - - - - - - - - - - - - - - - - - - - - - - - - + |
|-------------------------------------------------------|
| [Img: Doubt] [YT: 0/1*] [Type doubt or question...]   |
|   *Max 1 YouTube link per chat (caption-accessible).  |
|   [ Send -> ]   (Streaming SSE optional — Proposed)   |
+-------------------------------------------------------+
```

### 4.2 Mobile Sheet / Dedicated View (`bp.xs`, `320px–639px`)

```text
+-----------------------------------+
| [===] Ask AI / Doubt Solver   [X] | <- Full-height Sheet (max 92vh)
| [Lock] Private — Only you         |
| [Mode: Socratic v] [Out: HI v]    | <- Mode opens Bottom Sheet list
| [Sources: 1 PDF • 0/1 YT]         |
|-----------------------------------|
| GYAANI [Socratic • HI]:           |
| गॉस के नियम के लिए symmetry...     |
| [p. 4]  <- Tap -> Bottom Sheet    |
|            excerpt + Jump Source  |
|                                   |
| [?] Not enough info in materials  |
|     (if insufficient_context)     |
|-----------------------------------|
| [Img] [YT] [Ask or upload...] [>] | <- min 16px input font (no zoom)
+-----------------------------------+
```

### 4.3 Grounding, Context Isolation & Multimodal Rules

| Capability | Specification & Honesty Guardrails | Source / Open Item | Tag |
| :--- | :--- | :--- | :--- |
| **Persistent AI Context Pill** | Pinned permanently in Ask AI / Doubt Solver header: **`Private Individual AI — Only you can see this`** (`surface.card` + lock icon) vs. **`Shared Group AI — Personal memory off`** (`state.info.*` + group icon). `Owner`/`Editor` can prompt Group AI; `Viewer` sees Group AI read-only and uses Private Individual AI freely. Zero private memory, weak topics, or Preparation Scores ever leak into Group AI (`private_memory_applied = false`). | `MVP-017`, `018`, `MEM-004`; `COMM` Sec. 5.3, 7.1 | `Approved` |
| **5 Teaching Modes & `EN`/`HI` Selector** | Switches smoothly among **Explain**, **Deep Learning**, **Socratic**, **Exam**, and **Quick Revision** (desktop pills / mobile Bottom Sheet) with a subtle mode-divider tag in thread history. Independent `EN`/`HI` output supports `EN->EN`, `HI->HI`, `EN->HI`, `HI->EN` while keeping LaTeX/units intact (`LR-003`–`005`). | `MVP-002`, `022`; **`TU-OQ-09`** *(Open)* | `Approved` *(modes/lang)* / `Open Question` *(`TU-OQ-09`)* |
| **Validated `chunk_id` Citation Chips** | Chips (`p. 4`, `Slide 6`, `08:42`, `Note §2`) render **only** for backend-validated `chunk_id`s (`verified_by_backend = true`). Popover (`>= bp.md`) / Bottom Sheet (`< bp.md`) shows excerpt, doc title, subtle monospace `chunk_id`, and `Jump to Source`. Shows **`"Source removed"`** (`source_unavailable = true`) if source text was purged while chat remains. | `MVP-009`, `AIR-002`; `SOURCE_CITATION` | `Approved` |
| **Honest Insufficient-Context Fallback** | Dashed `state.uncertainty.*` banner displaying **`"Not enough information in your materials"`** when `generation_status = 'insufficient_context'`. Zero fabricated outside facts. Numeric similarity cutoff stays open. | `MVP-003`, `049`, `AIR-003`; **`AI-OQ-03`** *(Open)* | `Approved` *(UX)* / `Open Question` *(`AI-OQ-03`)* |
| **Max 1 YouTube URL Per Chat** | Compact inline chip counter **`YT: 0/1`** (disables second link with polite tooltip: *"Only one YouTube video link can be attached per chat — combinable with uploaded docs."*). Clearly notes accessible captions are required; no audio/video file uploads (`.mp3`/`.mp4`/`.wav`). | `MVP-007`, `008`; `COMM` Sec. 4.3 | `Approved` |
| **Multimodal Doubt Solver Strip** | Accepts typed questions, **uploaded images, handwritten notes/equations, and diagrams** (`MVP-035`). Structured solution returns: step-by-step solution, underlying concepts, calculations, simpler explanation, and similar practice prompt (`COMM` Sec. 7.3). Dashed low-confidence caution banner surfaces **`"Edit recognized text"`** when OCR/HWR confidence is low. | `MVP-006`, `035`, `049`; **`AI-OQ-02`** *(Open)* | `Approved` *(UX)* / `Open Question` *(`AI-OQ-02`)* |
| **Streaming vs. Sync Response** | Standard synchronous JSON (`stream: false`) is baseline; optional FastAPI SSE (`stream: true`) delivers `delta` text mid-stream and validates all `chunk_id` citations **before** emitting final references in `event: completed`. | `COMM` Sec. 7.1 | `Proposed` *(SSE)* |

---

## 5. Key Interactive States (ASCII & Matrix)

### 5.1 Empty Queue / Question Bank State

```text
+-----------------------------------------------------------------------------+
|  [Minimal Quiz / Card Icon]                                                 |
|  No quizzes or due flashcards here yet                                      |
|  Upload a note, slide deck, or PDF (or browse Verified PYQs) to start       |
|  practicing with source-grounded explanations.                              |
|  [ Upload Material ]   [ Generate First Quiz ]   [ Browse Question Bank ]   |
+-----------------------------------------------------------------------------+
```

### 5.2 Generating / Processing Job Tracker (Canonical `/api/v1/jobs/{job_id}`)

- Used for quiz generation, flashcard deck generation, and heavy multimodal Doubt Solver jobs (`HTTP 202 Accepted` — no fake `%` timers!):

| Canonical State | Visual Badge & Cue (`WCAG 1.4.1`) | Allowed User Action |
| :--- | :--- | :--- |
| **`queued`** | Neutral pill + clock icon: *"Queued — waiting to start"* | `Cancel` |
| **`processing`** | `state.info.*` pill + sub-stage stepper (`Queued -> Analyzing sources -> Generating -> Validating citations -> Ready`) + real `%` or calm indeterminate bar | `Cancel` |
| **`completed`** | `state.success.*` + check icon: *"Ready"* | `Start Quiz` / `Open Deck` / `View Solution` |
| **`failed`** | `state.error.*` + cross icon + plain actionable reason + subtle `request_id` | `Retry` *(if `retryable: true`)* / `Dismiss` |
| **`cancelled`** | `state.insufficient.*` neutral pill: *"Cancelled by you"* | `Remove` / `Generate again` |

### 5.3 Offline / Cached Mode (`MVP-029`, `MVP-047`)

- Persistent `state.offline.*` banner: *"Offline — Cached flashcards remain playable and sync safely when you reconnect. Ask AI, Doubt Solver, live grading, and quiz generation require internet access."*
- **Allowed Offline:** Playing cached flashcard decks (ratings queued locally with `client_event_id`), reading saved explanations/summaries.
- **Disabled Offline (w/ explanatory tooltip):** **Ask AI**, **Doubt Solver** (incl. image/handwriting upload), **Live Short-Answer Grading**, **Quiz / Deck Generation**, and **Group AI**.

### 5.4 Unexpected Error State

- Inline `state.error.*` card inside affected panel (never blanks surrounding shell or loses student's typed draft/selected answers): plain-language cause + **`Retry`** button + expandable monospace **`request_id`** (`type.code`) — **zero** stack traces or raw model/DB payloads.

---

## 6. Token & Component Mapping Table

All mappings strictly use **Task 2.2 semantic tokens** (`DESIGN_SYSTEM_TOKENS_AND_RULES.md` `v0.1.0`) and **Task 2.3 reusable components** (`UI_COMPONENTS_AND_INTERACTION_PATTERNS.md` `v0.1.0`) — **zero duplicated raw hex tables** for guaranteed **Light**, **Dark**, **Light HC**, and **Dark HC** parity.

| Surface / Element | Task 2.2 Semantic Tokens Used | Task 2.3 Reusable Components Used | Key Rules |
| :--- | :--- | :--- | :--- |
| **Quiz Generator & Question Bank** | `surface.canvas`, `surface.card`, `surface.subtle`, `border.default`, `state.info.*` (`Verified PYQ`), `state.success.*` (`Student-Created`), `state.uncertainty.*` (pattern confirm), `accent.bg`, `type.h1`–`type.h3`, `type.badge`, `radius.md`–`radius.lg`, `space.2`–`space.6` | **Tabs**, **Select / Combobox**, **Checkbox**, **Toggle Switch**, **Provenance Badges** (3 distinct), **Low-Confidence / Pattern Banner**, **Pagination**, **Buttons** | Task 2.6 shell reused; `Owner`/`Editor` vs. `Viewer` quiz-gen guard; explicit pagination counts. |
| **Active Quiz Card, Palette & Exam Sim** | `surface.card`, `surface.elevated`, `border.default`, `border.strong`, `accent.focus`, `state.success.*`, `state.error.*`, `text.primary`, `type.body`, `type.h2` (`tabular-nums`), `radius.md`–`radius.xl`, `elevation.1`, `elevation.3` | **Quiz Question Card**, **Option Rows** (`min-h 48px`), **Textarea** (Short Answer), **Question Palette Strip**, **Modal Dialog** (confirm submit), **Study Timer Strip** (calm Exam Sim), **Buttons** | Zero panic flashing red timer; `Cancel` default focus on confirm-submit; non-color palette states. |
| **5-Part Wrong-Answer Feedback** | `surface.card`, `surface.subtle`, `border.subtle`, `state.error.*`, `state.success.*`, `type.body`, `type.badge`, `type.code` (`chunk_id`), `radius.sm`–`radius.lg`, `space.2`–`space.5` | **5-Part Explanation Block**, **Source Citation Chips + Popover/Bottom Sheet**, **Buttons** (targeted next practice) | Shown strictly post-submission; validated `chunk_id` only; rubric shown post-submit (`AIR-006`). |
| **Flashcard Browser, Flip Card & Summary** | `surface.card`, `surface.subtle`, `border.default`, `state.info.*` (`AI-Recommended`), `state.offline.*`, `accent.bg`, `type.body.lg` (`1.70` mixed-script LH), `type.caption`, `radius.xl`, `elevation.1`, `space.3`–`space.6` | **Study Card**, **Flashcard Component** (reduced-motion flip + `44–48px` rating bar), **Badge Pills** (`Manual` / `AI-Recommended` / `Offline`), **Source Citation Chips**, **Progress Bar** (`tabular-nums`) | `prefers-reduced-motion` instant swap; `"Deleted User"` attribution; `OQ-08` scale kept open. |
| **Ask AI Drawer & Doubt Solver** | `surface.elevated`, `surface.card`, `surface.subtle`, `state.info.*` (`Shared Group AI`), `state.uncertainty.*` (dashed OCR & insufficient context), `border.default`, `border.strong`, `type.body.lg` (`60–75ch`), `type.code`, `radius.md`–`radius.xl`, `elevation.3` | **Slide-Over Drawer** (`>= bp.lg`) / **Mobile Bottom Sheet** (`< bp.md`), **AI Context Pill**, **Teaching Mode Selector**, **Source Citation Chips**, **Low-Confidence / Insufficient-Context Banner**, **File Dropzone** (doubt image), **Textarea**, **Buttons** | `MEM-004` isolation; `YT: 0/1` cap; `"Not enough information..."` fallback; `16px` min mobile input. |
| **States (Empty / Job / Offline / Error)** | `surface.card`, `state.info.*`, `state.success.*`, `state.error.*`, `state.insufficient.*`, `state.offline.*`, `type.h3`, `type.body`, `type.code` (`request_id`), `radius.md`–`radius.lg`, `space.3`–`space.8` | **Empty State**, **Processing Job Status Tracker**, **Inline Alert Banners**, **Tooltips** (offline disabled reason), **Buttons** (`Retry`, `Cancel`) | No fake `%` timers; draft/answers preserved on error; partial failures stay scoped. |

---

## 7. Responsive, Accessibility & Theme-Parity Rules

### 7.1 Mobile-First Breakpoint Matrix (`bp.xs`–`bp.2xl`)

| Breakpoint Token | Viewport Width | `/practice` Quiz & Exam Sim | `/revision` Flashcards | Ask AI & Doubt Solver |
| :--- | :---: | :--- | :--- | :--- |
| **`bp.xs`** *(base)* | `< 640px` (`320px–639px`) | 1-col stack; `48px` option cards; Palette in Bottom Sheet; full-width Submit | Centered card; 2×2 recall rating grid (`44–48px`) | Full-height Bottom Sheet (`max 92vh`); Mode Selector Bottom Sheet; Citation Bottom Sheet |
| **`bp.sm`** | `640px–767px` | 1-col card; wrapping compact Palette strip | Centered card (`max-w 560px`); 2×2 or 4-up rating bar | Full-height Sheet or dedicated tab |
| **`bp.md`** | `768px–1023px` | 8-col stack + inline Palette below/beside | Centered card (`max-w 600px`); 4-up rating bar | Slide-Over Drawer (`420px`) overlaying reader |
| **`bp.lg`** | `1024px–1279px` | 12-col: 8-col Question + 4-col Palette | Centered card (`max-w 640px`); 4-up rating bar w/ `1–4` hints | Docked right Side Drawer (`400px–440px`) or dedicated view |
| **`bp.xl`–`bp.2xl`** | `>= 1280px` (`1440px` max) | Spacious 8+4 col grid (Exam Sim centered distraction-free) | Spacious centered card w/ subtle side queue summary | Docked Side Panel (`440px–480px`) or wide dedicated view (`60–75ch` prose) |

### 7.2 Reflow, Zoom & Touch Targets

- **`320px` Reflow & `400%` Zoom (`WCAG 2.1 1.4.10`):** Zero page-level horizontal scrolling across `/practice`, `/revision`, Exam Simulation, Question Bank filters, and Ask AI. Wide **LaTeX equations**, **tables**, and **Question Bank filter rows** wrap cleanly or scroll strictly inside their own bordered container with keyboard-accessible scroll focus.
- **Minimum Touch Targets (`44×44px`):** Every quiz option (`min-h 48px`), palette square (`>= 44×44px` touch / `>= 36×36px` dense desktop), bookmark/mark-for-review toggle, **`44–48px` flashcard recall rating buttons**, citation hit area (`>= 24px` visual w/ expanded tap padding), teaching-mode pill, image-attach button, and modal/drawer close button maintains **`>= 8px` (`space.2`)** gap.

### 7.3 Keyboard Shortcuts, Focus & ARIA Contracts

| Surface | Keyboard Shortcuts / Behavior | Focus & ARIA Contract |
| :--- | :--- | :--- |
| **Quiz & Exam Sim** | `ArrowUp`/`ArrowDown` moves inside option radiogroup (`role="radiogroup"`); `Space`/`Enter` selects; `Tab` moves to Mark for Review / Palette / Next | `aria-pressed` on Bookmark & Mark for Review; confirm-submit Modal traps focus, defaults focus to **`Cancel`**, restores focus on `Escape`. |
| **Flashcards** | **`Space`/`Enter`** flips active card; **`1–4`** rates recall *only after back face revealed* (**disabled while typing in inputs/modals!**) | Hidden face carries `aria-hidden="true"` so screen readers read only visible face; session-complete summary receives focus cleanly. |
| **Ask AI / Doubt Solver** | **`Enter`** (or `Ctrl+Enter` for multiline draft) sends message; **`Escape`** closes Side Drawer / Bottom Sheet / Citation Popover | Focus trapped on mobile Sheet/Modal; restores to triggering button on close; `16px` (`type.body`) min input size prevents mobile auto-zoom. |
| **Live Regions (`aria-live`)** | `role="status"` (`polite`): Quiz answer saved, job stage updates, card flip (*"Answer shown"*), offline→synced toast, citation loaded. `role="alert"` (`assertive`): Blocking API error, Exam Sim auto-submit warning, invalid doubt image. | Visible `2px–3px` `accent.focus` `:focus-visible` ring on every control (double ring in HC). **Never announce every timer second!** |

### 7.4 Motion, Four-Theme Parity & Bilingual Expansion

- **Calm Motion & `prefers-reduced-motion: reduce`:** Subtle `120ms–200ms` transitions for menus/drawers/popovers; `200ms–260ms` flashcard flip. Under `prefers-reduced-motion: reduce`, flashcard flips, drawers, and job indicators degrade to instant swaps or `<= 80ms` fades.
- **Four-Theme Parity (`Light`, `Dark`, `Light HC`, `Dark HC`):** Inherit Task 2.2 semantic tokens exclusively — solid `2px` borders and double `:focus-visible` rings in HC; monochrome icons/badges; strict non-color cues (`WCAG 1.4.1`) on provenance, palette, quiz correctness, and AI context pills.
- **Devanagari & LaTeX Expansion Tolerance:** Mixed `EN + HI + Math` stems, MCQ options, flashcard faces, citation labels, and 5-part explanations use generous line heights (`1.65–1.75`) with **zero** fixed-height `overflow: hidden` clipping, negative letter-spacing, or `text-transform: uppercase` on Devanagari.

---

## 8. Carried-Forward Open Questions, Deferred Items & Acceptance Criteria

### 8.1 Open Questions Preserved Intact (Zero Invented Answers)

| ID | Open Question / Unresolved Item | Interface Impact | Target Resolution | Tag |
| :--- | :--- | :--- | :--- | :--- |
| **`TU-OQ-03` / `OQ-07`** | **Preparation Score Formula, Min Threshold & Weak-Topic Cutoffs** | Weak-concept link & analytics readouts avoid invented thresholds or formula weights. | **Phases 9–10** Analytics Design | `Open Question` |
| **`TU-OQ-04`** | **Wrong-Answer Additional Practice Mechanics & Quotas** | 5-part feedback action #5 (*"Practice 3 similar questions"*) leaves reserve vs. on-demand AI generation & quota count open. | **Phase 9** / Cost Calibration | `Open Question` |
| **`TU-OQ-05`** | **Competitive Exam Question-Pattern Depth** | Generator notes pattern-dependent exam formats (`MVP-034`) without locking rollout sequence of MSQ/NAT/assertion-reason/comprehension templates. | **Phase 9** / V4 Catalog | `Open Question` |
| **`TU-OQ-07`** | **Notes vs. Summaries UX Distinction** | Weak-concept *"Review Notes"* link stays neutral pending final Notes vs. Summaries differentiation. | UX Research / **Phase 2** | `Open Question` |
| **`TU-OQ-09`** | **Hindi Output Terminology Style** (everyday academic Hindi + inline English terms vs. formal-Hindi toggle) | `EN` / `HI` selector inside Quiz, Flashcard, and Ask AI stays general without locking terminology sub-modes. | **Phase 2** / V1–V2 Research | `Open Question` |
| **`TU-OQ-10`** | **Empirical Cohort Validation (V1–V3)** | Pacing, drawer ergonomics, and cohort question-count defaults remain unvalidated hypotheses. | V1–V3 User Research | `Open Question` |
| **`OQ-08` / `MVP-UNR-09`** | **SM-2 vs. FSRS Algorithm, Recall Scale, Reminder Channel & Anti-Guessing XP** | Flashcard rating bar (`44–48px`) leaves 3- vs. 4-button labels, intervals, and anti-guessing XP rules open. | **Phases 9–10** Analytics/SR | `Open Question` |
| **`OQ-10` / `MVP-UNR-08`** | **Full Day-One Hindi UI Chrome Localization** | Chrome labels allow ~25–40% Hindi expansion; Day-One UI localization decision stays open. | **Phase 2** Frontend/UX Plan | `Open Question` |
| **`AI-OQ-02`** | **Numeric `ocr_confidence` Low-Confidence Threshold** | Dashed Doubt Solver OCR caution banner designed; numeric cutoff remains open. | **Phases 6–7** | `Open Question` |
| **`AI-OQ-03`** | **RAG `insufficient_context` Similarity Cutoff** | Honest *"Not enough information in your materials"* banner designed; numeric similarity threshold remains open. | **Phase 7** AI Eval | `Open Question` |
| **`AI-OQ-04`** | **Short-Answer Grading Scale** (discrete labels vs. `0.0–1.0` decimal) | Post-submission Short Answer feedback leaves exact score-scale display open. | **Phases 7–9** | `Open Question` |

#### Related Cross-Phase Open Items Referenced Without Invented Answers

- **`MVP-UNR-07`:** Initial PYQ/board/university/exam catalog scope & verification workflow. **`Open Question`**
- **`OQ-04`:** YouTube transcript extraction library/API. **`Open Question`**
- **`OQ-09` / `MVP-UNR-15`:** Exact numeric fair-use quotas for Ask AI turns, Doubt Solver images, and quiz/deck generations. **`Open Question`**
- **`MVP-UNR-11` / `SEC-OQ-02`:** Offline IndexedDB wrapper & optional client-side encryption model. **`Open Question`**

### 8.2 Explicitly Deferred from Task 2.8

| Item | Target Task / Phase | Tag |
| :--- | :--- | :--- |
| Dedicated wireframes for **Revision Queue Detail**, **Adaptive Planner & Two-Way Google Calendar**, **Saved History**, and **Settings / Personalization & Memory Inspector** | **Phase 2, Tasks 2.9–2.10** | `Deferred` |
| SVG icons/badges, React/TSX components, Tailwind/CSS, KaTeX rendering wiring & state hooks | **Phase 3** (`Project Foundation & Frontend`) | `Deferred` |
| Quiz/Flashcard/Ask AI/Doubt Solver backend, LLM/OCR/HWR adapters, `DS-01`–`DS-08` benchmarks, Gate A/B privacy checks & short-answer grading | **Phases 7–9** (`Core AI`, `Collaboration`, `Quizzes/Exam/Revision Engine`) | `Deferred` |
| Live `@axe-core/playwright` audits, NVDA/VoiceOver screen-reader passes, `320px`/`400%` zoom QA & 4-theme screenshot diffing | **Phases 3–12** | `Deferred` |

### 8.3 Task 2.8 Acceptance Criteria (Pass/Fail Review Checklist)

| Check ID | Acceptance Criterion | Status |
| :--- | :--- | :---: |
| **`QF-AC-01`** | Documents metadata, verified upstream baselines (`daa3ea8` through `c25d5b0`/`f97240a`), documentation-only/no-code/no-SVG/no-locked-algorithm boundaries, and the 5-tag taxonomy (`Approved`, `Proposed`, `Open Question`, `Deferred`, `Assumption`). | **Pass** |
| **`QF-AC-02`** | Specifies desktop & mobile ASCII wireframes for **`/practice`**: generator/picker (topic/material, count, `Easy`/`Medium`/`Hard`, MCQ/True-False/Short Answer + rubric preview, Question Bank filters `MVP-034`), strict **`Verified PYQ`** vs. **`AI-Generated`** vs. **`Student-Created`** separation (`MVP-052`), active Quiz card + Question Palette (`Answered`/`Flagged`/`Unanswered`/`Current`), **5-part wrong-answer feedback** (`MVP-033`), and calm distraction-free **Exam Simulation** (`MVP-053`) w/ confirm-submit modal & uncertain-pattern prompt. | **Pass** |
| **`QF-AC-03`** | Specifies desktop & mobile ASCII wireframes for **`/revision`**: deck/queue browser w/ **`Manual`** vs. **`AI-Recommended`** badges (`MVP-023`) & offline-cached cue, Flip-Card view honoring `prefers-reduced-motion` + LaTeX/Devanagari + `chunk_id` + `"Deleted User"` attribution, **`44–48px` recall rating bar** (SM-2 vs. FSRS open `OQ-08`), `tabular-nums` progress bar, and calm session-complete summary. | **Pass** |
| **`QF-AC-04`** | Specifies desktop side drawer/panel & mobile full-height sheet for **Source-Grounded Ask AI & Multimodal Doubt Solver**: persistent Private vs. Shared Group AI pill (`MEM-004`), **5 teaching modes** + `EN`/`HI` output selector (`TU-OQ-09` open), validated `chunk_id` citation chips (`"Source removed"` fallback), honest **`"Not enough information in your materials"`** banner (`AI-OQ-03` open), max **1 YouTube URL/chat** reminder, and image/handwriting Doubt Solver strip w/ dashed low-confidence caution (`AI-OQ-02` open). | **Pass** |
| **`QF-AC-05`** | Covers all 4 key interactive states: Empty Queue/Question Bank, canonical Processing Job Tracker (`queued`/`processing`/`completed`/`failed`/`cancelled`, no fake `%`), Offline/Cached Mode (cached flashcards playable via `client_event_id`; Ask AI/Doubt Solver/live grading/generation disabled w/ tooltips per `MVP-047`), and Unexpected Error State (`Retry` + expandable `request_id`). | **Pass** |
| **`QF-AC-06`** | Maps every element strictly to **Task 2.2 semantic tokens only** (zero duplicated raw hex tables) and **Task 2.3 reusable components**; documents `bp.xs`–`bp.2xl`, `320px`/`400%` reflow, `44×44px` touch floor (`44–48px` rating bar), keyboard shortcuts (input-safe!), `:focus-visible`, `aria-live`, `prefers-reduced-motion`, 4-theme parity, and Devanagari + LaTeX expansion tolerance. | **Pass** |
| **`QF-AC-07`** | Preserves all open questions (`TU-OQ-03`, `TU-OQ-04`, `TU-OQ-05`, `TU-OQ-07`, `TU-OQ-09`, `TU-OQ-10`, `OQ-07`, `OQ-08`, `OQ-10`, `MVP-UNR-08`, `MVP-UNR-09`, `AI-OQ-02`, `AI-OQ-03`, `AI-OQ-04`, plus `MVP-UNR-07`, `OQ-04`, `OQ-09`/`MVP-UNR-15`, `MVP-UNR-11`/`SEC-OQ-02`) verbatim; creates **only** `QUIZ_FLASHCARD_AND_ASK_AI_DESIGN.md` (`v0.1.0` draft) with zero code/SVGs/edits to earlier files/Git write actions. | **Pass** |
| **`QF-AC-08`** | **User Review & Approval:** Formally reviewed and approved by Aditya Kumar Singh before updating tracking docs and beginning Task 2.9. | **Pass (Approved 2026-12-23)** |
