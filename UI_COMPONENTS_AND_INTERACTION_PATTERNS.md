# UI Components & Interaction Patterns: Gyaani (ज्ञानी)

**Tagline:** *Learn Smarter. Remember Better.*

---

## 1. Document Metadata, Purpose, Scope Boundaries & Taxonomy

| Attribute | Value |
| :--- | :--- |
| **Product Name** | Gyaani (ज्ञानी) |
| **Document Title** | Reusable UI Components & Interaction Patterns — Phase 2, Task 2.3 |
| **Roadmap Phase** | Phase 2: UI/UX & Design System (14-Phase Project Roadmap) |
| **Version** | `v0.1.0` — Approved — Awaiting Git Commit/Push |
| **Status** | Approved — Awaiting Git Commit/Push (not yet Completed) |
| **Last Updated** | 2026-12-22 |
| **Upstream Baseline** | Phase 1 Completed (`daa3ea8`, closure `1d27d42`); Task 2.1 Completed (`0739a00`, closure `9db06eb`); Task 2.2 Completed (`731fc46`, closure `41013ad`) |
| **Next Sequential Task** | Phase 2, Tasks 2.4–2.10 — Full screen wireframes & UX flows *(Not Started)* |

### 1.1 Document Purpose

This specification defines Gyaani's **reusable UI component contracts, visual anatomy, interactive state matrices, keyboard/ARIA accessibility rules, and domain-specific academic/AI interaction patterns**. It builds directly on Task 2.1 (`BRAND_GUIDELINES_AND_VISUAL_DIRECTION.md` `v0.1.0`) and Task 2.2 (`DESIGN_SYSTEM_TOKENS_AND_RULES.md` `v0.1.0`), referencing Task 2.2 **semantic token names only** (`surface.*`, `text.*`, `border.*`, `accent.*`, `state.*`, `space.*`, `radius.*`, `elevation.*`, `type.*`, `bp.*`) so **Light**, **Dark**, **Light HC**, and **Dark HC** parity is guaranteed without duplicating raw hex tables.

### 1.2 Explicit Scope Boundaries & Disclaimers

> [!WARNING]
> **Documentation-Only Component Spec — Not Code, SVGs, or Screen Wireframes:**
> 1. **No Executable Code:** Contains **no** React/TSX, HTML, CSS, Tailwind configuration, JSON token exports, or Radix implementation wrappers (implementation belongs in **Phase 3**).
> 2. **No Vector Assets or Wireframes:** Contains **no** SVG artwork, icon packs, or full-page screen wireframes/layouts (screen layouts belong in **Tasks 2.4–2.10**).
> 3. **No Silent Resolution of Open Questions:** Unresolved items (`TU-OQ-07`, `TU-OQ-09`, `OQ-10` / `MVP-UNR-08`, `OQ-06` / `MVP-UNR-13`, `TU-OQ-06`, `TU-OQ-10`) remain preserved intact in Section 7.
> 4. **Design Requirements — Not Accessibility Certification:** Keyboard/ARIA rules here define mandatory implementation behavior; real rendered verification (`@axe-core/playwright`, screen-reader passes, `320px`/zoom checks) happens in **Phases 3–12**.

### 1.3 Decision Classification Taxonomy

| Tag | Meaning |
| :--- | :--- |
| **`Approved`** | Behavior, separation rule, or accessibility requirement finalized in Phase 1 or Tasks 2.1–2.2. |
| **`Proposed`** | Recommended component anatomy, interaction state, or UX pattern awaiting Task 2.3 approval. |
| **`Open Question`** | Unresolved product, localization, UX, or library decision preserved verbatim without invented answers. |
| **`Deferred`** | Assigned to later Phase 2 wireframe tasks (**Tasks 2.4–2.10**), **Phase 3** implementation/assets, or **Phases 3–12** testing. |
| **`Assumption`** | Unvalidated premise about student interaction habits or device usage requiring usability testing (`TU-OQ-10`). |

---

## 2. Core Form & Action Controls

*(Global bilingual rule across all Section 2 controls: use `type.label`/`type.body` with Task 2.2 Devanagari-safe line heights, **no fixed vertical heights with `overflow: hidden`**, and allow horizontal wrapping or flexible width so Hindi translations—pending `MVP-UNR-08`—never clip upper/lower *matras*.)*

### 2.1 Buttons (`Proposed` — `44×44px` Touch Floor)

| Variant | Visual Token Pairing | Intended Usage | Tag |
| :--- | :--- | :--- | :--- |
| **Primary** | `accent.bg` fill, `text.primary` ink *(Light/Dark)* / `#000000` ink *(HC)*, `radius.md`, `elevation.0` | One main action per view/panel (e.g., *Generate Study Kit*, *Submit Quiz*, *Start Study Session*) | `Proposed` |
| **Secondary** | `surface.card` fill, `1px solid border.default`, `text.primary` ink, `radius.md` | Supporting actions (e.g., *Cancel*, *Export PDF*, *Add Material*, *Edit*) | `Proposed` |
| **Ghost / Tertiary** | Transparent fill, `text.primary` or `accent.text` ink, subtle `surface.subtle` hover | Low-emphasis actions inside toolbars, cards, and inline panels | `Proposed` |
| **Destructive** | `state.error.bg` tint or solid error fill *(verified AA contrast)* with `state.error.text` / `state.error.border` + warning/trash icon | Irreversible actions (*Delete Account*, *Delete Workspace*, *Purge Original File*) — always paired with confirmation dialog for high-impact deletes | `Proposed` |
| **Icon-Only** | Square `44×44px` touch floor (`>= 36×36px` dense desktop **only** within WCAG `2.5.8` + gap), `radius.md`, Ghost or Secondary chrome | Compact utility actions (sidebar toggle, password eye, copy citation, close modal). **Mandatory `aria-label` + tooltip** | `Approved` *(a11y)* / `Proposed` *(sizing)* |

- **Sizes:** `sm` (`min-h 36px` desktop dense only; `space.1.5–2` × `space.3`), `md` (default `min-h 44px`; `space.2.5–3` × `space.4`), `lg` (`min-h 48px`; `space.3` × `space.6`, primary CTAs / mobile full-width).
- **Interactive State Matrix (`Proposed`):**
  - *Default:* Base token pairing; clear label (`type.label`, `nowrap` preferred with graceful wrap if narrow bilingual label).
  - *Hover:* Primary → `accent.bgHover`; Secondary/Ghost → `surface.subtle`; subtle `120ms` transition.
  - *Active / Pressed:* Primary → `accent.bgActive`; Secondary → `border.strong`; crisp scale-free press feedback.
  - *Focus-Visible:* `2px–3px` solid `accent.focus` ring with `2px` offset (double ring in HC).
  - *Loading:* Inline spinner replaces leading icon, label changes to active gerund (*"Submitting…"*), button stays `aria-busy="true"` and disabled against double-submit without shifting width abruptly.
  - *Disabled:* Reduced contrast clearly differentiated from active + `aria-disabled="true"` / `disabled` cursor + optional helper tooltip explaining *why* (e.g., offline AI generation disabled per `MVP-047`).

### 2.2 Form Fields & Selection Controls (`Proposed`)

| Component | Anatomy & Token Pairing | Key States & Validation Behavior | Special Gyaani / Bilingual Rules |
| :--- | :--- | :--- | :--- |
| **Text Input** | Label (`type.label`) above field; `surface.elevated` box; `1px solid border.default`; `radius.md`; `min-h 44px`; helper/error slot below | Default, Focus (`accent.focus` ring + `border.strong`), Invalid (`state.error.border` + error icon + `aria-invalid="true"`), Read-only (`surface.subtle`), Disabled | Placeholder never replaces visible label; `16px` (`type.body`) min on mobile inputs to prevent forced browser zoom |
| **Password Input** | Text Input + trailing Icon-Only visibility toggle (`Show`/`Hide` password, `aria-pressed`, eye/eye-off icon) | Mask/unmask without losing cursor position or clearing input; inline strength/policy hints (*exact policy open under `SEC-OQ-03`*) | Screen reader announces *"Password shown/hidden"*; never log or autocomplete-cache sensitive reset tokens |
| **Textarea** | `surface.elevated`, `border.default`, `radius.md`, auto-grow up to comfortable max height then internal scroll, optional character counter (`tabular-nums`) | Soft caution (`state.warning.text`) at `>= 90%` limit; error state (`state.error`) at limit | Used for pasted study notes (`MVP-004`), Ask AI prompts, comments, and Short Answer quiz responses (`MVP-032`) |
| **Select / Combobox** | Trigger (`min-h 44px`, `surface.elevated`, `border.default`, chevron icon) + floating menu (`elevation.2`, `radius.md`, `border.default`) | Searchable filtering when list `> 8` items (e.g., subjects, exams, folders); clear empty-search state; keyboard arrow/Enter/Esc support | Must accommodate longer Hindi option strings without truncation; group headers visually distinct (`type.caption`) |
| **File Dropzone / Uploader** | Dashed `border.default` well on `surface.subtle`, `radius.lg`, upload icon, clear supported formats line (`.pdf`, `.pptx`, `.docx`, supported images for OCR/HWR per `MVP-004`–`006`), browse button (`44px`), optional **Original-File Retention** toggle (`MVP-041`) | Drag-over (`border.strong` + `accent.focus` highlight), Selected Queue (file chip list with remove + size), Uploading (progress bar), Error (`state.error` banner for **unsupported audio/video `MVP-008`**, oversized, encrypted/corrupt, or empty files) | Explicitly states fair-use limit & original-file retention choice **before** upload; multi-file batch chips clearly show per-file status |
| **Checkbox & Radio Group** | `20×20px` visual box/circle inside `44×44px` clickable label row; `border.default` unchecked, `accent.bg` / `border.strong` checked with high-contrast checkmark/dot | Checked, Unchecked, Indeterminate (checkbox bulk select), Disabled, Invalid (group-level error below `<fieldset>` + `<legend>`) | Multi-line Hindi/math option text aligns top-baseline with the control box rather than drifting vertically |
| **Toggle Switch** | Pill track (`radius.full`), `44px` hit target, explicit thumb position + adjacent state label (*On/Off* where ambiguous) | Off (`surface.subtle` + `border.default`), On (`accent.bg` + `#171717` thumb/border or verified HC contrast), Disabled | Used for preference memory (`MEM-003`), theme follow-device, notification muting (`MVP-045`), and hide-from-leaderboard (`MVP-046`) |
| **Segmented Control & Tabs** | Horizontal container (`surface.subtle`, `radius.md`, `space.1` padding) for 2–4 mutually exclusive views; Tabs use bottom `2px–3px` active underline + bold label (never color alone) | Active, Inactive, Hover, Focus-Visible, Disabled; horizontal scroll with clear fade/arrow indicator on narrow `< 640px` screens | Arrow-key navigation (`Left`/`Right`, `Home`/`End`); generous vertical padding so Devanagari *matras* never clip active underlines |

### 2.3 Inline Validation, Helper Text & Error Messaging (`Approved` tone / `Proposed` layout)

- **Structure:** Visible `<label>` → Optional helper hint (`text.muted`, `type.caption`) → Input field → Inline error message (`state.error.text` + error icon + concise next step, linked via `aria-describedby`).
- **Timing:** Validate on blur or submit—avoid flashing red errors while a student is still mid-keystroke.
- **No Vague Copy:** Pair every failure with an actionable reason (e.g., *"MP4 video files aren't supported on Day One. Try pasting a YouTube link with accessible captions instead."*).

---

## 3. Containers, Layout Shell & Navigation Components

### 3.1 Study Card / Widget (`Proposed` — Max 2-Level Nesting)

- **Token Pairing:** `surface.card`, `1px solid border.subtle` (`border.default` when interactive/clickable), `radius.lg`, `elevation.1`, padding `space.4` (mobile) / `space.5–6` (desktop).
- **Slots:** Optional **Header** (title `type.h3` + provenance/context badge + overflow menu), **Body** (summary/metric/content with `space.3–4` flow), **Footer** (metadata `type.caption` + primary/secondary action row).
- **Max 2-Level Nesting Rule:** `surface.canvas` → Study Card (`elevation.1`) → subtle horizontal divider or flat list row (`border.subtle`). Never nest bordered card-inside-card-inside-card.
- **Clickable vs. Nested-Action Separation:** When a card navigates on click, keep nested interactive controls (bookmark star, overflow menu, delete icon, citation chip) as **distinct focusable buttons** (`44px` hit zone or generous gap) rather than nesting `<button>` inside `<a>` (invalid HTML/ARIA).
- **Dashboard Widget Controls (`MVP-039`):** Optional calm drag-handle icon + `Show/Hide` toggle in Customize mode (keyboard-accessible move up/down alternative required alongside pointer drag).

### 3.2 Overlays: Modals, Confirmation Dialogs, Drawers, Bottom Sheets, Popovers & Tooltips (`Proposed`)

| Component | Surface / Elevation / Shape | Interaction & Dismiss Rules | Primary Gyaani Usage |
| :--- | :--- | :--- | :--- |
| **Modal Dialog** | `surface.elevated`, `border.strong`, `radius.xl`, `elevation.3`, calm backdrop scrim; `max-w 560px–720px` | Focus trapped inside; `Escape` & close `×` dismiss (unless unsaved-work confirm); returns focus to trigger | Rename/move folder, edit goal/schedule proposal, invite member, conflict resolution (`MVP-028`) |
| **Confirmation Dialog** *(Destructive Safeguard)* | Same shell as Modal with `state.error` icon/header + explicit impact summary + **Secondary *Cancel* default focus** + **Destructive action button** | Never auto-confirm via bare Enter; require typed confirmation phrase (or sole-owner gate notice per Task 1.6) for **Account Deletion**, **Workspace Deletion**, or **Reset Memory** | Sole-owner transfer-or-delete pre-gate, delete generated material (explicitly noting retained original stays intact per `MVP-041`) |
| **Slide-Over Drawer** | Right/left panel (`surface.elevated`, `elevation.3`, `border.strong`, `max-w 400px–480px`, full height) | Focus trapped; `Escape` or backdrop click dismiss; preserves reading context underneath | Version history diff/restore (`MVP-011`), Notification center (`MVP-045`), Personalization memory inspector (`MEM-002`) |
| **Mobile Bottom Sheet** | `< bp.md` overlay replacing Popovers/Drawers (`radius.xl` top corners, grab handle visual cue + explicit close button) | Swipe-down or button/Escape dismiss; max `85vh` with internal scroll | Citation snippet preview, Teaching Mode selector, Quiz filter panel, Sort/Share menus on mobile |
| **Popover** | Floating card (`surface.elevated`, `border.default`, `radius.md`, `elevation.2`, `max-w 360px`) | Click-triggered; dismiss on outside click or `Escape`; auto-flip within viewport | Source citation snippet preview, Preparation Score calculation formula explainer, Quick profile/workspace switcher |
| **Tooltip** | Compact dark/charcoal or inverted pill (`radius.sm`, `type.caption`, max `240px`) | Hover **and** keyboard focus triggered (`WCAG 1.4.13`: hoverable, dismissible with `Escape`, persistent while hovered) | Icon-only button labels, disabled-button reasons, abbreviated metric hints *(never hide critical instructions or errors solely inside tooltips)* |

### 3.3 Global App Shell Primitives (`Proposed`)

- **Top Header Bar (`min-h 56px–64px`, `surface.canvas` / `surface.card`, bottom `1px solid border.subtle`):**
  - Left: Compact bilingual brand mark/lockup + Mobile Drawer trigger (`< bp.lg`).
  - Center (contextual): Active Workspace breadcrumb or compact global search trigger (`MVP-051`).
  - Right utilities: Offline/Sync status pill (when active), Notification bell (with unread dot + count badge), **Theme Switcher** (Light / Dark / High-Contrast / Follow Device — `MVP-039`), **Text-Size Control** (`0.90×` / `1.00×` / `1.15×` / `1.30×` — `MVP-038`), **Language Selector Stub** (independent study-output `EN`/`HI` default + UI chrome slot pending `MVP-UNR-08`), and Account menu.
- **Collapsible Desktop Sidebar / Icon Rail (`>= bp.lg`, `240px–264px` expanded / `64px–72px` collapsed):**
  - Clear active indicator (`border` accent bar + bold label + `surface.subtle` pill — never color alone).
  - Houses Dashboard, Workspaces/Folders tree, Question Bank / Exam Practice, Revision Queue, Planner & Goals, Study Timer shortcut, Saved History, Settings.
  - Collapsed rail icons display accessible tooltips on hover/focus.
- **Mobile Drawer Nav (`< bp.lg`):**
  - Slide-over left drawer triggered from header hamburger (`44×44px`); traps focus, shows full labels + profile switcher, auto-closes on navigation.
- **Breadcrumbs:**
  - Shows `Workspace / Folder / Subfolder / Material` (`MVP-050`); middle items collapse into `…` overflow menu on narrow screens; current item marked `aria-current="page"` (non-link).
- **Pagination & Load-More Patterns:**
  - Use **explicit numbered pagination** or **accessible *Load More* button** (showing `"Showing 20 of 84 results"`) rather than trap-style infinite scroll that prevents keyboard users from reaching footers or screen readers from tracking list length.

---

## 4. Gyaani-Specific Academic, Provenance & AI Components

### 4.1 Provenance Badges (`Approved` separation `MVP-052` / `Proposed` anatomy)

Three strictly distinct inline badges (`type.badge`, `radius.full` or `radius.sm`, `space.1 × space.2`, **color + icon + text** mandatory):

- **`Verified PYQ` (`verified_pyq`):** `state.info.*` pairing + shield/check-badge icon + `"Verified PYQ"` label (+ optional exam/year suffix in `tabular-nums`, e.g., *JEE Main 2024*).
- **`AI-Generated` (`ai_generated`):** `surface.subtle` + `border.default` + `text.primary` + spark/node icon + `"AI-Generated"`. **Never** borrows the shield icon or `state.info` verified badge tone.
- **`Student-Created` (`student_created`):** `state.success.*` pairing + pencil/user icon + `"Student-Created"`.

### 4.2 AI Context Pills (`Approved` isolation `MEM-004` / `Proposed` anatomy)

Persistent header indicator pinned inside every Ask AI / Doubt Solver / chat input shell:

- **Private Individual AI (`MVP-017`):** `surface.card` + `border.default` + lock/person icon + **`"Private Individual AI — Only you can see this"`**. Optional link to open Personalization Memory Drawer (`MEM-002`).
- **Shared Group AI (`MVP-018`):** `state.info.*` tint + `border` + group icon + **`"Shared Group AI — Personal memory off"`**. Unmistakably signals zero private preference/analytics leakage (`MEM-004`).

### 4.3 Source Citation Chips & Snippet Preview (`Approved` req `MVP-009` / `Proposed` anatomy)

- **Inline Chip:** Compact button (`min-h 24px` visual with expanded tap hit area, `surface.subtle`, `border.default`, `radius.sm`, `type.badge`, `tabular-nums`) showing source anchor (e.g., *`p. 14`*, *`Slide 6`*, *`08:42`*, or *`Note §2`*) — mapped **only** to backend-validated `chunk_id`s (never rendered if validation fails).
- **Preview Popover / Mobile Bottom Sheet:** Clicking/activating opens extracted source excerpt, document title, topic name, `chunk_id` reference (monospace subtle footer for traceability), and *"Jump to source"* action.

### 4.4 Teaching Mode Selector (`Approved` modes `MVP-002` / `Proposed` anatomy)

- Allows instant switching among the **5 finalized teaching modes**: **Explain**, **Deep Learning**, **Socratic**, **Exam**, and **Quick Revision**.
- **Desktop (`>= bp.md`):** Compact horizontal segmented pill bar or labeled dropdown showing active mode icon + name + 1-line helper hint inside menu (e.g., *Socratic: guides you with questions first*).
- **Mobile (`< bp.md`):** Trigger button opening a Bottom Sheet list of all 5 modes with full descriptions (no cramped 5-way horizontal truncation).
- Changing mode preserves active conversation context visually and inserts a calm subtle mode-divider tag in thread history.

### 4.5 Visual Format Container (`Approved` 9 formats `MVP-036` / `Proposed` anatomy)

Shared wrapper for **flowcharts, concept maps, mind maps, educational diagrams, timelines, process illustrations, step-by-step visual explanations, charts/graphs, and labeled diagrams**:
- **Header Bar:** Visual title (`type.h4`), format label pill, theme-aware contrast toggle (if dense diagram), Zoom (`−` / `100%` / `+` / *Fit*), Expand Fullscreen button, and *Export / Copy Alt Text* menu.
- **Scroll/Zoom Viewport:** Self-contained horizontally scrollable/pannable region (`border.subtle`, `surface.card`, `radius.lg`) so wide mind maps/timelines **never** cause whole-page horizontal overflow at `320px`.
- **Color-Blind-Safe Legend & Caption (`WCAG 1.4.1`, `MVP-038`):** Always pairs hues with dashed/solid lines, marker shapes, node shapes, or text labels; includes concise caption + expandable structured text description for screen readers.

### 4.6 Processing Job Status Tracker (`Approved` states `COMM` / `Proposed` anatomy)

Aligns strictly with the approved `/api/v1/jobs/{job_id}` lifecycle (`queued`, `processing`, `completed`, `failed`, `cancelled`):
- **Step Display:** Shows canonical status pill + plain-language **sub-stage stepper** during `processing`: *Queued → Extracting text → OCR / Handwriting scan (if applicable) → Structuring topics → Generating study kit → Completed*.
- **Progress Honesty:** Use real percentage/page count when known; otherwise calm indeterminate linear indicator (*no fake percentage timers*).
- **Terminal States:**
  - *Completed:* `state.success.*` + check icon + direct *"Open Study Kit"* action.
  - *Failed:* `state.error.*` + actionable cause (e.g., *encrypted PDF*, *no YouTube transcript*, *rate limit*) + *Retry* button (when `retryable: true`) + *Remove* option.
  - *Cancelled:* Neutral `state.insufficient.*` badge + *"Cancelled by you"* note.

### 4.7 Low-Confidence / Insufficient-Context Callout Banner (`Approved` req `MVP-006`, `MVP-049` / `Proposed` anatomy)

- **Token Pairing:** `state.uncertainty.*` with **dashed border** (distinct from solid standard warnings), scan/warning icon, `radius.lg`, `space.4` padding.
- **Usage:** Surfaced when OCR/handwriting confidence is low (threshold open under `AI-OQ-02`), when Ask AI / Doubt Solver lacks supporting source chunks (`insufficient_context`), or when an exam pattern is uncertain/outdated (`MVP-052`).
- **Action Slot:** Offers *"Edit extracted text"* (routes into editable content with version history per `MVP-010`), *"Upload clearer image"*, or *"Proceed with confirmation"* (for uncertain exam patterns).

---

## 5. Interactive Learning, Feedback & Calm Gamification Patterns

### 5.1 System Feedback, Loading, Empty, Error & Offline Patterns (`Proposed`)

| Pattern | Anatomy & Behavior | Tone & Accessibility |
| :--- | :--- | :--- |
| **Toast Notifications** | Floating `elevation.2` card (`max-w 380px`), `radius.md`, status icon + concise message + optional *Undo* / dismiss `×`; stacked max 3 | `role="status"` (`aria-live="polite"`) for info/success; `role="alert"` (`aria-live="assertive"`) **only** for critical failures. Pause auto-dismiss on hover/focus (`WCAG 2.2.1`); **never** auto-dismiss errors needing action |
| **Inline Alert Banners** | Full-width callout inside parent container (`state.*` + icon + title + body + optional action) | Calm, non-blocking context (e.g., quota nearing cap, read-only `Viewer` notice, schedule conflict awaiting student approval per `MVP-043`) |
| **Skeleton Loaders** | Subtle static/gentle pulse placeholder matching exact final card/line heights (`surface.subtle`, `radius.sm`) | Disable shimmer animation under `prefers-reduced-motion: reduce`; mark `aria-hidden="true"` with sr-only *"Loading…"* status |
| **Empty States** | Calm centered block inside card/page: minimal line-icon placeholder, concise headline (`type.h3`), 1-sentence guidance, **1 clear primary CTA** (e.g., *"Upload first document"*) | Zero guilt, zero joke copy, distinct neutral styling for *"No formulas found in this document"* (`FR-013`) |
| **Error States** | `state.error.*` icon + plain-language reason + correlation `request_id` (subtle expandable monospace line for support, **never** stack traces) + *Retry* button | Clearly distinguishes network/offline, fair-use `429`, auth `401`, forbidden `403`, and malformed-file errors |
| **Offline / Pending-Sync Indicator** | Compact persistent `state.offline.*` pill in Top Header (cloud-off / sync-pending icon + *"Offline — Saved materials available"* or *"3 changes pending sync"*) | Disables AI generation & live collaboration controls cleanly with explanatory tooltip (`MVP-047`); automatically shifts to brief *"Synced"* confirmation on reconnect |

### 5.2 Quiz Player & Assessment Components (`Approved` req `MVP-032`, `033`, `048`, `053` / `Proposed` anatomy)

- **Quiz Question Card:** Header shows question number (`tabular-nums`), difficulty tag (`Easy`/`Medium`/`Hard`), **provenance badge** (`Verified PYQ` / `AI-Generated` / `Student-Created`), marks/negative-marking cue (where applicable), and Bookmark icon toggle (`MVP-048`). Body renders rich text + inline/display LaTeX cleanly.
- **Option Rows (MCQ & True/False):** Full-width selectable cards (`min-h 48px`, `border.default`, `radius.md`, letter badge `A/B/C/D`, clear radio/checkbox state). Post-submission states pair **color + icon + text label** (*Correct*, *Your choice — Incorrect*, *Missed correct answer*).
- **Short Answer Response & Rubric Preview:** Auto-grow textarea with draft auto-save hint; post-submission displays **expected answer / grading rubric points** beside AI-assisted feedback (`AIR-006`).
- **Progress / Question Palette Strip:** Compact scrollable/wrapping grid of numbered buttons (`>= 36×36px` desktop / `44×44px` touch) using **distinct shape/border/icon states** for *Unanswered*, *Answered*, *Current*, and *Marked for Review* (`MVP-053`) — never color dots alone.
- **Post-Submission 5-Part Explanation Block (`MVP-033`):** Calm structured card revealing: (1) **Correct Answer**, (2) **Explanation**, (3) **Source Reference Chips**, (4) **Weak-Concept Tag**, and (5) **Targeted Additional Practice** button. Hidden strictly until answer submission.

### 5.3 Flashcard Component (`Approved` req `MVP-021`–`023` / `Proposed` anatomy)

- **Card Frame:** Centered generous study card (`surface.card`, `border.default`, `radius.xl`, `elevation.1`, `min-h 260px–340px`, `max-w 640px`), clear *Front / Back* label + topic/edit button (`MVP-010`, lightweight revision preserved per Task 1.6).
- **Flip Interaction:** Subtle `200ms–260ms` flip on click/tap or `Space`/`Enter` — **switches to instant cross-fade/swap under `prefers-reduced-motion: reduce`**. Never lose focus or re-read hidden face to screen readers.
- **Recall Rating Bar:** Horizontal row of `44–48px` height buttons revealed **only** after flipping back face (exact labels e.g., *Again / Hard / Good / Easy* pending SM-2 vs. FSRS choice in `OQ-08` / `MVP-UNR-09`), with keyboard shortcuts (`1–4`) shown subtly on desktop and stacked/2×2 grid on narrow `< 640px` screens.

### 5.4 Study Timer Strip (`Approved` req `MVP-030`, `044` / `Proposed` anatomy)

- Compact horizontal bar or dockable pill (`surface.card`, `border.default`, `radius.full` or `radius.md`) showing **`tabular-nums`** countdown (`25:00` default Pomodoro preset or custom duration), *Study / Break* phase text cue, subject/topic tag, **Pause/Resume**, **Stop**, and **Hide/Collapse** toggle (stays running quietly in header if collapsed so it never steals focus during reading or exams).
- Tracks **completed vs. interrupted** sessions cleanly and offers non-intrusive post-session summary + manual time correction link (`MVP-044`).

### 5.5 Preparation Score Display (`Approved` guardrails `APR-001`–`003`, `MVP-025` / `Proposed` anatomy)

- **Neutral Insufficient-Data State (Default below threshold):** `state.insufficient.*` calm card with dash/empty-gauge icon, **`"Not enough data yet"`** label (explicitly **never** `0%` or red warning), and 1-line prompt to complete practice *(exact minimum threshold open under `TU-OQ-03` / `OQ-07` / `MVP-UNR-09`)*.
- **Active Deterministic Score State:** Crisp `tabular-nums` percentage/ring using restrained brand/semantic tones + **Calculation Explainer Popover** (`"How this is calculated"` summarizing recorded quiz/coverage inputs — deterministic only, never AI-estimated) + persistent **`"Reflects recorded practice only — not a guarantee of exam results"`** micro-disclaimer (`type.caption`).

### 5.6 Calm Habit Gamification: Streak, Goal & Leaderboard Widget (`Approved` req `MVP-031`, `046` / `Proposed` anatomy)

- **Streak & Daily Goal Card:** Understated geometric icon + numeric count (`tabular-nums`) + calm linear progress bar (`radius.full`, `accent.bg` or `state.success.border` fill with `#171717` / crisp label). Supports multiple simultaneous goals (`MVP-026`) cleanly via compact stacked rows. Zero pulsing flames, countdown panic, or shaming copy.
- **Optional Hideable Leaderboard (`MVP-046`):** Minimal ranked list showing opt-in ranking metrics only (zero private memory/weak-topic/Preparation Score leaks per `MEM-004`). Includes prominent, respectful **"Hide my ranking"** toggle switch right in the widget header (`Toggle Switch`, no manipulative confirm prompt).

---

## 6. Interaction, Keyboard, ARIA & Responsive Rules

### 6.1 Keyboard Navigation & Focus Management (`Approved` req `MVP-038` / `Proposed` matrix)

| Component / Pattern | Required Keyboard Support | Focus Behavior |
| :--- | :--- | :--- |
| **Global App Shell** | **`Skip to main content`** link (first focusable element, visible on focus); consistent logical DOM tab order | Landmarks: `<header>`, `<nav>`, `<main>`, `<aside>`, `<footer>` |
| **Modals / Drawers / Bottom Sheets** | `Tab` / `Shift+Tab` trapped inside; **`Escape`** closes | Moves to dialog title/first interactive control on open; **restores to exact triggering element** on close |
| **Menus / Selects / Popovers** | `Enter`/`Space` opens; `ArrowUp`/`ArrowDown` moves; `Home`/`End` jumps; `Escape` closes | Roving `tabindex` or `aria-activedescendant`; closes smoothly on Tab out |
| **Tabs / Segmented Controls** | `ArrowLeft`/`ArrowRight` switches focus (or selection); `Home`/`End` jumps | Active tab uses `tabindex="0"`; inactive use `tabindex="-1"` |
| **Quiz Options & Flashcards** | Arrow keys inside radiogroup; `Space`/`Enter` flips flashcard; optional `1–4` recall keys (disabled while typing in inputs) | Never hijack global typing keys inside textareas/search bars |

### 6.2 Essential ARIA Roles & Live-Region Rules (`Proposed`)

- **`aria-live="polite"` / `role="status"`:** Non-critical toasts, async job stage updates, filter result count updates (*"Showing 12 of 40 questions"*), offline-to-synced confirmation, password show/hide announcement.
- **`aria-live="assertive"` / `role="alert"`:** Critical blocking errors only (failed form submit summary, session expired, exam auto-submission warning).
- **`aria-expanded` & `aria-controls`:** Collapsible sidebar sections, accordions, teaching-mode dropdowns, citation popovers, drawer triggers, version-history expanders.
- **`aria-invalid` & `aria-describedby`:** Every invalid form input points directly to its visible inline error text ID (and helper text ID).
- **`aria-current="page"` / `aria-selected` / `aria-pressed`:** Active nav link & breadcrumb, active tab, toggle buttons (bookmark, password reveal, exam mark-for-review).
- **Decorative Icons:** Always hidden from screen readers (`aria-hidden="true"`).

### 6.3 Theme, Motion & Reflow Parity (`Approved` rules / `Proposed` checks)

- **4-Theme Parity:** Every component state (default, hover, active, focus, disabled, invalid, empty, skeleton) must render legibly across **Light**, **Dark**, **Light HC**, and **Dark HC** using Task 2.2 semantic tokens only (no hard-coded `#FFFFFF`/`#000000` assumptions inside reusable components).
- **Reduced Motion (`prefers-reduced-motion: reduce`):** Flashcard flips, drawer slides, modal scales, and skeleton shimmers degrade cleanly to instant swaps or `<= 80ms` fades.
- **Reflow at `320px` & `200%–400%` Zoom (`WCAG 1.4.10`):** Zero page-level horizontal overflow; tables, code blocks, wide LaTeX equations, and visual-format diagrams scroll strictly inside their own bordered container with keyboard-accessible scroll focus.
- **Hindi/Bilingual Expansion Tolerance:** Buttons, tabs, chips, and nav rows accommodate ~25–40% longer translated labels and Devanagari vertical *matra* clearance without clipping or awkward overlaps.

---

## 7. Open Questions, Deferrals & Task 2.3 Acceptance Criteria

### 7.1 Open Questions Preserved Intact (Zero Invented Answers)

| ID | Open Question / Item | Component Impact | Target Resolution | Tag |
| :--- | :--- | :--- | :--- | :--- |
| **`TU-OQ-07`** | **Notes vs. Summaries UX Distinction** | Tab/card labels and empty-state distinction inside study-kit views. | **Tasks 2.4–2.10** UX flows | `Open Question` |
| **`TU-OQ-09`** | **Hindi Output Terminology Style** | Microcopy tone, inline English term brackets inside Hindi explanations, language-toggle sub-options. | **Phase 2** / V1–V2 Research | `Open Question` |
| **`OQ-10` / `MVP-UNR-08`** | **Full Day-One Hindi UI Chrome Localization** | Header Language Selector stub handles study-output language today; UI-chrome locale toggle remains open. | **Phase 2** Frontend/UX Plan | `Open Question` |
| **`OQ-06` / `MVP-UNR-13`** | **PDF Export & 9-Format Visual Diagram Engines** | Visual Format Container wraps chosen renderers generically; concrete libraries remain open (`SPK-01`). | **Phase 2 / 6** | `Open Question` |
| **`TU-OQ-06` / `TU-OQ-10`** | **Minor/Younger-Student Guardrails & Segment Validation** | Plain-language notice phrasing, onboarding gates, and cohort density assumptions remain unvalidated hypotheses. | Research / Legal Review | `Open Question` |
| **`OQ-08` / `TU-OQ-03` / `MVP-UNR-09`** | **SM-2 vs. FSRS Labels & Prep Score Min Threshold** | Exact flashcard recall-rating labels (3 vs. 4 buttons) and numeric unlock threshold for Preparation Score card remain open. | **Phase 9–10** Analytics Design | `Open Question` |
| **`AI-OQ-02` / `SEC-OQ-03`** | **OCR Low-Confidence Threshold & Password Policy Rules** | Visual callout and password-hint slots defined; exact numeric thresholds/rules remain open. | **Phase 5–7** | `Open Question` |

### 7.2 Explicitly Deferred from Task 2.3

| Item | Target Task / Phase | Tag |
| :--- | :--- | :--- |
| Full screen wireframes, information architecture, user flows, and dashboard/workspace/exam-simulation layouts | **Phase 2, Tasks 2.4–2.10** | `Deferred` |
| SVG logo/wordmark/icon artwork, React/TSX components, Radix wiring, Tailwind/CSS implementation | **Phase 3** (`Project Foundation & Frontend`) | `Deferred` |
| Live `@axe-core/playwright` audits, NVDA/VoiceOver screen-reader passes, `320px`/`400%` zoom QA, bilingual Devanagari+LaTeX visual checks | **Phases 3–12** | `Deferred` |

### 7.3 Task 2.3 Acceptance Criteria (Pass/Fail Review Checklist)

| Check ID | Acceptance Criterion | Status |
| :--- | :--- | :---: |
| **`UC-AC-01`** | Covers core form & action controls (all 5 button variants + states, inputs, password toggle, textarea, select/combobox, file dropzone w/ audio-video/error handling, checkboxes, radios, toggles, segmented controls, tabs) and inline validation rules with bilingual expansion tolerance. | **Pass** |
| **`UC-AC-02`** | Covers containers & global app shell (max 2-level Study Card, modals, destructive confirm dialogs, drawers, bottom sheets, popovers, tooltips, header w/ theme/text-size/lang controls, collapsible sidebar/rail, mobile drawer, breadcrumbs, pagination/load-more). | **Pass** |
| **`UC-AC-03`** | Covers all Gyaani-specific academic/AI components: `Verified PYQ` / `AI-Generated` / `Student-Created` provenance badges, Private Individual vs. Shared Group AI pills, validated `chunk_id` citation chips + preview, 5-mode Teaching Selector, 9-format Visual Container, canonical Processing Job Tracker (`queued`/`processing`/`completed`/`failed`/`cancelled`), and Low-Confidence / Insufficient-Context Banner. | **Pass** |
| **`UC-AC-04`** | Covers feedback & learning patterns: toasts, alerts, skeletons, empty/error states, offline/pending-sync indicator, Quiz Card/options/rubric/palette/5-part explanation, Flashcard w/ reduced-motion flip + `44–48px` rating bar, Study Timer (`tabular-nums`, hideable), Preparation Score (neutral insufficient-data state + explainer + disclaimer), and calm opt-in/hideable Streak/Goal/Leaderboard widget. | **Pass** |
| **`UC-AC-05`** | Specifies keyboard navigation, focus trapping/restoration, skip-to-content link, essential ARIA roles/live regions, 4-theme parity via Task 2.2 token references (zero duplicated raw hex tables), `prefers-reduced-motion`, and `320px` reflow handling. | **Pass** |
| **`UC-AC-06`** | Preserves all unresolved open questions (`TU-OQ-07`, `TU-OQ-09`, `OQ-10`/`MVP-UNR-08`, `OQ-06`/`MVP-UNR-13`, `TU-OQ-06`/`10`, `OQ-08`/`TU-OQ-03`/`MVP-UNR-09`, `AI-OQ-02`, `SEC-OQ-03`) verbatim without inventing answers. | **Pass** |
| **`UC-AC-07`** | Zero React/TSX/CSS/Tailwind/JSON/SVG/wireframe code created; zero modifications to earlier specs or tracking documents; zero Git write actions executed. | **Pass** |
| **`UC-AC-08`** | **User Review & Approval:** Formally reviewed and approved by Aditya Kumar Singh before updating tracking docs and starting Task 2.4. | **Pass (Approved 2026-12-22)** |
