# Phase 2 UI/UX Review & Approval Package: Gyaani (ज्ञानी)

**Tagline:** *Learn Smarter. Remember Better.*

---

## 1. Document Metadata, Purpose, Scope Boundaries & Taxonomy

| Attribute | Value |
| :--- | :--- |
| **Product Name** | Gyaani (ज्ञानी) |
| **Document Title** | Phase 2 UI/UX Review & Approval Package — Task 2.11 *(Phase 2 Exit Gate)* |
| **Roadmap Phase** | Phase 2: UI/UX & Design System (14-Phase Project Roadmap) |
| **Version** | `v0.1.0` — Approved — Awaiting Git Commit/Push |
| **Status** | Approved — Awaiting Git Commit/Push (not yet Completed) |
| **Last Updated** | 2026-12-23 |
| **Coverage** | Consolidates **Tasks 2.1–2.10** across all 10 Phase 2 UI/UX & Design System specifications |
| **Upstream Baseline** | Phase 1 Completed (`daa3ea8`, closure `1d27d42`); Phase 2 Tasks 2.1–2.10 Completed (`0739a00`/`9db06eb` through `43aab9a`/closure `e4988e7`) |
| **Target Gate** | Approved UI/UX & Design System blueprint unlocking **Phase 3: Project Foundation & Frontend** |

### 1.1 Document Purpose

This document is the **final consolidation, cross-screen audit, and formal Exit Gate package for Phase 2 (`UI/UX & Design System`)**. It synthesizes Gyaani's completed brand guidelines, design-system tokens, reusable component contracts, landing page, authentication & onboarding flows, dashboard & persistent navigation shell, learning workspace & material library, quiz/exam/flashcard/Ask AI interfaces, analytics/goals/planner/calendar/revision screens, and responsive tablet/mobile layouts into one single-source review package — while documenting cross-document findings and preserving every `Proposed`, `Open Question`, `Deferred`, and `Assumption` item verbatim without inventing resolved answers.

### 1.2 Explicit Scope Boundaries & Disclaimers

> [!WARNING]
> **Consolidation & Exit-Gate Package — Not Frontend Code, Vector Assets, or Live QA Certification:**
> 1. **No Frontend Code or Executable Tokens:** Nothing in this package creates or claims implementation of React/TSX components, HTML, CSS custom properties, Tailwind configuration, JSON token exports, font packages, or state management (**Phase 3**).
> 2. **No Generated Visual Assets:** Contains **no** SVG wordmarks, favicons, icon packs, diagram renders, raster mockups, or screenshots (**Phase 3**).
> 3. **No Live Accessibility, Browser, or Device Certification:** Contrast ratios in Tasks 2.1–2.2 are mathematically computed WCAG 2.1 reference checks. Live `@axe-core/playwright` audits, NVDA/VoiceOver screen-reader passes, `320px`/`400%` zoom QA, iOS Safari/Android Chrome virtual-keyboard checks, OS `forced-colors` testing, and 4-theme screenshot diffing belong to **Phases 3–12**.
> 4. **No Phase 3 Setup Started:** This package closes the **Phase 2 design specification** gate only. Do not begin Phase 3 project scaffolding until formal sign-off (Section 6.2) and Task 2.11 Git closure complete.
> 5. **No Silent Resolution of Open Questions:** All unresolved Phase 2 and cross-phase open questions remain preserved verbatim in Section 5 without invented formulas, thresholds, vendor locks, or localization policies.

### 1.3 Decision Classification Taxonomy

| Tag | Meaning |
| :--- | :--- |
| **`Approved`** | Explicitly finalized in approved Phase 1 (`Tasks 1.1–1.10`) or Phase 2 (`Tasks 2.1–2.10`) deliverables. |
| **`Proposed`** | Recommended consolidation rule, Phase 3 fix/standardization item, or layout refinement pending approval and/or implementation verification. |
| **`Open Question`** | Unresolved product, localization, algorithm, threshold, legal, or vendor decision preserved verbatim without invented answers. |
| **`Deferred`** | Explicitly assigned to **Phase 3**, **Phases 4–11**, **Phases 3–12** live QA, or post-launch. |
| **`Assumption`** | Unvalidated premise about cohort behavior, device mix, or onboarding ergonomics requiring empirical user research (`TU-OQ-10`). |

---

## 2. Complete Phase 2 Deliverables Table (Tasks 2.1–2.10)

*(All commit hashes and tracking-closure hashes below are verified verbatim from `git log --oneline -n 22` in `D:\Project\gyaani` on `2026-12-23`.)*

| Task | Deliverable File | Version | Deliverable Commit | Closure Commit | Core Scope Summary |
| :--- | :--- | :---: | :---: | :---: | :--- |
| **2.1** | [BRAND_GUIDELINES_AND_VISUAL_DIRECTION.md](file:///d:/Project/gyaani/BRAND_GUIDELINES_AND_VISUAL_DIRECTION.md) | `v0.1.0` | `0739a00` | `9db06eb` | Core palette (`#F3EDDA`, `#171717`, `#F25623`, `#4D4D4D`), WCAG 2.1 contrast guardrails, calm retro-modern tone, Light/Dark/HC direction, bilingual `Gyaani / ज्ञानी` wordmark & stroke iconography direction, 5 teaching modes, 9 visual formats, calm gamification. |
| **2.2** | [DESIGN_SYSTEM_TOKENS_AND_RULES.md](file:///d:/Project/gyaani/DESIGN_SYSTEM_TOKENS_AND_RULES.md) | `v0.1.0` | `731fc46` | `41013ad` | Proposed open-source fonts (`Inter`/`Noto Sans` + `Noto Sans Devanagari` + `JetBrains Mono` + KaTeX), `display`–`code` scale, `0.90×`–`1.30×` text scaling (`MVP-038`), `4px`/`8px` spacing, max 2-level card nesting, verified 4-theme tokens (Light, Dark, Light HC, Dark HC; `MVP-UNR-14` baseline), `bp.xs`–`bp.2xl`, `44×44px` touch floor, reduced motion, Light-safe PDF parity. |
| **2.3** | [UI_COMPONENTS_AND_INTERACTION_PATTERNS.md](file:///d:/Project/gyaani/UI_COMPONENTS_AND_INTERACTION_PATTERNS.md) | `v0.1.0` | `49c31e7` | `a896b1b` | Reusable controls (5 button variants, inputs, password reveal, dropzone), Study Card, overlays (Modal, destructive Confirm, Drawer, Bottom Sheet, Popover, Tooltip), Global App Shell primitives, 3 provenance badges, Private/Shared AI pills, `chunk_id` citations, 5-mode selector, 9-format visual container, canonical Job Tracker, Low-Confidence Banner, quiz/flashcard/timer/Prep Score/calm-gamification patterns, keyboard/ARIA/reflow rules. |
| **2.4** | [LANDING_PAGE_DESIGN.md](file:///d:/Project/gyaani/LANDING_PAGE_DESIGN.md) | `v0.1.0` | `72c17f0` | `8def64a` | Public unauthenticated 6-section desktop & mobile ASCII wireframes (Sticky Nav, Hero w/ conceptual placeholder, 4 Problems + 4-Step Flow + 3 Segments, Core Feature Highlights, Trust/Privacy/Free-First/Accessibility band, 7-item FAQ & Footer), honest anti-hype guardrails (zero fake testimonials, zero exam guarantees). |
| **2.5** | [AUTH_AND_ONBOARDING_DESIGN.md](file:///d:/Project/gyaani/AUTH_AND_ONBOARDING_DESIGN.md) | `v0.1.0` | `1f1d580` | `06111e0` | Calm shared Auth Shell, provider-neutral Google OAuth (PKCE/`state`/`nonce`/CSRF) + Email/Password (`OQ-02` open), 5 screens (`/signup`, `/login`, `/verify-email`, `/forgot-password` + `/reset-password`, skippable 3-step `/onboarding`), non-enumerating errors, unchecked consent defaults (`ai_training_opt_in = false`, `leaderboard_opt_in = false`), `WCAG 3.3.8` paste-friendly inputs. |
| **2.6** | [DASHBOARD_AND_NAVIGATION_DESIGN.md](file:///d:/Project/gyaani/DASHBOARD_AND_NAVIGATION_DESIGN.md) | `v0.1.0` | `3392a98` | `2d5b2dd` | Persistent Global App Navigation Shell (collapsible desktop sidebar `240px–264px` / icon rail `64px–72px`, top header `56px–64px`, focus-trapped mobile drawer), `/dashboard` 12-col desktop & mobile wireframes, 8 widgets `(a)`–`(h)` incl. keyboard Customize mode, neutral `"Not enough data yet"` Prep Score, hideable `25/5` Timer, 3 cohort profiles (`MVP-042`), 4 key states. |
| **2.7** | [WORKSPACE_AND_MATERIAL_LIBRARY_DESIGN.md](file:///d:/Project/gyaani/WORKSPACE_AND_MATERIAL_LIBRARY_DESIGN.md) | `v0.1.0` | `c25d5b0` | `f97240a` | `/workspaces` library (Personal vs. Shared Group, nested folders `MVP-050`, search/filter/sort, `Grid \| List`, explicit pagination, RBAC + separate `can_comment`, `"Deleted User"`, `MVP-041` non-cascade delete), Upload & Ingestion Modal (`.pdf`/`.pptx`/`.docx`/notes/OCR/HWR, max 1 YT/chat, audio/video reject `MVP-008`, mandatory retain-vs-delete radio `PDR-002`), Split-Pane Reader & Editable Study-Kit View (mobile `Study Kit \| Source`, Version History drawer, Private/Shared AI `MEM-004`). |
| **2.8** | [QUIZ_FLASHCARD_AND_ASK_AI_DESIGN.md](file:///d:/Project/gyaani/QUIZ_FLASHCARD_AND_ASK_AI_DESIGN.md) | `v0.1.0` | `879ecca` | `f42ee22` | `/practice` (generator, Question Bank filters `MVP-034`, strict `Verified PYQ` / `AI-Generated` / `Student-Created` separation `MVP-052`, active quiz + Palette, 5-part wrong-answer feedback `MVP-033`, calm distraction-free Exam Simulation `MVP-053`), `/revision` Flip-Card (`Manual`/`AI-Recommended`, reduced-motion flip, `44–48px` rating bar, `"Deleted User"`), Ask AI & Doubt Solver (side drawer / `max 92vh` mobile sheet, `MEM-004`, 5 modes, `chunk_id`, `"Not enough information..."` fallback, max 1 YT/chat, HWR/OCR caution). |
| **2.9** | [ANALYTICS_GOALS_AND_REVISION_DESIGN.md](file:///d:/Project/gyaani/ANALYTICS_GOALS_AND_REVISION_DESIGN.md) | `v0.1.0` | `340f60b` | `1f6e045` | `/analytics` (private `Self` Prep Score w/ neutral state & no-guarantee disclaimer `APR-002`, private cross-workspace `CANONICAL_TOPIC_MASTERY`, provenance-filtered quiz history, study-time trends, color-blind-safe charts + accessible table fallback), `/planner` (multi-goal `MVP-026`, Conflict Detection & User Approval `MVP-043` w/ `Reject` default, two-way Google Calendar sync w/ `Disconnect` `Cancel` default), `/revision` queue overview & calm opt-in/hideable gamification (`leaderboard_opt_in = false`). |
| **2.10** | [RESPONSIVE_TABLET_AND_MOBILE_LAYOUTS.md](file:///d:/Project/gyaani/RESPONSIVE_TABLET_AND_MOBILE_LAYOUTS.md) | `v0.1.0` | `43aab9a` | `e4988e7` | Unified `bp.xs`–`bp.2xl` & shell matrix (mobile Drawer, tablet Icon Rail `64px–72px`, desktop Sidebar `240px–264px`, Exam Sim exception), Cross-Screen Responsive Matrix across Tasks 2.4–2.9, 4 high-complexity ASCII transition wireframes, touch/zoom/orientation/virtual-keyboard/safe-area/bilingual reflow rules, slim mobile offline sub-banner, 4-theme parity. |

### 2.1 Phase 2 Design Integration Flow

```mermaid
flowchart LR
    T21["2.1 Brand Guidelines & Visual Direction"]
    T22["2.2 Tokens, Type, Grid & 4-Theme Rules"]
    T23["2.3 Reusable Components & Patterns"]
    T24["2.4 Landing"]
    T25["2.5 Auth & Onboarding"]
    T26["2.6 Dashboard & App Shell"]
    T27["2.7 Workspaces & Study Kit"]
    T28["2.8 Quiz, Flashcards & Ask AI"]
    T29["2.9 Analytics, Goals & Revision"]
    T210["2.10 Responsive Tablet & Mobile Audit"]
    T211["2.11 Phase 2 Exit Gate"]
    P3["Phase 3: Project Foundation & Frontend"]

    T21 --> T22 --> T23
    T23 --> T24 & T25 & T26
    T26 --> T27 --> T28 --> T29
    T24 & T25 & T26 & T27 & T28 & T29 --> T210 --> T211 --> P3
```

---

## 3. Key Screens Cross-Audit Matrix (Tasks 2.4–2.10)

Every screen specification created across **Tasks 2.4–2.10** was audited against five cross-cutting Phase 2 quality pillars: (1) **Token & Component Reuse**, (2) **Brand, Voice & Honesty Guardrails**, (3) **Privacy & Provenance**, (4) **Accessibility & Bilingual Readiness**, and (5) **Offline & Error Honesty**.

| Screen / Spec | Token & Component Reuse *(2.2 / 2.3)* | Brand, Voice & Honesty Guardrails | Privacy & Provenance *(MEM-004 / MVP-052)* | Accessibility & Bilingual Readiness | Offline & Error Honesty *(MVP-047)* | Spec Coverage |
| :--- | :--- | :--- | :--- | :--- | :--- | :---: |
| **Landing Page** *(Task 2.4)* | Semantic tokens & Task 2.3 components; zero duplicated hex tables *(see Sec. 4.1 `accent.onBg` note)*. | 100% free + fair-use limits; zero coaching hype, panic countdowns, exam guarantees, fake testimonials, or user counts; accurate upload exclusions. | Explicitly shows `Verified PYQ` / `AI-Generated` / `Student-Created` & Private vs. Shared AI; zero unauthenticated live AI calls. | Skip link, landmarks, single `<h1>`, `44×44px` floor, `320px`/`400%` reflow, FAQ `aria-expanded`, 4 themes, `EN`/`HI` expansion. | N/A (public static marketing page; conceptual preview placeholder labeled `"Illustrative Example"`). | **Pass** |
| **Auth & 3-Step Onboarding** *(Task 2.5)* | Semantic tokens & Task 2.3 components; zero duplicated hex tables. | Calm editorial card; zero fake urgency/paywalls; zero confetti on onboarding completion; plain-language privacy notice. | Unchecked defaults (`Terms`, `ai_training_opt_in = false`, `leaderboard_opt_in = false`); vendor-neutral OAuth (`OQ-02` open); generic non-enumerating errors. | `WCAG 3.3.8` paste-friendly inputs (`autocomplete`/`inputmode`), `16px+` mobile font, `44×44px` floor, `320px` reflow, focus move on step change, 4 themes. | Offline banner disables sign-in/OAuth cleanly; `429` cooldown (`tabular-nums`); expandable `request_id` on `5xx`. | **Pass** |
| **Global Shell & Dashboard** *(Task 2.6)* | Reuses Task 2.2 tokens & Task 2.3 shell primitives; zero duplicated hex tables. | Neutral `"Not enough data yet"` Prep Score + no-exam-guarantee disclaimer; zero guilt/panic streaks; `leaderboard_opt_in = false`. | Private `Self` Prep Score; RBAC-scoped recents; 3 cohort profiles (`MVP-042`, `TU-OQ-10` assumptions). | Non-color active nav bar, keyboard Customize (`Move Up/Down`, `Show/Hide`), focus-trapped mobile drawer, `44×44px`, `320px`, 4 themes. | Offline pill/sub-banner; cached reading & flashcards enabled; live AI/uploads disabled w/ tooltips; scoped `request_id` error cards. | **Pass** |
| **Workspaces, Library & Upload** *(Task 2.7)* | Task 2.6 shell + Task 2.2 tokens + Task 2.3 cards/modals/dropzone; zero duplicated hex tables. | Inline `.mp3`/`.mp4`/`.wav` rejection (`MVP-008`); max 1 YT/chat w/ transcript honesty; mandatory retain-vs-delete radio (`PDR-002`); calm empty states. | Personal vs. Shared Group; `Owner`/`Editor`/`Viewer` + separate `can_comment`; `"Deleted User"`; `MVP-041` non-cascade delete safeguard; Private vs. Shared AI pill. | Keyboard `role="tree"` folders, `aria-expanded`, `Cancel`-default delete modal, `44×44px`, `320px` reflow, `EN`/`HI` expansion, 4 themes. | Canonical `202` Job Tracker (`queued`→`completed`/`failed`/`cancelled`, zero fake `%`); cached read offline; upload/edit-shared disabled w/ tooltip; `request_id`. | **Pass** |
| **Split-Pane Reader & Study Kit** *(Task 2.7)* | Task 2.2 tokens + Task 2.3 tabs, Mode Selector, Visual Container, Citation Chips, Drawer. | Dashed low-confidence OCR/HWR banner (`AI-OQ-02` open); neutral empty formulas (`FR-013`); non-destructive Version History restore. | Validated `chunk_id` citations only (`"Source removed"` fallback); `"Deleted User"` attribution; Private vs. Shared Group AI pill (`MEM-004`). | Keyboard `role="separator"` splitter, mobile `Study Kit \| Source` toggle, self-contained visual scroll/zoom + alt text, `1.65–1.75` Devanagari/LaTeX LH, 4 themes. | Cached Study Kits readable offline; Ask AI/PDF export disabled w/ tooltip; scoped tab errors w/ `request_id`. | **Pass** |
| **Quiz, Question Bank & Exam Sim** *(Task 2.8)* | Task 2.6 shell + Task 2.2 tokens + Task 2.3 quiz/palette/timer/modal components. | Calm Exam Sim timer (zero red panic flash); uncertain-pattern confirm (`MVP-052`); 5-part wrong-answer feedback (`MVP-033`); post-submit rubric (`AIR-006`). | Strict `Verified PYQ` vs. `AI-Generated` vs. `Student-Created` separation (`MVP-052`); private `Self` attempts even in shared workspaces. | `48px` option cards, non-color Palette shapes + Bottom Sheet, `Cancel`-default confirm-submit modal, `role="radiogroup"`, 4 themes, LaTeX/Devanagari LH. | Offline banner disables live generation & grading; `202` Job Tracker for quiz gen; answers preserved on error w/ `request_id`. | **Pass** |
| **Flashcards & Active Recall** *(Task 2.8)* | Task 2.2 tokens + Task 2.3 Flashcard, Citation Chips, Badges, Progress Bar. | Calm session-complete summary (zero confetti, zero streak-danger copy); `Manual` vs. `AI-Recommended` (`MVP-023`). | `FLASHCARD_REVISION` preserves stable ID/schedule; `"Deleted User"` attribution; validated `chunk_id` citations. | Reduced-motion flip (`instant`/`<= 80ms`), input-safe `Space`/`Enter` & `1–4` keys, `44–48px` rating bar (`2×2` mobile / `4-up` desktop), `aria-hidden` back face. | `[Offline copy]` badge; offline playable w/ UUIDv4 `client_event_id` queue & reconnect sync (`MVP-047`). | **Pass** |
| **Ask AI & Doubt Solver** *(Task 2.8)* | Task 2.2 tokens + Task 2.3 Drawer/Sheet, AI Pill, Mode Selector, Citation Chips, Dropzone. | Honest `"Not enough information in your materials"` fallback (`AI-OQ-03` open); dashed OCR/HWR caution (`AI-OQ-02` open); max 1 YT/chat (`YT: 0/1`). | Persistent **`Private Individual AI`** vs. **`Shared Group AI`** pill (`MEM-004`); `Viewer` read-only in Group AI; validated `chunk_id` only. | `max 92vh` mobile sheet / `420px` tablet drawer / docked desktop panel; `16px+` composer; virtual-kbd safe; `Enter` send / `Escape` close; 4 themes. | Disabled offline w/ explanatory tooltip; `202` Job Tracker for heavy doubt jobs; draft preserved on error w/ `request_id`. | **Pass** |
| **Analytics & Prep Score** *(Task 2.9)* | Task 2.6 shell + Task 2.2 tokens + Task 2.3 Prep Score, Visual Container, Table, Pagination. | Neutral `"Not enough data yet"` (never `0%`/red); `"How calculated?"` popover; persistent no-exam-rank/cutoff disclaimer (`APR-002`). | Strictly private `Self` (`MEM-004`); private cross-workspace `CANONICAL_TOPIC_MASTERY`; provenance filters (`MVP-052`); `quiz_title_snapshot`. | Color-blind-safe charts (strokes/shapes/labels) + accessible `Chart \| Table` fallback (`<table>` w/ `<th scope>`), contained scroll wrapper, 4 themes. | Last cached snapshot labeled w/ timestamp offline; live recompute disabled; scoped widget errors w/ `request_id`. | **Pass** |
| **Planner, Calendar & Revision Queue** *(Task 2.9)* | Task 2.6 shell + Task 2.2 tokens + Task 2.3 Alert Banner, Modal, Confirm, Tabs, Toggle. | Never silently overwrites student blocks (`MVP-043`); calm `"Why recommended"` rationale; zero panic/guilt reminders; `leaderboard_opt_in = false`. | Private goals/calendar; `(calendar_connection_id, idempotency_key)` + `etag`/`local_version`; zero private leaks on opt-in rankings. | `Reject / Keep Mine` default on conflict modal; `Cancel` default on Calendar `Disconnect`; mobile `Goals \| Schedule \| Sync` tabs; `44×44px`; 4 themes. | Cached queue playable via `client_event_id`; Calendar `Sync Now` & AI proposals paused offline w/ tooltip; scoped `request_id` errors. | **Pass** |
| **Responsive Tablet & Mobile Audit** *(Task 2.10)* | Unified `bp.xs`–`bp.2xl` referencing Task 2.2 tokens only; zero duplicated hex tables. | Preserves calm minimalism, Exam Sim exception (`MVP-053`), and zero crowding across `320px`–`1536px+`. | Preserves identical RBAC, `MEM-004`, and provenance visibility at every breakpoint (never hides privacy pills on mobile!). | `44×44px` (`8px` gap), `320px`/`400%` reflow, orientation state preservation, short-landscape padding, `16px` mobile input, `dvh`/safe-area insets, Devanagari LH. | Slim mobile offline sub-banner (`< 640px`); tap-accessible disabled reasons (no hover-only info on touch). | **Pass** |

---

## 4. Cross-Document Consistency & Gap Check

*(Audited directly across all 10 Phase 2 deliverables, `PHASE_1_TECHNICAL_DECISIONS_AND_APPROVAL.md`, and all 5 tracking documents, plus read-only `Select-String` hex scan and `git log --oneline -n 22`. **Zero** earlier files were modified during Task 2.11.)*

### 4.1 Verified Cross-Document Findings

| # | Finding / Variance Detected | Affected Documents | Impact & Severity | Recommended Resolution |
| :---: | :--- | :--- | :---: | :--- |
| **1** | **Dark-Mode Primary Button Ink Binding (`accent.bg` + `text.primary` vs. `#171717`):** `DESIGN_SYSTEM_TOKENS_AND_RULES.md` Sec. 4.3 explicitly specifies **`#171717`** ink on `dark.accent.bg` (`#F25623`, **`5.23:1` AA Pass**), because `dark.text.primary` is **`#F3EDDA`** (`2.93:1` **FAIL** on `#F25623` per Task 2.1 Sec. 3.2!). However, Task 2.3 line 53 writes `` `accent.bg` fill, `text.primary` ink *(Light/Dark)* / `#000000` ink *(HC)* `` and Task 2.4 line 230 writes `` `accent.bg` + `text.primary` / `#000000` (HC) ``. | `UI_COMPONENTS_AND_INTERACTION_PATTERNS.md` (`:53`), `LANDING_PAGE_DESIGN.md` (`:230`), vs. `DESIGN_SYSTEM_TOKENS_AND_RULES.md` Sec. 4.2–4.4 | **Important (Phase 3 Contrast Bug Prevention)** | **In Phase 3 CSS tokens,** introduce an explicit semantic token **`accent.onBg`** (`#171717` in Light & Dark, `#000000` in Light HC & Dark HC) and bind all `accent.bg` button/pill ink to `accent.onBg` — **never** `text.primary`. *(Non-blocking for Task 2.11 approval once tracked here.)* |
| **2** | **Stale Internal Spec Headers (Tasks 2.1–2.10):** All 10 committed Phase 2 deliverables retain their pre-closure header text (`Status: Approved — Awaiting Git Commit/Push (not yet Completed)`) and original `Next Sequential Task` labels (e.g., Task 2.2 says `pending task planning`; Task 2.9 says `Tasks 2.10–2.11`). | Tasks 2.1–2.10 spec headers (same pattern noted in Phase 1 Task 1.10 Sec. 5.2) | **Low (Cosmetic)** | Authoritative closure status lives in Git history (`0739a00`–`43aab9a`, closures `9db06eb`–`e4988e7`) and the 5 tracking docs. Optional bulk header-sync pass later if desired. |
| **3** | **5-Part Wrong-Answer Feedback Slot Order (Slots 3 & 4 Swapped):** Task 2.3 Sec. 5.2 lists `(3) Source Reference Chips, (4) Weak-Concept Tag`; Task 2.8 Sec. 2.3 lists `(3) Weak-Concept Link, (4) Validated Source Reference`. Both contain all 5 approved `MVP-033` parts. | `UI_COMPONENTS_AND_INTERACTION_PATTERNS.md` Sec. 5.2 vs. `QUIZ_FLASHCARD_AND_ASK_AI_DESIGN.md` Sec. 2.3 | **Low (Order Harmonization)** | Standardize one canonical order in **Phase 3** component templates (`1. Answer, 2. Explanation, 3. Source Reference, 4. Weak-Concept Link, 5. Targeted Next Practice` — or Task 2.8 order — consistently across `/practice` and review history). |
| **4** | **Mobile Bottom Sheet Max-Height Cap (`85vh` vs. `92vh`):** Task 2.3 Sec. 3.2 sets general Mobile Bottom Sheets to `max 85vh`; Tasks 2.8 & 2.10 set the Ask AI / Doubt Solver sheet to `max 92vh`. | `UI_COMPONENTS_AND_INTERACTION_PATTERNS.md` Sec. 3.2 vs. Tasks 2.8 & 2.10 | **Info (Intentional Specialization)** | Keep `max 85vh` for compact pickers/citations/mode sheets and `max 92vh` (w/ `dvh` virtual-keyboard support) for Ask AI / Doubt Solver chat threads in **Phase 3**. |
| **5** | **`bp.md` Tablet Navigation Default Harmonization:** Task 2.6 Sec. 2.2 left `bp.md` (`768px–1023px`) flexible (`Collapsed Icon Rail or Mobile Drawer`); Task 2.10 Sec. 2 locks the clearer default (**Collapsed Icon Rail `64px–72px`** on `bp.md`, expandable to Drawer/overlay). | `DASHBOARD_AND_NAVIGATION_DESIGN.md` Sec. 2.2 vs. `RESPONSIVE_TABLET_AND_MOBILE_LAYOUTS.md` Sec. 2 | **Info (Harmonized)** | Implement Task 2.10's refined default (**Icon Rail `64px–72px`** at `bp.md`) in **Phase 3**. |
| **6** | **Minor Color Alias Naming:** Phase 1 & `PROJECT_CONTEXT.md` Sec. 11 use *Warm Ivory / Black / Orange / Dark Gray*; Tasks 2.1–2.2 use descriptive *Warm Cream / Deep Charcoal / Saffron-Orange / Neutral Gray* alongside exact Phase 1 aliases. | `PROJECT_CONTEXT.md`, `PRD.md` vs. Tasks 2.1–2.2 | **Low (Cosmetic)** | Exact hex values (`#F3EDDA`, `#171717`, `#F25623`, `#4D4D4D`) match **100%** across every document. |
| **7** | **Raw Hex Reference Check (Tasks 2.3–2.10):** Verified via `Select-String -Pattern '#[0-9A-Fa-f]{6}'` — **zero** duplicated raw hex tables exist outside Tasks 2.1–2.2. Only 4 brief inline ink references appear in Task 2.3 (`:53`, `:78`, `:222`, `:250`), 1 in Task 2.4 (`:230`), and 1 warning in Task 2.10 (`:259`). | Tasks 2.3–2.10 | **Pass** | Clean single-source token discipline maintained across Phase 2; see Finding #1 for `accent.onBg`. |
| **8** | **`MVP-UNR-14` Status Note in `PROJECT_CONTEXT.md`:** Line 171 still lists `MVP-UNR-14` in the open-items summary sentence, whereas Task 2.2 (`731fc46`) already established the approved baseline Light/Dark/Light HC/Dark HC token tables (with live browser/OS forced-colors QA deferred to Phases 3–12). | `PROJECT_CONTEXT.md` (`:171`) vs. `DESIGN_SYSTEM_TOKENS_AND_RULES.md` Sec. 7.1 | **Low (Tracking Drift)** | Note `MVP-UNR-14` as *"baseline tokens approved in Task 2.2; live browser/forced-colors QA deferred to Phases 3–12"* during the Task 2.11 tracking update. |

### 4.2 Minor Screen-Coverage Gaps (Non-Blocking Implementation-Time Refinement Notes)

The following secondary routes/modals are **referenced** inside Tasks 2.5–2.9 (and fully backed by Phase 1 database/security contracts and Task 2.3 reusable components) without dedicated standalone ASCII wireframe sections in Phase 2:

| Secondary Screen / Modal | Referenced In | Existing Backing Contracts | Target Refinement Phase |
| :--- | :--- | :--- | :--- |
| **Settings, Privacy / Account Deletion & Personalization Memory Inspector (`/settings`)** — profile, theme/text-size/language, notification prefs, Calendar shortcut, Memory review/edit/reset/disable (`MEM-002`–`003`), `ai_training_opt_in`, **Account Deletion + Sole-Owner Transfer-or-Delete Pre-Gate** | Task 2.5 Step 3, Task 2.6 sidebar, Task 2.9 reminders | Task 1.6 Sec. 8.2, Task 1.7 Sec. 5.3 (8-step purge), Task 2.3 Sec. 3.2 (`Confirmation Dialog` w/ typed confirm + `Slide-Over Drawer`), Task 2.5 defaults | **Phases 3, 5 & 11** *(UI built cleanly from Task 2.3 components; optional quick wireframe refinement prior to Phase 5)* |
| **Unified Saved History (`/history`)** — processing job history, completed PDF exports (signed download URLs), and past attempts | Task 2.6 sidebar (`MVP-024`, `028`, `041`) | Partially covered by Task 2.7 (`Version History` drawer + Job Tracker) and Task 2.9 (`Quiz & Assessment History` on `/analytics`); Task 2.3 table/pagination | **Phases 3, 6 & 10–11** |
| **Shared Workspace Collaboration Chrome** — Owner-only `Share` / Member & `can_comment` management modal, Workspace Chat panel, Threaded Comments / `@mentions`, and Live Co-Editing presence/cursors | Task 2.7 (`[Share*]` stub, `can_comment` pill) | `MVP_SCOPE.md` `MVP-014`–`018`; Task 2.3 `Modal` / `Drawer` / `AI Context Pill`; gated on **`MVP-UNR-05`** & **`MVP-UNR-06`** | **Phase 8** (`Interactive Learning Features` / `SPK-04`) |
| **Standalone Study Timer Report & Manual Time Correction Modal (`/timer`)** | Task 2.6 Timer widget, Task 2.9 `Timer Report` link | `MVP-030`, `044`; `TIMER_CORRECTION_AUDIT`; Task 2.3 `Modal` + accessible `<table>` | **Phases 10–11** |

*(None of these four items block Task 2.11 approval or starting Phase 3 foundation scaffolding; each builds strictly from approved Phase 1 contracts and Task 2.2/2.3 tokens/components.)*

---

## 5. Master Open Questions & Deferred Items Register (Carried Forward from Phase 2)

*(Zero unresolved items have been silently closed, approximated, or invented below.)*

### 5.1 Open Questions Preserved Verbatim

| ID | Open Question / Unresolved Item | Target Phase / Track | Tag |
| :--- | :--- | :--- | :--- |
| **`TU-OQ-02`** | **Study Time Measurement & Idle Timeout Definition** (active study-time counting vs. idle cutoff) | **Phase 10** Analytics Design | `Open Question` |
| **`TU-OQ-03` / `OQ-07`** | **Preparation Score Formula, Min Assessment Threshold & Weak-Topic Cutoffs** | **Phases 9–10** Analytics Design | `Open Question` |
| **`TU-OQ-04`** | **Wrong-Answer Additional Practice Mechanics & Quotas** (pre-generated reserve vs. on-demand AI generation) | **Phase 9** / Cost Calibration | `Open Question` |
| **`TU-OQ-05`** | **Competitive Exam Question-Pattern Depth** (MSQ, NAT, assertion-reason, caselets rollout depth/timing) | **Phase 9** / V4 Catalog | `Open Question` |
| **`TU-OQ-06`** | **Younger-Student / Minor Guardrails (Classes 6–8)** (age-gating, guardian consent, plain-language privacy notice readability) | Legal / Privacy Review *(pre-launch)* | `Open Question` |
| **`TU-OQ-07`** | **Notes vs. Summaries UX Distinction** (pedagogical differentiation & Study Kit tab wording) | UX Research / **Phase 3+** | `Open Question` |
| **`TU-OQ-08`** | **Goal-Based Personalization Granularity & Burnout-Safe Missed-Goal Adjustment Rules** | **Phase 11** / Product Design | `Open Question` |
| **`TU-OQ-09`** | **Hindi Output Terminology Style** (everyday academic Hindi + inline English terms vs. formal-Hindi toggle) | **V1–V2** User Research / Phase 7 | `Open Question` |
| **`TU-OQ-10`** | **Empirical Cohort Validation (V1–V3)** (School/College/Competitive profile defaults, density, pacing & device mix remain unvalidated hypotheses) | **V1–V3** User Research | `Open Question` |
| **`OQ-06` / `MVP-UNR-13`** | **PDF Export Engine (`WeasyPrint` vs. `Typst` vs. sandboxed Chromium) & 9-Format Visual Diagram Libraries** (`SPK-01`) | **Phases 3 & 6** (`SPK-01`) | `Open Question` |
| **`OQ-08` / `MVP-UNR-09`** | **SM-2 vs. FSRS Algorithm, Recall Scale/Intervals, Baseline Reminder Channel (In-App vs. Email) & Anti-Guessing XP Rules** | **Phases 9–11** | `Open Question` |
| **`OQ-09` / `OQ-12` / `MVP-UNR-15`** | **Exact Numerical Fair-Use Quotas** (file size, pages, OCR/HWR, daily AI/Doubt/Group limits) **& Log/Backup Retention TTLs** | **Phase 7** / Beta `V3` / Pre-Launch | `Open Question` |
| **`OQ-10` / `MVP-UNR-08`** | **Full Day-One Hindi UI Chrome Localization** (navigation, buttons & system chrome alongside `EN`/`HI` study content) | **Phase 3** Frontend / Localization Plan | `Open Question` |
| **`OQ-13` / `MVP-UNR-04`** | **Legacy `.ppt`/`.doc` Support & Exact Plain-Text Upload Extensions (`.txt`, `.md`)** | **Phase 6** Ingestion | `Open Question` |
| **`OQ-14`** | **Material Deletion Impact on Aggregate Historical Analytics** (`SET NULL` vs. recalc/purge) | **Phase 10** Analytics Design | `Open Question` |
| **`MVP-UNR-05`** | **Shared Workspace Sharing Limits, Invite Mechanics, Global Search Indexing & Chat/Comment Moderation** | **Phase 8** Collaboration | `Open Question` |
| **`MVP-UNR-06`** | **CRDT/OT Library & Python Server Interop** (`TipTap`/`Yjs`/`pycrdt` vs. alternative; `SPK-04`) | **Phase 8** (`SPK-04`) | `Open Question` |
| **`AI-OQ-02`** | **Numeric `ocr_confidence` Threshold** triggering low-confidence caution banners | **Phases 6–7** | `Open Question` |
| **`AI-OQ-03`** | **Hybrid RAG `insufficient_context` Relevance Cutoff** triggering honest fallback | **Phase 7** AI Eval | `Open Question` |
| **`AI-OQ-04`** | **Short-Answer Rubric Grading Output Scale** (discrete labels vs. `0.0–1.0` decimal) | **Phases 7–9** | `Open Question` |
| **`SEC-OQ-03`** | **Password Policy, Email-Verification Hard vs. Soft Gate, Reset/Invite Token TTLs & Refresh Cookie `Max-Age`** | **Phase 5** Auth | `Open Question` |

#### Adjacent Phase 1 Open Items Still Active Upstream (Cross-Reference)

- **`OQ-02`** (direct FastAPI OAuth/JWT vs. Supabase Auth candidate — Phase 5 / `SPK-03`), **`OQ-04`** (YouTube transcript extraction lib — Phase 6), **`MVP-UNR-07`** (curated PYQ/syllabus catalog scope — Pre-Phase 8), **`MVP-UNR-11` / `SEC-OQ-02`** (offline IndexedDB wrapper & client-side encryption model — Phases 3/12), **`PyMuPDF` AGPLv3 vs. BSD `pypdf`** (Phases 4/6), **`SEC-OQ-01`**, **`SEC-OQ-04`–`06`**, **`AI-OQ-01`**, **`AI-OQ-05`**, embedding vector dimension (Phases 4/7), and **`MVP-UNR-14`** *(baseline tokens approved in Task 2.2; live browser/forced-colors QA deferred to Phases 3–12)*.

### 5.2 Items Explicitly Deferred From Phase 2

| Deferred Scope | Target Phase | Tag |
| :--- | :--- | :--- |
| **React/Vite/TypeScript Setup, Tailwind Breakpoints & CSS Custom Properties** *(incl. dedicated **`accent.onBg`** Dark-mode ink fix from Sec. 4.1)*, **JSON Token Exports, SVG Logo/Wordmark/Icon Artwork, KaTeX & Chart Library Wiring (`Recharts` / `Mermaid` / `React Flow` candidates), Open-Source Font Bundling (`Inter`/`Noto Sans` + `Noto Sans Devanagari` + `JetBrains Mono`) & `dvh`/Safe-Area Utilities** | **Phase 3: Project Foundation & Frontend** | `Deferred` |
| **Backend Database (`PostgreSQL` + `pgvector`), Auth & Session Security (`OQ-02`, `SEC-OQ-03`), Document/OCR/HWR/YouTube Ingestion & PDF Export Engine (`OQ-06`, `OQ-13`), Free-First AI Routing & Benchmarks (`OQ-01`, `DS-01`–`08`, Gate A/B), Real-Time Collab/Quizzes/Exams, Spaced Repetition (`OQ-08`), Deterministic Analytics (`TU-OQ-02`/`03`), Goals/Reminders/Two-Way Google Calendar Sync & Legal Policy Finalization** | **Phases 4–11** *(+ Pre-Launch Legal Review)* | `Deferred` |
| **Live Browser & Mobile/Tablet Device QA** (iOS Safari, Android Chrome, Windows Edge/Firefox), **Virtual-Keyboard Checks**, **`@axe-core/playwright` Audits**, **NVDA / VoiceOver Screen-Reader Passes**, **`320px` / `200%`–`400%` Zoom Verification**, **OS `forced-colors` Checks**, **Bilingual Devanagari + LaTeX PDF Visual QA** & **4-Theme Screenshot Diffing** | **Phases 3–12** | `Deferred` |

---

## 6. Phase 2 Exit Checklist & Formal Sign-Off Block

### 6.1 Phase 2 Exit Checklist (`P2-EXIT-01` through `P2-EXIT-12`)

| Check ID | Exit Criterion | Evidence | Status |
| :--- | :--- | :--- | :---: |
| **`P2-EXIT-01`** | Tasks 2.1–2.10 deliverables exist, are reviewed, approved, committed & pushed to `origin/master`. | Commits `0739a00`/`9db06eb` → `43aab9a`/`e4988e7` verified via `git log --oneline -n 22` | **Pass** |
| **`P2-EXIT-02`** | Brand identity (`Gyaani / ज्ञानी`), exact approved palette (`#F3EDDA`, `#171717`, `#F25623`, `#4D4D4D`), WCAG 2.1 contrast guardrails & calm anti-hype tone finalized. | `BRAND_GUIDELINES_AND_VISUAL_DIRECTION.md` (`v0.1.0`, `0739a00`) | **Pass** |
| **`P2-EXIT-03`** | Typography (`display`–`code`, Devanagari/LaTeX LH, `0.90×`–`1.30×`), `4px`/`8px` spacing, max 2-level card nesting, verified 4-theme token baseline (`MVP-UNR-14`) & `bp.xs`–`bp.2xl` rules defined. | `DESIGN_SYSTEM_TOKENS_AND_RULES.md` (`v0.1.0`, `731fc46`) | **Pass** |
| **`P2-EXIT-04`** | Reusable controls, overlays, shell primitives, academic/AI badges, Job Tracker, Low-Confidence Banner, quiz/flashcard/timer/Prep Score/calm-gamification patterns & ARIA rules defined using semantic tokens only. | `UI_COMPONENTS_AND_INTERACTION_PATTERNS.md` (`v0.1.0`, `49c31e7`) | **Pass** |
| **`P2-EXIT-05`** | All key screen wireframes (Landing, Auth & 3-Step Onboarding, Dashboard & Persistent Shell, Workspaces/Upload/Split-Pane Study Kit, Quiz/Exam Sim/Flashcards/Ask AI & Doubt Solver, Analytics/Planner/Calendar/Revision Queue) completed for desktop & mobile. | Tasks 2.4–2.9 (`72c17f0` → `340f60b`) | **Pass** |
| **`P2-EXIT-06`** | Unified responsive breakpoint matrix, tablet/mobile shell behavior (`Drawer` / `Icon Rail` / `Sidebar`), multi-pane transition wireframes, `44×44px` touch floor, `320px`/`400%` reflow & `16px+` mobile input rules consolidated. | `RESPONSIVE_TABLET_AND_MOBILE_LAYOUTS.md` (`v0.1.0`, `43aab9a`) | **Pass** |
| **`P2-EXIT-07`** | Cross-screen honesty, privacy & provenance enforced (`MEM-004` Private vs. Shared Group AI, private `Self` analytics/`CANONICAL_TOPIC_MASTERY`, neutral `"Not enough data yet"` Prep Score, no exam guarantees, `Verified PYQ`/`AI-Generated`/`Student-Created`, `MVP-041` non-cascade delete, `"Deleted User"`, `leaderboard_opt_in = false`, `ai_training_opt_in = false`). | Section 3 Cross-Audit Matrix | **Pass** |
| **`P2-EXIT-08`** | Offline & error honesty (`client_event_id` queue, disabled reasons on touch & desktop, slim mobile offline sub-banner, `202` Job Tracker w/ zero fake `%`, expandable `request_id` error cards) consistent across all core screens. | Section 3 Cross-Audit Matrix & Tasks 2.6–2.10 | **Pass** |
| **`P2-EXIT-09`** | Cross-document consistency & gap audit completed — **including catching Dark-mode `accent.onBg` ink requirement (`#171717` vs. `text.primary`)** plus minor header/ordering drift & secondary route refinement notes (`/settings`, `/history`, collab modals, `/timer`). | Section 4.1 & Section 4.2 | **Pass** |
| **`P2-EXIT-10`** | All Phase 2 and cross-phase open questions (`TU-OQ-02`–`10`, `OQ-06`–`10`, `OQ-13`, `OQ-14`, `MVP-UNR-04`–`06`, `08`, `09`, `13`, `AI-OQ-02`–`04`, `SEC-OQ-03`, etc.) and Phase 3–12 deferrals preserved verbatim without invented answers. | Section 5.1 & Section 5.2 | **Pass** |
| **`P2-EXIT-11`** | Zero React/TSX, HTML, CSS, Tailwind, JSON token files, or SVG/raster assets created; zero modifications to earlier specs or the 5 tracking docs; zero Git write commands executed. | Verified via `git status` (untracked `PHASE_2_UI_UX_REVIEW_AND_APPROVAL.md` only) | **Pass** |
| **`P2-EXIT-12`** | **Formal Stakeholder Sign-Off** closing Task 2.11 and authorizing entry to **Phase 3: Project Foundation & Frontend**. | Section 6.2 below | **Pass (Approved 2026-12-23)** |

### 6.2 Formal Phase 2 Approval Sign-Off

| Field | Value |
| :--- | :--- |
| **Gate Name** | Phase 2 Exit Gate — *Approved UI/UX & Design System Package* (Task 2.11) |
| **Authorizes Entry To** | **Phase 3: Project Foundation & Frontend** *(carrying forward `accent.onBg` CSS token requirement from Sec. 4.1 Finding #1, secondary route refinement notes from Sec. 4.2, and all open/deferred items in Sec. 5)* |
| **Approver** | Aditya Kumar Singh (Project Owner) |
| **Approval Status** | **Approved — Awaiting Git Commit/Push** |
| **Approval Date** | `2026-12-23` |
| **Notes / Conditions** | Approved by Aditya Kumar Singh on 2026-12-23. Carries forward dedicated `accent.onBg` Dark-mode ink requirement (Sec. 4.1 Finding #1), secondary-route refinement notes (Sec. 4.2), and all open/deferred items (Sec. 5). Do not start Phase 3 until Git closure completes. |
