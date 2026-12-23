# Responsive Tablet & Mobile Layouts Specification: Gyaani (ज्ञानी)

**Tagline:** *Learn Smarter. Remember Better.*

---

## 1. Document Metadata, Purpose, Scope Boundaries & Taxonomy

| Attribute | Value |
| :--- | :--- |
| **Product Name** | Gyaani (ज्ञानी) |
| **Document Title** | Responsive Tablet & Mobile Layouts, Breakpoint Matrix & Cross-Screen Audit — Phase 2, Task 2.10 |
| **Roadmap Phase** | Phase 2: UI/UX & Design System (14-Phase Project Roadmap) |
| **Version** | `v0.1.0` — Approved — Awaiting Git Commit/Push |
| **Status** | Approved — Awaiting Git Commit/Push (not yet Completed) |
| **Last Updated** | 2026-12-23 |
| **Upstream Baseline** | Phase 1 Completed (`daa3ea8`, closure `1d27d42`); Task 2.1 (`0739a00`, closure `9db06eb`); Task 2.2 (`731fc46`, closure `41013ad`); Task 2.3 (`49c31e7`, closure `a896b1b`); Task 2.4 (`72c17f0`, closure `8def64a`); Task 2.5 (`1f1d580`, closure `06111e0`); Task 2.6 (`3392a98`, closure `2d5b2dd`); Task 2.7 (`c25d5b0`, closure `f97240a`); Task 2.8 (`879ecca`, closure `f42ee22`); Task 2.9 (`ANALYTICS_GOALS_AND_REVISION_DESIGN.md` `v0.1.0`, `340f60b`, closure `1f6e045`) |
| **Next Sequential Task** | Phase 2, Task 2.11 — Review and approve key screens *(Not Started)* |

### 1.1 Document Purpose

This specification consolidates and audits **responsive layout behavior across mobile, tablet, and desktop breakpoints** for every screen designed in **Phase 2, Tasks 2.4–2.9**. It defines one unified breakpoint-to-shell transition matrix, a cross-screen responsive summary table, high-complexity multi-pane transition ASCII wireframes, touch/zoom/orientation/virtual-keyboard/bilingual reflow rules, and an offline/motion/4-theme parity checklist so **Phase 3 frontend implementation** delivers consistent, accessible web-app ergonomics across phones, tablets, and 8 GB RAM dev laptops *(remember: Gyaani is a responsive browser web app — no native iOS/Android apps or installable PWA packaging per `MVP_SCOPE.md` Sec. 5)*.

### 1.2 Explicit Scope Boundaries & Disclaimers

> [!WARNING]
> **Documentation-Only Responsive Audit & Layout Spec — Not Code, Assets, or Live Device Certification:**
> 1. **No Implementation Code:** Contains **no** React/TSX, HTML, CSS media queries, Tailwind configuration, JSON token exports, or viewport test scripts (implementation belongs in **Phase 3**).
> 2. **No Generated Visual Assets:** Contains **no** SVG icons, device frames, or screenshots. Multi-pane transitions use ASCII structural wireframes only.
> 3. **No Duplicated Raw Hex Tables:** References **Task 2.2 semantic tokens only** (`surface.*`, `text.*`, `border.*`, `accent.*`, `state.*`, `space.*`, `radius.*`, `elevation.*`, `type.*`, `bp.*`) so **Light**, **Dark**, **Light HC**, and **Dark HC** parity stays single-sourced.
> 4. **No Silent Resolution of Open Questions:** Unresolved items (`TU-OQ-02`–`10`, `OQ-07`, `OQ-08`, `OQ-10`, `OQ-14`, `MVP-UNR-08`, `MVP-UNR-09`, `AI-OQ-02`–`04`) remain preserved verbatim in Section 7.
> 5. **Not Live Browser/Device QA Certification:** Reflow, touch-target, virtual-keyboard, and font-rendering checks here are **design requirements**; real device/browser/zoom QA (`@axe-core/playwright`, iOS Safari/Android Chrome dynamic viewport checks, NVDA/VoiceOver) runs in **Phases 3–12**.

### 1.3 Decision Classification Taxonomy

| Tag | Meaning |
| :--- | :--- |
| **`Approved`** | Responsive requirement, breakpoint rule, accessibility floor, or offline/theme rule finalized in Phase 1 or Tasks 2.1–2.9. |
| **`Proposed`** | Recommended tablet/mobile transition pattern, sheet height cap, landscape rule, or virtual-keyboard behavior awaiting Task 2.10 approval. |
| **`Open Question`** | Unresolved localization, algorithm, UX, threshold, or catalog decision preserved verbatim without invented answers. |
| **`Deferred`** | Assigned to Task 2.11 sign-off, Phase 3 CSS/React implementation, or Phases 3–12 live device/browser QA. |
| **`Assumption`** | Unvalidated premise about mobile/tablet study ergonomics or cohort device mix (`TU-OQ-10`). |

---

## 2. Master Breakpoint & Persistent Navigation Shell Matrix (`bp.xs`–`bp.2xl`)

*(Consolidates Task 2.2 Sec. 5.1 breakpoints and Task 2.6 Sec. 2 persistent Global App Navigation Shell without altering earlier approved contracts.)*

| Breakpoint Token | Width Range | Typical Devices | Grid & Outer Gutter | Task 2.6 Sidebar / Nav Shell Behavior | Sticky Header Controls (`min-h 56px–64px`, `44×44px` floor) |
| :--- | :---: | :--- | :---: | :--- | :--- |
| **`bp.xs`** *(base)* | `320px–639px` | Portrait phones, split-screen mobile panes, `400%` zoom desktop | **4-col** / single-col stack; `space.4` (`16px`) | **Left Slide-Over Drawer** (hidden by default; `[=]` trigger opens focus-trapped drawer, `Escape` closes, focus restores to `[=]`). | `[=]` + single-script `Gyaani` (`< 360px` mark only) + compact `[Q]` search icon + `[Bell]` + `[Acct]`. Theme/Text-Size/Lang stub live inside Drawer or Account menu so header never wraps or overflows. Offline pill drops cleanly into a slim sub-bar **only** when active. |
| **`bp.sm`** | `640px–767px` | Large phones / small tablets (landscape) | **4-col** / 1–2 col compact cards; `space.4` (`16px`) | **Left Slide-Over Drawer** (same focus-trapped behavior; drawer max width `300px–320px`). | `[=]` + compact `Gyaani | ज्ञानी` (where `matras` clear cleanly) + `[Q]` + `[Bell]` + `[Acct]`; conditional offline pill inline if room permits, else slim sub-bar. |
| **`bp.md`** | `768px–1023px` | Portrait & compact landscape tablets | **8-col** grid; `space.5` (`20px`) | **Collapsible Icon Rail (`64px–72px`)** *by default* (expandable to Drawer/overlay, never squeezing 8-col workspace) — active state: left accent bar + bold/heavier icon + `surface.subtle` pill; tooltips on hover **and** keyboard focus (`WCAG 1.4.13`). | Compact search bar/trigger + conditional Offline/Sync pill + `[Bell]` + `[Theme]` + `[A]` + `[EN*]` + `[Acct]`; all `>= 44×44px` hit targets with `space.2` (`8px`) separation. |
| **`bp.lg`** | `1024px–1279px` | Landscape tablets, standard laptops (incl. 8 GB RAM Windows 11) | **12-col** grid; `space.6` (`24px`) | **Expandable Desktop Sidebar (`240px`)**, collapsible to `64px–72px` Icon Rail *(auto-collapses optionally inside Task 2.7 split-pane reader / Task 2.8 Ask AI dock for breathing room)*. | Full header row: `[Search (Ctrl+K)]` + conditional Offline/Sync pill + `[Bell]` + `[Theme]` + `[Text A]` + `[EN*]` + `[Acct]`. |
| **`bp.xl`–`bp.2xl`** | `1280px+` *(max `1440px`)* | Desktop monitors & large laptops | **12-col** centered (`1440px` max; reading prose `60–75ch`); `space.6`–`space.8` | **Expanded Desktop Sidebar (`240px–264px`)** with optional user toggle to collapse to Icon Rail. Calm outer margins on `>= 1536px` (`bp.2xl`) — never stretches body text edge-to-edge. | Full horizontal single-line header row with `tabular-nums` unread count and clear `:focus-visible` outlines. |

> [!NOTE]
> **Exam Simulation Exception (`MVP-053` — Approved):** Across **all** breakpoints (`bp.xs`–`bp.2xl`), launching **Exam Simulation** may collapse the sidebar, Icon Rail, streaks, XP, and Ask AI chrome into a calm, distraction-free sticky header showing exam title, section switch, `tabular-nums` timer (zero panic red flash), and `Submit`.

---

## 3. Cross-Screen Responsive Matrix (Tasks 2.4–2.9)

| Screen / Spec | Mobile (`bp.xs`–`bp.sm`: `320px–767px`) | Tablet (`bp.md`: `768px–1023px`) | Desktop (`>= bp.lg`: `1024px–1440px+`) |
| :--- | :--- | :--- | :--- |
| **Landing Page** *(Task 2.4, `72c17f0`)* | Single-column flow; Hamburger Drawer (`[=]`, Theme/Text-Size/Lang stub/Log In/Get Started); full-width Hero CTAs (`48px`); stacked 4-problem & 4-step workflow; 3-segment switcher (`School \| College \| Exams`); Bottom Sheet for 5 Teaching Modes; stacked 2-mode comparison & FAQ Accordion; stacked footer. | 8-col grid; top nav condenses cleanly or uses Drawer `< 1024px`; Hero 2-col *if* `>= 768px` text stays `>= 45ch`, else calm stack; 2×2 grids for 4 problems, 9 visual formats / provenance, and Trust band; 2-col footer. | 12-col centered (`1280px–1440px`); single-row sticky nav; 6+6 Hero w/ HTML/CSS illustrative preview; 4-up problem grid; 4-step horizontal workflow; horizontal Teaching Mode pills; 2×2 Trust band; 4-col footer. |
| **Auth & 3-Step Onboarding** *(Task 2.5, `1f1d580`)* | Full-width calm card (`space.4` pad); compact header (`<- Home`, compact utilities); single-script `Gyaani` `< 360px`; `48px` Google OAuth & primary CTA; `16px+` input font; `"Forgot password?"` wraps safely; onboarding stepper shows `"Step X of 3"` + linear bar; vertically stacked profile/density/theme/text-size options. | Centered Auth Card (`max-w 440px–480px`) with generous outer cream/dark canvas; 2-up compact segment/text-size cards where Devanagari clears cleanly; full bilingual `Gyaani \| ज्ञानी` lockup. | Centered Editorial Auth Card (`max-w 440px–480px`) *(optional 2-col split `>= bp.xl`)*; persistent quiet footer links; full live bilingual + math reading preview in Step 2. |
| **Dashboard & 8 Widgets** *(Task 2.6, `3392a98`)* | 1-col vertical stack `(a)`–`(h)`; Quick Actions **2×2 grid** (`44px–48px`); Customize mode shows explicit `Move Up/Down` + `Show/Hide` buttons; Study Timer & Streak/Goal/Leaderboard remain hideable & calm. | 8-col grid (`space.5`): Icon Rail (`64px–72px`); Quick Actions 4-up *if* `EN`/`HI` fits, else 2×2; balanced 2-col widget pairs (Score + Timer, Due Revisions + Weak Topics) to eliminate tall narrow text strips. | 12-col grid: 8-col left primary (`Continue`, `Due Revisions`, `Weak Topics`) + 4-col right (`Preparation Score`, `Study Timer`, `Streak/Goal/Leaderboard`); Quick Actions 4-up. |
| **Workspaces & Material Library** *(Task 2.7, `c25d5b0`)* | 1-col cards/list; **Folder Tree opens in Left Slide-Over Drawer / Bottom Sheet**; filter bar condenses (`[Filters (n)] [Sort] [List]`); explicit **`Load More`** pagination; Upload Modal opens as **full-height Bottom Sheet** w/ stacked retain-vs-delete radios & inline `.mp3`/`.mp4` rejection. | 2-col card grid (or compact list); collapsible Folder rail or Drawer; Upload flow renders as centered **Modal (`max-w 640px`)**; numbered pagination or `Load More`. | 3-col nested Folder Tree + 9-col search/filter/sort + 2–3 col Grid or roomy List; centered Upload Modal (`max-w 680px–720px`); explicit numbered pagination. |
| **Split-Pane Reader & Study Kit** *(Task 2.7, `c25d5b0`)* | Single-pane **`[Study Kit* \| Source]`** toggle; scrollable Study Kit tabs (`More v`); Teaching Mode & Citation snippets open in **Bottom Sheet**; self-contained horizontal scroll/zoom box for 9 visual formats & LaTeX; Version History Drawer full-width/sheet. | **Tabbed or Stacked split** (user toggleable `[Split \| Full]`); horizontal Teaching Mode bar; `max-w 420px` Version History Slide-Over Drawer; self-contained visual scroll/zoom. | **Resizable side-by-side Split-Pane** (`role="separator"`, collapsible Source Viewer); horizontal mode pills; Citation **Popover** (`max-w 360px`); right Version History Slide-Over Drawer (`400px–480px`). |
| **Quiz, Exam Sim & Question Bank** *(Task 2.8, `879ecca`)* | 1-col Question Card (`min-h 48px` option cards); **Question Palette opens in Bottom Sheet** (`[Palette (3/10)]`); 5-part wrong-answer feedback stacks cleanly; Question Bank filter chips open in filter sheet; full-width Submit; calm Exam Sim header. | 8-col stack: Question Card w/ **compact inline Palette strip** below (or collapsible side drawer in landscape); horizontal filter wrap; calm Exam Sim header w/ section tabs. | 12-col: 8-col Question Card + 4-col **Question Palette** rail; full inline 8-filter Question Bank bar (`MVP-034`); Exam Sim centered distraction-free layout + `Cancel`-default confirm modal. |
| **Flashcards (`/revision` Active)** *(Task 2.8, `879ecca`)* | Centered card (`min-h 240px–280px`, `1.70` mixed-script LH); **2×2 recall rating grid (`44–48px` height)** post-flip; `prefers-reduced-motion` instant swap; `[Offline]` pill in compact sub-header. | Centered card (`max-w 600px`); **4-up horizontal rating bar** (`44–48px` height); compact session progress header. | Centered card (`max-w 640px`); 4-up rating bar w/ subtle `1–4` desktop hints *(exact scale open: `OQ-08`/`MVP-UNR-09`)*; optional quiet queue summary beside card. |
| **Ask AI & Doubt Solver** *(Task 2.8, `879ecca`)* | **Full-height Bottom Sheet (`max 92vh`)** or dedicated tab; Mode & Citation open in nested/replace Bottom Sheet; `YT: 0/1` chip + `[Img]` attach + `16px+` composer clearing virtual keyboard. | **Slide-Over Right Drawer (`420px`)** overlaying workspace reader (`Escape` closes, restores focus); preserves background scroll position. | **Docked Right Side Drawer / Panel (`400px–480px`)** inside Task 2.6/2.7 context or spacious dedicated view (`60–75ch` prose). |
| **Analytics & Prep Score** *(Task 2.9, `340f60b`)* | 1-col stack; neutral `"Not enough data yet"` Score card; **`[Chart \| Table]` toggle** defaults cleanly to readable view; compact card list for quiz history (`[Load More]`); contained horizontal scroll for wide tables. | 8-col stack: full Score card + side-by-side Mastery & Study-Time cards; full History table inside bordered scroll wrapper if `> 6` cols. | 12-col: full Score card + 7-col Mastery + 5-col Study Time + full 12-col History & Coverage tables (color-blind-safe charts + table toggle). |
| **Planner, Calendar & Revision Queue** *(Task 2.9, `340f60b`)* | `/planner`: **`[Goals* \| Schedule \| Sync]` tabs**; full-width conflict modal/sheet (`Reject` default focus). `/revision`: 1-col queue cards (`Due`/`Upcoming`/`Overdue`) + stacked `Reminders` & `Calm Habits` cards. | `/planner`: 2-col Goals + Schedule + full-width Calendar Sync card (`Disconnect` confirm w/ `Cancel` default). `/revision`: Queue + collapsible Reminders/Habits panel. | `/planner`: 5-col Goals + 7-col Schedule + 12-col Calendar Sync panel. `/revision`: 8-col Queue + 4-col Reminders & Calm Habits panel. |

---

## 4. Key Tablet & Mobile Layout Wireframes (ASCII)

*(High-complexity multi-pane transitions ensuring zero cramped columns, zero whole-page horizontal overflow, and predictable focus management.)*

### 4.1 Split-Pane Material Reader & Study Kit (`Task 2.7`)

```text
MOBILE (bp.xs: 320px-639px) — Single-Pane Toggle
+-----------------------------------+
| [=] Optics Ch. 2     [Hist] [PDF] |
| [Lock] Private Individual AI      |
| View: [ Study Kit* | Source ]     |  <- Switches cleanly (no narrow 50/50!)
| Tabs: [Summary][Notes*][More v]   |  <- Horizontal scroll w/ matra clearance
|-----------------------------------|
| [!] Low OCR conf.  [Edit text]    |
|                                   |
| Snell's law: n1 sin θ1 = n2 sin θ2|
| [p. 14]  <- Tap -> Bottom Sheet   |
| +-------------------------------+ |
| | 9-Format Visual Container     | |  <- Self-contained pan/zoom/scroll box
| | [-] 100% [+]  <-- Scroll -->  | |     (zero whole-page overflow)
| +-------------------------------+ |
| [ Edit ]       [ Open Ask AI -> ] |
+-----------------------------------+

TABLET (bp.md: 768px-1023px) — Icon Rail + Toggleable Stacked / Split
+-------+---------------------------------------------------------------+
| [G]   | <- Optics Ch. 2   [Split | Full*]  [Mode: Explain v]  [Hist.] |
| [ W]  |---------------------------------------------------------------|
| [ Q]  | (Default Portrait: Stacked top Source / bottom Study Kit      |
| [ R]  |  OR Landscape: 45% Source || 55% Study Kit w/ draggable bar)  |
|       | +---------------------------+||+----------------------------+ |
|       | | SOURCE VIEWER [p. 14/24]  |||| STUDY KIT (Notes • v3)     | |
|       | | "Snell's law relates..."  |||| n1 sin θ1 = n2 sin θ2 [p14]| |
|       | +---------------------------+||+----------------------------+ |
+-------+---------------------------------------------------------------+
```

### 4.2 Ask AI & Multimodal Doubt Solver Overlay (`Task 2.8`)

```text
MOBILE (< bp.md) — Full-Height Bottom Sheet (max 92vh, virtual-kbd safe)
+-----------------------------------+
|  (Dimmed workspace backdrop)      |
|-----------------------------------|
| [===] Ask AI / Doubt Solver   [X] |  <- Focus trapped; Escape closes
| [Lock] Private — Only you         |
| [Mode: Socratic v] [Out: HI v]    |  <- Nested Bottom Sheet or inline swap
| [Sources: 1 PDF • YT: 0/1]        |
|-----------------------------------|
| (Scrollable message thread)       |
| GYAANI [Socratic • HI]:           |
| गॉस के नियम के लिए symmetry...     |
| [p. 4]  [?] Insufficient context? |
|-----------------------------------|
| [Img] [YT] [Ask a doubt...  ] [>] |  <- Sticky above mobile keyboard (16px+)
+-----------------------------------+

TABLET (bp.md) — Slide-Over Right Drawer (420px)  |  DESKTOP (>= bp.lg) — Docked (400-480px)
+-------+-----------------+-----------------------+  +-------+-----------------+---------------+
| [Rail]| Material Reader | Ask AI Drawer (420px) |  | [Side]| Material Reader | Ask AI Dock   |
|       | (dimmed/paused  | [Lock] Private AI     |  |       | (live editable  | (side-by-side |
|       |  under drawer)  | Mode + EN/HI + Thread |  |       |  simultaneous)  |  no scrim!)   |
|       |                 | [Img][YT][Composer][>]|  |       |                 | [Composer][>] |
+-------+-----------------+-----------------------+  +-------+-----------------+---------------+
```

### 4.3 Quiz + Question Palette & Exam Simulation (`Task 2.8`)

```text
MOBILE (< bp.md) — Palette in Bottom Sheet
+-----------------------------------+
| Practice: Optics Ch. 2    Q 3/10  |  (Exam Sim collapses sidebar & XP,
| [Spark] AI-Generated • Medium     |   shows calm tabular-nums timer here)
| [ Palette (3/10) v ]   [Bookmark] |
|-----------------------------------|
| Question stem + LaTeX equation    |
| ( ) A. Option 1   (min-h 48px)    |
| (o) B. Option 2   (min-h 48px)    |
| [<- Prev]        [Save & Next ->] |
+-----------------------------------+
          |
          v  (Bottom Sheet Palette — 44x44px buttons, non-color shapes)
+-----------------------------------+
| Question Palette              [X] |
| [#1] [#2] [>3] [^4] [ 5]          |
| [ 6] [ 7] [ 8] [ 9] [10]          |
| [#] Answered  [^] Flagged [ ] Open|
| [ Submit Quiz -> ]                |
+-----------------------------------+

TABLET (bp.md) — Compact Inline Palette Strip Below / Collapsible Rail
+-------+---------------------------------------------------------------+
| [Rail]| Practice: Optics Ch. 2      Q 3/10   [Spark] AI-Gen  [01:42] |
|       |---------------------------------------------------------------|
|       | Question Card + 48px MCQ/TF Options / Short Answer Textarea   |
|       |---------------------------------------------------------------|
|       | Inline Palette Strip (wraps cleanly, 44x44px touch targets):  |
|       | [#1] [#2] [>3] [^4] [ 5] [ 6] [ 7] [ 8] [ 9] [10]   [Submit]  |
+-------+---------------------------------------------------------------+
```

### 4.4 Analytics Charts & Planner Tabs (`Task 2.9`)

```text
MOBILE (bp.xs) — Analytics Chart/Table Toggle & Contained Scroll
+-----------------------------------+
| Learning Analytics  [Lock] Priv.  |
| [Prep Score: Not enough data yet] |
|-----------------------------------|
| Topic Mastery:  [ Chart | Table* ]|
| +-------------------------------+ |
| | <== scroll wrapper (tab=0) == | |  <- Wide table or bar chart scrolls
| | Topic         | Acc. | Status | |     STRICTLY inside this box
| | Gauss's Law   | 48%  | Weak   | |     (zero whole-page horiz scroll!)
| | Snell's Law   | 82%  | Good   | |
| +-------------------------------+ |
+-----------------------------------+

MOBILE (bp.xs) — Planner Tabs (No Cramped 3-Way Stack)
+-----------------------------------+
| Planner & Goals    [+ New Goal]   |
| [!] 1 conflict  [Review Proposal] |
| Tabs: [Goals*] [Schedule] [Sync]  |
|-----------------------------------|
| (Active tab fills 100% width;     |
|  Schedule tab = vertical day list |
|  w/ UTC + local timezone cue;     |
|  Sync tab = Calendar status,      |
|  checkboxes, Sync Now, Disconnect)|
+-----------------------------------+

TABLET (bp.md) — 2-Col Planner + Full-Width Calendar Sync Card
+-------+---------------------------------------------------------------+
| [Rail]| Planner & Goals     [+ New Goal] [Style: Balanced v]          |
|       | [!] Conflict Banner -> [Review & Edit] [Keep My Schedule]     |
|       | +---------------------------+ +-----------------------------+ |
|       | | Active Goals (4 cols)     | | Adaptive Schedule (4 cols)  | |
|       | +---------------------------+ +-----------------------------+ |
|       | +-----------------------------------------------------------+ |
|       | | Google Calendar Two-Way Sync (8 cols)  [Sync] [Disconnect]| |
|       | +-----------------------------------------------------------+ |
+-------+---------------------------------------------------------------+
```

---

## 5. Touch, Zoom, Orientation, Keyboard & Bilingual Reflow Rules

| Dimension | Mandatory Rule / Contract | Verification Intent (Phases 3–12) | Tag |
| :--- | :--- | :--- | :--- |
| **Minimum Touch Targets** | **`44 × 44 px`** hit target on **every** touch control: Drawer `[=]`, collapsed Icon Rail buttons, header utilities, Quick Actions, Customize `Up/Down/Show-Hide`, folder tree toggles, citation tap areas (`>= 24px` visual w/ padded hit area), quiz options (`min-h 48px`), palette squares, flashcard recall rating bar (`44–48px`), calendar `Sync`/`Disconnect`, and switches — with **`>= 8px` (`space.2`)** gap between siblings. | Pointer/touch bounding-box audit across `bp.xs`–`bp.md`. | `Approved` *(Task 2.2/2.3)* |
| **`320px` & `400%` Zoom Reflow (`WCAG 1.4.10`)** | Zero page-level horizontal scrolling at **`320px` CSS width** or `1280px` at **`400%` browser zoom**. Only wide data tables, code/diff blocks, complex LaTeX equations, and 9-format visual diagrams scroll inside their own **keyboard-focusable bordered wrapper** (`tabindex="0"`, `aria-label`). | Automated Playwright horizontal-overflow assertion (`scrollWidth <= clientWidth`). | `Approved` *(Task 2.2)* |
| **Orientation Changes (Portrait ↔ Landscape)** | Rotating phone or tablet **preserves active state** (typed Ask AI draft, quiz answers, flip-card face, timer running, scroll position). On **short landscape phones** (`height < 500px`), sticky headers & bottom sheets reduce vertical chrome padding so reading/composer space stays usable and scrollable. | Manual + Playwright viewport flip tests (`375×812` ↔ `812×375`, `768×1024` ↔ `1024×768`). | `Proposed` |
| **`16px` Minimum Mobile Input Font** | All `<input>`, `<textarea>`, and `<select>` controls on `< bp.lg` use **`>= 16px` (`type.body`)** font size to prevent iOS Safari forced viewport auto-zoom on focus. | Visual check on iOS Safari & Android Chrome. | `Approved` *(Task 2.3)* |
| **Virtual Keyboard Clearance** | Chat / Ask AI composers, Short Answer textareas, Auth forms, and search modals scroll the active input smoothly into view above the on-screen keyboard (`scroll-into-view` / dynamic viewport height unit `dvh` in Phase 3 — avoiding cut-off `Submit` / `Send` buttons). | Real mobile browser check (iOS Safari / Chrome Android). | `Proposed` |
| **Safe-Area Insets (Notched Devices)** | Bottom sheets, sticky mobile action bars, and Exam Simulation footers reserve subtle bottom/side safe-area padding in Phase 3 so buttons never hide behind home-indicator bars. | Mobile Safari/Android edge-to-edge inspection. | `Proposed` |
| **Bilingual Devanagari + LaTeX Reflow** | Mixed `EN + HI + Math` lines maintain **`1.65–1.75` line height**, zero negative letter-spacing or `text-transform: uppercase` on Devanagari, zero fixed-height `overflow: hidden` clipping of upper/lower *matras*, and **~25–40% horizontal label expansion tolerance** across nav items, tabs, pills, and buttons. | Hindi (`hi`) long-string stress test + KaTeX inline/display fraction wrap checks. | `Approved` *(Task 2.2/2.3)* |
| **Focus & Keyboard Parity** | `Skip to main content`, logical DOM order, focus-trapped Drawers/Modals/Bottom Sheets (`Escape` closes, focus restores), `Cancel` / `Reject` default focus on destructive/high-impact confirms, input-safe shortcuts (`1–4` flashcard ratings disabled inside inputs), and visible `:focus-visible` ring across all breakpoints. | Keyboard-only walkthrough + NVDA/VoiceOver checks. | `Approved` *(Task 2.3)* |

---

## 6. Offline, Low-Bandwidth, Motion & Four-Theme Parity Check

### 6.1 Offline & Low-Bandwidth Mobile Header Hygiene (`MVP-029`, `MVP-047`)

- **No Header Crowding on `< 640px`:** The conditional **`state.offline.*`** indicator (*"Offline — Saved materials available"* / *"3 pending sync"*) drops cleanly into a slim full-width **sub-banner beneath the `56px` mobile header** on `bp.xs`–`bp.sm` rather than pushing `[=]` or `[Acct]` off-screen.
- **Per-Surface Offline Behavior Preserved Identically Across Breakpoints:**
  - *Available Offline:* Saved study kits/notes, cached flashcard decks (`[Offline copy]`), active Flip-Card review (queued via UUIDv4 **`client_event_id`**), local Pomodoro timer logs, last cached `/analytics` snapshot (labeled w/ timestamp), locally cached `/planner` view.
  - *Disabled Offline (w/ tap-accessible explanatory tooltip / helper line on mobile since touch has no hover!):* Ask AI, Doubt Solver, live short-answer grading, quiz/deck generation, new uploads, PDF export, live Google Calendar sync, live collaboration (`MVP-047`).
- **Low-Bandwidth Consideration:** Skeleton loaders match exact card heights to avoid jarring layout shifts (`CLS`) on slow student mobile networks; REST delta polling fallback activates gracefully if campus/mobile firewalls drop WebSockets (`COMM` Sec. 9.3); single-family font fallback keeps initial mobile weight light (Task 2.2 Sec. 2.1).

### 6.2 Motion & `prefers-reduced-motion: reduce` Across Devices

- All slide-over Drawers, Bottom Sheets, Popovers, Accordion toggles, and Flashcard flips use subtle `120ms–260ms` transitions.
- Under **`prefers-reduced-motion: reduce`**, every transition degrades cleanly to an **instant swap or `<= 80ms` opacity fade**, and skeleton shimmer pulses stop completely.

### 6.3 Four-Theme Parity Check (`Light`, `Dark`, `Light HC`, `Dark HC`)

- Zero hard-coded `#FFFFFF`/`#000000` background assumptions inside responsive mobile bars, Bottom Sheets, Icon Rail tooltips, scrims, or scroll wrappers.
- **High-Contrast (`Light HC` & `Dark HC`)** enforces **opaque solid surfaces**, `2px` crisp borders on sticky headers/sheets/drawers (no glass blur hiding scrolled text), double `:focus-visible` rings, and monochrome icons/wordmarks across every breakpoint (`bp.xs`–`bp.2xl`).
- **Color-Blind-Safe Visuals & Charts** retain line styles, marker shapes, hatching, direct labels, and accessible `<table>` fallbacks equally on small screens.

---

## 7. Carried-Forward Open Questions, Deferred Items & Acceptance Criteria

### 7.1 Open Questions Preserved Intact (Zero Invented Answers)

| ID | Open Question / Unresolved Item | Responsive Layout Impact | Target Resolution | Tag |
| :--- | :--- | :--- | :--- | :--- |
| **`TU-OQ-02`** | **Study Time Measurement & Idle Timeout Definition** | Active time displays recorded timer totals without inventing mobile idle rules. | **Phase 10** | `Open Question` |
| **`TU-OQ-03` / `OQ-07`** | **Preparation Score Formula, Min Threshold & Weak-Topic Cutoffs** | Mobile/tablet Score cards show neutral `"Not enough data yet"` without invented thresholds. | **Phases 9–10** | `Open Question` |
| **`TU-OQ-04`** | **Wrong-Answer Additional Practice Mechanics & Quotas** | 5-part mobile feedback action button leaves reserve vs. on-demand generation open. | **Phase 9** | `Open Question` |
| **`TU-OQ-05`** | **Competitive Exam Question-Pattern Depth** | Mobile/tablet Exam Sim & Question Bank adapt pattern-dependent formats neutrally. | **Phase 9** / V4 | `Open Question` |
| **`TU-OQ-06`** | **School Segment Guardrails (Minors / Classes 6–8)** | Auth/onboarding mobile notice slot preserved pending legal review. | Legal / Research | `Open Question` |
| **`TU-OQ-07`** | **Notes vs. Summaries UX Distinction** | Mobile Study Kit tabs keep both labels neutrally without merging/redefining. | UX Research / **Phase 2** | `Open Question` |
| **`TU-OQ-08`** | **Goal Granularity & Burnout-Safe Missed-Goal Rules** | Mobile `/planner` Goals tab keeps goal types general. | **Phase 11** / Research | `Open Question` |
| **`TU-OQ-09`** | **Hindi Output Terminology Style** | Mobile `EN`/`HI` output selector stays general. | **Phase 2** / V1–V2 | `Open Question` |
| **`TU-OQ-10`** | **Empirical Cohort Validation (V1–V3)** | Device mix, drawer ergonomics & cohort layout defaults remain unvalidated hypotheses. | V1–V3 Research | `Open Question` |
| **`OQ-08` / `MVP-UNR-09`** | **SM-2 vs. FSRS, Recall Labels, Reminder Channel & Anti-Guessing XP** | Mobile 2×2 / tablet 4-up recall bar & reminder controls leave exact labels/math open. | **Phases 9–11** | `Open Question` |
| **`OQ-10` / `MVP-UNR-08`** | **Full Day-One Hindi UI Chrome Localization** | Mobile headers/tabs/drawers reserve ~25–40% Hindi expansion; chrome localization decision stays open. | **Phase 2** Frontend/UX Plan | `Open Question` |
| **`OQ-14`** | **Material Deletion Impact on Aggregate Historical Analytics** | Mobile history table preserves `quiz_title_snapshot`; aggregate deletion rule stays open. | **Phase 10** | `Open Question` |
| **`AI-OQ-02`–`04`** | **OCR Threshold, RAG `insufficient_context` Cutoff & Short-Answer Grading Scale** | Mobile Doubt Solver / Ask AI / Short Answer feedback slots leave numeric thresholds & scale open. | **Phases 6–9** | `Open Question` |

### 7.2 Explicitly Deferred from Task 2.10

| Item | Target Task / Phase | Tag |
| :--- | :--- | :--- |
| Final **Phase 2 Review & Approval of Key Screens** (plus any Settings / Saved History audit consolidation before closing Phase 2) | **Phase 2, Task 2.11** | `Deferred` |
| Responsive CSS media queries, Tailwind breakpoint config, `dvh` / safe-area utilities, React/TSX components, SVG icons & font bundling | **Phase 3** (`Project Foundation & Frontend`) | `Deferred` |
| Real mobile/tablet browser testing (iOS Safari, Android Chrome, Windows Edge/Firefox), virtual-keyboard checks, `@axe-core/playwright`, NVDA/VoiceOver, `320px`/`400%` zoom QA & 4-theme screenshot diffing | **Phases 3–12** | `Deferred` |

### 7.3 Task 2.10 Acceptance Criteria (Pass/Fail Review Checklist)

| Check ID | Acceptance Criterion | Status |
| :--- | :--- | :---: |
| **`RM-AC-01`** | Documents metadata, verified upstream baselines (`daa3ea8` through `340f60b`/`1f6e045`), documentation-only/no-code/no-SVG/no-duplicated-hex boundaries, and the 5-tag taxonomy (`Approved`, `Proposed`, `Open Question`, `Deferred`, `Assumption`). | **Pass** |
| **`RM-AC-02`** | Defines the **Master Breakpoint & Persistent Navigation Shell Matrix** (`bp.xs` `320px–639px`, `bp.sm` `640px–767px`, `bp.md` `768px–1023px`, `bp.lg` `1024px–1279px`, `bp.xl`–`bp.2xl` `1280px+` max `1440px`) aligned with Task 2.6 shell behavior (mobile focus-trapped Drawer, tablet collapsible Icon Rail `64px–72px`, desktop expanded Sidebar `240px–264px`, sticky header w/ `44×44px` hit targets, search collapse, conditional offline bar, bell, utilities, and Exam Sim exception). | **Pass** |
| **`RM-AC-03`** | Provides a complete **Cross-Screen Responsive Matrix** covering Mobile, Tablet, and Desktop transitions across **every screen in Tasks 2.4–2.9** (Landing, Auth & 3-Step Onboarding, Dashboard & 8 Widgets, Workspaces/Upload/Split-Pane Reader, Quiz/Exam Sim/Flashcards/Ask AI & Doubt Solver, Analytics/Planner/Calendar/Revision Queue & Calm Gamification). | **Pass** |
| **`RM-AC-04`** | Includes high-complexity **ASCII transition wireframes** for all 4 critical multi-pane areas: (a) Split-Pane Material Reader & Study Kit, (b) Ask AI / Doubt Solver overlay (`max 92vh` sheet → `420px` slide-over drawer → docked panel), (c) Quiz + Question Palette & Exam Simulation, and (d) Analytics `Chart | Table` + Planner `Goals | Schedule | Sync` tabs w/ contained scroll wrappers. | **Pass** |
| **`RM-AC-05`** | Specifies touch floor (`44×44px`, `8px` gap), `320px`/`400%` zoom reflow (`WCAG 1.4.10`), landscape phone/tablet orientation preservation, `16px` minimum mobile input font, virtual-keyboard composer clearance, safe-area insets, Devanagari + LaTeX reflow (`1.65–1.75` LH, ~25–40% expansion, zero clipping), and keyboard/focus parity. | **Pass** |
| **`RM-AC-06`** | Verifies offline/low-bandwidth mobile header hygiene (slim sub-banner, tap-accessible disabled reasons, `client_event_id` queue), `prefers-reduced-motion: reduce`, and **Light / Dark / Light HC / Dark HC** parity referencing Task 2.2 semantic tokens only. | **Pass** |
| **`RM-AC-07`** | Preserves all open questions (`TU-OQ-02`–`10`, `OQ-07`, `OQ-08`, `OQ-10`, `OQ-14`, `MVP-UNR-08`, `MVP-UNR-09`, `AI-OQ-02`–`04`) verbatim; creates **only** `RESPONSIVE_TABLET_AND_MOBILE_LAYOUTS.md` (`v0.1.0` draft) with zero code/SVGs/edits to earlier files/Git write actions. | **Pass** |
| **`RM-AC-08`** | **User Review & Approval:** Formally reviewed and approved by Aditya Kumar Singh before updating tracking docs and beginning Task 2.11. | **Pass (Approved 2026-12-23)** |
