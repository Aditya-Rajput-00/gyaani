# Landing Page Design: Gyaani (ज्ञानी)

**Tagline:** *Learn Smarter. Remember Better.*

---

## 1. Document Metadata, Purpose, Scope Boundaries & Taxonomy

| Attribute | Value |
| :--- | :--- |
| **Product Name** | Gyaani (ज्ञानी) |
| **Document Title** | Landing Page Wireframe, Content Spec & Token/Component Mapping — Phase 2, Task 2.4 |
| **Roadmap Phase** | Phase 2: UI/UX & Design System (14-Phase Project Roadmap) |
| **Version** | `v0.1.0` — Approved — Awaiting Git Commit/Push |
| **Status** | Approved — Awaiting Git Commit/Push (not yet Completed) |
| **Last Updated** | 2026-12-23 |
| **Upstream Baseline** | Phase 1 Completed (`daa3ea8`, closure `1d27d42`); Task 2.1 Completed (`BRAND_GUIDELINES_AND_VISUAL_DIRECTION.md` `v0.1.0`, `0739a00`, closure `9db06eb`); Task 2.2 Completed (`DESIGN_SYSTEM_TOKENS_AND_RULES.md` `v0.1.0`, `731fc46`, closure `41013ad`); Task 2.3 Completed (`UI_COMPONENTS_AND_INTERACTION_PATTERNS.md` `v0.1.0`, `49c31e7`, closure `a896b1b`) |
| **Next Sequential Task** | Phase 2, Task 2.5 — Authentication & Onboarding screens *(Not Started)* |

### 1.1 Document Purpose

This document defines the **information architecture, desktop and mobile wireframes, draft messaging/copy direction, trust guardrails, semantic token mapping, reusable component mapping, responsive behavior, and accessibility rules** for Gyaani's public unauthenticated landing page. It translates the approved Phase 1 product scope (`PRD.md` `v0.2.0`, `TARGET_USERS_AND_PROBLEMS.md`, `MVP_SCOPE.md` `v0.1.4`, `DECISIONS.md`, `PROJECT_CONTEXT.md`) and Phase 2 Tasks 2.1–2.3 into an actionable blueprint for Phase 3 frontend implementation.

### 1.2 Explicit Scope Boundaries & Disclaimers

> [!WARNING]
> **Documentation-Only Landing Page Spec — Not Code, Vector Assets, or Finalized Marketing Copy:**
> 1. **No Implementation Code:** This document contains **no** React/TSX, HTML, CSS, Tailwind configuration, JSON token exports, or interactive prototypes (implementation belongs in **Phase 3**).
> 2. **No Generated Visual Assets:** Contains **no** SVG logo files, favicons, PNG mockups, or illustrations. Hero and feature previews use ASCII structural wireframes and conceptual placeholder descriptions only.
> 3. **Draft Example Copy Only:** Headlines, subheadings, labels, and FAQ answers are **proposed draft examples** illustrating tone, honesty, and length budgets—not legally reviewed policy text or final localized Hindi UI copy.
> 4. **No Silent Resolution of Open Questions:** Unresolved items (`TU-OQ-07`, `TU-OQ-09`, `OQ-10`/`MVP-UNR-08`, `OQ-06`/`MVP-UNR-13`, `TU-OQ-06`, `TU-OQ-10`, plus adjacent open items) remain preserved intact in Section 6 without invented answers.
> 5. **Not Accessibility Certification:** Contrast, keyboard, ARIA, and reflow rules here inherit Task 2.2/2.3 requirements; live verification (`@axe-core/playwright`, screen-reader passes, `320px`/`400%` zoom QA) happens in **Phases 3–12**.

### 1.3 Decision Classification Taxonomy

| Tag | Meaning |
| :--- | :--- |
| **`Approved`** | Product scope, honesty guardrail, brand rule, or accessibility requirement finalized in Phase 1 or Tasks 2.1–2.3. |
| **`Proposed`** | Recommended landing-page layout, section order, draft copy example, CTA framing, or mapping rule awaiting Task 2.4 approval. |
| **`Open Question`** | Unresolved product, localization, UX, legal, or library decision preserved verbatim without invented answers. |
| **`Deferred`** | Assigned to a later Phase 2 wireframe task (e.g., Auth screens in Task 2.5), Phase 3 assets/code, or Phases 3–12 live QA. |
| **`Assumption`** | Unvalidated premise about student cohort behavior, conversion flow, or reading expectations requiring user research (`TU-OQ-10`). |

---

## 2. Goals, Target Audiences & Honest Positioning Rules

### 2.1 Target Student Segments

Gyaani's landing page presents **one unified, calm academic identity** that clearly welcomes all three confirmed student segments (`TARGET_USERS_AND_PROBLEMS.md` Sec. 3, `MVP-042`) without splitting into noisy coaching sub-brands:

| Segment | Confirmed Scope | Landing-Page Resonance Angle *(Draft)* | Tag |
| :--- | :--- | :--- | :--- |
| **School Students (Classes 6–12)** | Middle and senior secondary students across school and board exams. | Plain-language chapter explanations, definitions, formula sheets, bilingual `EN`/`HI` support, and printable PDF revision packs. | `Approved` *(scope)* / `Assumption` *(behavior, `TU-OQ-10`)* |
| **College Students (UG/PG)** | Undergraduate and postgraduate students across disciplines. | Fast synthesis across dense lecture decks (`.pptx`), PDFs, handouts (`.docx`), seminar notes, preserved LaTeX formulas, and grounded Q&A. | `Approved` *(scope)* / `Assumption` *(behavior, `TU-OQ-10`)* |
| **Competitive Exam Aspirants** | Government, engineering, medical, management, and other entrance exams (e.g., JEE/NEET, UPSC, GATE, CAT). | Long-term spaced repetition, weak-concept remediation, clearly labeled PYQ vs. AI practice sets, and calm timed exam simulation—with zero rank hype. | `Approved` *(scope)* / `Assumption` *(behavior, `TU-OQ-10`)* |

### 2.2 Primary Conversion Goals

| Priority | Action / Goal | Target Destination / Behavior | Auth / Cost Guardrail | Tag |
| :---: | :--- | :--- | :--- | :--- |
| **1 (Primary)** | **Sign Up / Get Started** | Routes to Sign-Up screen (Task 2.5: Google OAuth or Email/Password; free student account). | No credit card, no paywall, no forced trial countdown. | `Approved` *(auth/free)* / `Proposed` *(CTA)* |
| **2 (Secondary)** | **Log In** | Routes to Log-In screen (Task 2.5) for returning students. | Quietly accessible in sticky top bar and footer. | `Approved` *(auth)* / `Proposed` *(placement)* |
| **3 (Explore)** | **See How It Works** *(+ Optional Static Demo Preview)* | Smooth-scrolls to Section 3(c) workflow (instant jump under `prefers-reduced-motion`). An **optional static/pre-seeded interactive sample kit preview** may be considered later without requiring account creation. | **Zero** unauthenticated live AI/OCR inference calls (protects free-tier budget). | `Proposed` *(anchor)* / `Deferred` *(optional demo preview)* |

### 2.3 Honest Messaging Guardrails (Mandatory Do / Do-Not Rules)

| Principle | Mandatory Rule (`Do`) | Strictly Prohibited (`Do Not`) | Source / Tag |
| :--- | :--- | :--- | :--- |
| **100% Free for Students** | State plainly that Gyaani is free for students with no subscriptions or paid feature walls, protected by transparent fair-use limits *(exact numeric caps pending `OQ-09`/`MVP-UNR-15`)*. | No *"Free vs. Pro"* pricing tables, *"Limited-time free"* urgency, fake crossed-out prices, credit-pack upsells, or *"Upgrade for unlimited"* hints. | `Approved` (`PG-05`, `NG-01`, `MVP` Sec. 1.1) |
| **Zero Coaching Hype** | Calm, editorial academic confidence inspired by well-printed reference books and focused self-study. | No flashing banners, exam-countdown panic clocks, *"Crack it in 30 days!"* slogans, confetti blasts, or popups interrupting reading. | `Approved` (`NG-05`, `MVP-031`, Task 2.1) |
| **No Exam Guarantees** | Frame progress tracking and Preparation Scores strictly as deterministic reflections of recorded practice on Gyaani. | No guaranteed ranks, predicted cutoffs, *"95% chance of selection"*, or *"Toppers' secret"* claims. | `Approved` (`NG-02`, `APR-002`, `MVP-025`) |
| **No Fabricated Proof** | Use transparent product preview placeholders labeled *"Illustrative Example"* until real, consented research exists. | **Zero** fake testimonials, invented student quotes, fabricated *"100,000+ students"* counters, stock-photo award badges, or fake press logos. | `Approved` *(honesty)* / `Proposed` *(landing rule)* |
| **Source-Grounded AI** | Explain that answers cite real source excerpts (`chunk_id`/page/slide/timestamp) and say when material lacks an answer. | Do not claim *"100% hallucination-free AI"* or *"AI predicts your real exam paper"*. | `Approved` (`AIR-001`–`003`, `MVP-009`) |
| **Honest Input Limits** | State supported inputs accurately (`.pdf`, `.pptx`, `.docx`, notes, OCR/HWR w/ confidence review, **1 YouTube URL/chat** when accessible transcripts exist) and state audio/video upload exclusion. | Do not promise universal YouTube transcript extraction, audio/video uploads, native mobile apps, or installable PWA badges. | `Approved` (`MVP-004`–`008`, `MVP` Sec. 5) |
| **English & Hindi Clarity** | Present independent `EN`/`HI` input-output study support and LaTeX math preservation honestly. | Do not claim full Day-One Hindi UI chrome is finalized until `OQ-10`/`MVP-UNR-08` is resolved. | `Approved` (`LR-001`–`006`) / `Open Question` (`MVP-UNR-08`) |
| **Privacy Honesty** | State private-by-default isolation, no training without explicit opt-in consent, and separate provider-retention evaluation. | Do not promise *"zero data retention everywhere"* unless contractually supported by selected providers (`PDR-009`). | `Approved` (`PDR-001`–`010`, `MEM-004`) |

---

## 3. Section-by-Section Wireframe & Content Spec

All sections live inside Gyaani's semantic landmark structure (`Skip to main content` link → `<header>` → `<main>` containing Sections (b)–(f) FAQ → `<footer>`), respecting a centered max container width of `1280px–1440px` (`bp.xl`–`bp.2xl`) and fluid single-column stacking on mobile (`bp.xs`, `320px–639px`).

### 3.1 Full-Page Structural Overview (ASCII Flow)

```text
+-------------------------------------------------------------------+
| [Skip to main content] (hidden until keyboard-focused)            |
+-------------------------------------------------------------------+
| (a) STICKY TOP NAV BAR                                            |
|     Gyaani / ज्ञानी  | Links | Theme | A- A+ | Lang* | Log In | CTA|
+-------------------------------------------------------------------+
| (b) HERO SECTION                                                  |
|     Headline + Tagline + Value Prop + CTAs | Conceptual Preview   |
|     Honest Micro-Strip (Free • Grounded • EN/HI • No Guarantees)  |
+-------------------------------------------------------------------+
| (c) PROBLEM -> SOLUTION & HOW IT WORKS FLOW                       |
|     4 Core Problems Grid  |  4-Step Workflow  |  3 Audience Strip |
+-------------------------------------------------------------------+
| (d) CORE FEATURE HIGHLIGHTS                                       |
|     5 Teaching Modes | 9 Visual Formats | Provenance & Citations  |
|     Private Individual AI vs. Shared Group AI Boundary            |
|     Calm Essentials Row (Planner, Timer, Offline, PDF, Calendar)  |
+-------------------------------------------------------------------+
| (e) TRUST, PRIVACY, FREE-FIRST & ACCESSIBILITY BAND               |
|     4-Pillar Grid: Isolation & Deletion | Consent-First AI |      |
|     Free + Fair Use | WCAG 2.1 AA, Themes & Bilingual Math        |
+-------------------------------------------------------------------+
| (f) FAQ ACCORDION & FOOTER                                        |
|     Calm Single-Column Accessible FAQ Accordion (6-7 draft Q&As)  |
|     Clean Footer: Brand Lockup | Links | Honest Disclaimer        |
+-------------------------------------------------------------------+
* Lang toggle stub handles future UI chrome / study language preview;
  full Day-One Hindi UI chrome remains open under OQ-10 / MVP-UNR-08.
```

---

### (a) Sticky Top Navigation Bar

#### Desktop Wireframe (`>= bp.lg`, `1024px–1440px`)

```text
+-----------------------------------------------------------------------+
| [Mark] Gyaani | ज्ञानी   How It Works  Features  Trust & Privacy  FAQ |
|                          [Theme v] [Text A v] [EN/HI* v] [Log In] [Get Started] |
+-----------------------------------------------------------------------+
*(Single clean horizontal row at >= 1200px; controls condense cleanly
  into compact icon+label buttons between 1024px-1199px without wrapping
  Devanagari matras or overlapping links.)*
```

#### Mobile Wireframe (`bp.xs`, `320px–639px`)

```text
+-----------------------------------+
| [=] [Mark] Gyaani   [Get Started] |  <- Hamburger opens Mobile Drawer Nav
+-----------------------------------+
          |
          v  (When Mobile Drawer is open — focus trapped, Escape closes)
+-----------------------------------+
| [Mark] Gyaani | ज्ञानी       [X]  |
|-----------------------------------|
| How It Works                      |
| Features                          |
| Trust & Privacy                   |
| FAQ                               |
|-----------------------------------|
| Appearance: [Light|Dark|HC|Auto]  |
| Text Size:  [0.9x|1x|1.15x|1.3x]  |
| Language*:  [EN | HI stub]        |
|-----------------------------------|
| [Log In]          [Get Started]   |
+-----------------------------------+
```

#### Content & Interaction Spec

| Element | Spec / Draft Content | Notes & Constraints | Tag |
| :--- | :--- | :--- | :--- |
| **Brand Lockup** | Compact app-mark placeholder + horizontal **`Gyaani / ज्ञानी`** on desktop & drawer; single-script **`Gyaani`** *(or compact mark below `360px`)* on narrow mobile headers to protect Devanagari `ज्ञ` / `ी` legibility. | Respects Task 2.1 `1×` cap-height/*shirorekha* clear-space rule. Links to top (`#top`). | `Proposed` |
| **Anchor Links** | 4 concise links: **`How It Works`**, **`Features`**, **`Trust & Privacy`**, **`FAQ`**. | Smooth scroll disabled under `prefers-reduced-motion: reduce`; active section indicated via bottom underline + bold label (never color alone). | `Proposed` |
| **Theme Toggle** | Cycle or popover menu: **Light**, **Dark**, **High-Contrast** (`Light HC` / `Dark HC`), and **Follow Device**. | Persisted locally even before sign-in so unauthenticated readers stay comfortable; zero flash of wrong theme on reload (Phase 3 impl). | `Approved` (`MVP-038`, `MVP-039`) / `Proposed` *(UI)* |
| **Text-Size Control Stub** | Popover/menu offering **`0.90×` (Compact)**, **`1.00×` (Default)**, **`1.15×` (Large)**, **`1.30×` (Extra Large)**. | Adjusts root `rem` scale cleanly across the landing page without clipping Devanagari *matras* or causing horizontal scroll. | `Approved` (`MVP-038`) / `Proposed` *(stub)* |
| **Language Toggle Stub** | Compact dropdown stub labeled **`EN`** / **`हिं`** (with note: *Study outputs support English & Hindi; UI-chrome localization decision pending*). | Explicitly preserves **`OQ-10` / `MVP-UNR-08`** open—does **not** claim Day-One full Hindi chrome is finalized. | `Open Question` (`OQ-10`/`MVP-UNR-08`) |
| **CTAs** | **`Log In`** (Secondary / Ghost button) + **`Get Started`** (Primary `accent.bg` button with dark ink). | All buttons `min-h 44px` on touch, clear `:focus-visible` ring, zero uppercase transforms. | `Proposed` |
| **Sticky Behavior** | `min-h 64px` desktop / `56px` mobile; subtle `border.subtle` bottom hairline on scroll so content passing behind stays cleanly separated (`elevation.2` when scrolled; solid opaque surface in HC). | Never grows tall enough to eat reading space on `320px` or `400%` zoom (`sticky` degrades gracefully to static/minimal if viewport height is tiny). | `Proposed` |

---

### (b) Hero Section

#### Desktop Wireframe (`>= bp.lg`, 12-col: 6 cols text / 6 cols preview)

```text
+----------------------------------+------------------------------------+
|  Learn Smarter. Remember Better. |  +------------------------------+  |
|                                  |  | [Illustrative Preview Only]  |  |
|  Turn your own notes, slides,    |  |                              |  |
|  and PDFs into grounded study    |  | [Private AI] [Explain Mode]  |  |
|  kits — built for calm,          |  |                              |  |
|  lasting understanding.          |  | Topic: Thermodynamics (Law 1)|  |
|                                  |  | dU = dQ - dW                 |  |
|  100% free for students.         |  | [p. 14] [Slide 6]            |  |
|  English & Hindi ready.          |  |                              |  |
|  No exam guarantees or hype.     |  | [Verified PYQ] [AI-Generated]|  |
|                                  |  | Review Due: 4 flashcards     |  |
|  [ Get Started — Free ]          |  +------------------------------+  |
|  [ See How It Works   ]          |  (Conceptual placeholder — no      |
|                                  |   real SVG/PNG asset in Task 2.4)  |
+----------------------------------+------------------------------------+
|  100% Free (Fair-Use Limits)  |  Grounded Citations  |  EN / HI Ready |
|  Private by Default           |  WCAG 2.1 AA Themes  |  Zero Hype     |
+-----------------------------------------------------------------------+
```

#### Mobile Wireframe (`bp.xs`, single-column stack)

```text
+-----------------------------------+
| Learn Smarter. Remember Better.   |
|                                   |
| Turn your own notes, slides, and  |
| PDFs into grounded study kits —   |
| built for calm, lasting           |
| understanding.                    |
|                                   |
| [     Get Started — Free     ]    |
| [      See How It Works      ]    |
|                                   |
| 100% free • Grounded • EN / HI    |
|                                   |
| +-------------------------------+ |
| | [Illustrative Preview Only]   | |
| | [Private AI] [Explain Mode]   | |
| | dU = dQ - dW      [p. 14]     | |
| | [Verified PYQ] [AI-Generated] | |
| +-------------------------------+ |
+-----------------------------------+
```

#### Content & Interaction Spec

| Element | Draft Content / Structure | Design & Honesty Notes | Tag |
| :--- | :--- | :--- | :--- |
| **Eyebrow / Brand Line** | Quiet bilingual label: `Gyaani · ज्ञानी` *(optional, restrained; avoids marketing badges like "NEW AI 2.0!")*. | `type.label` or `type.badge`, `text.secondary`. | `Proposed` |
| **Headline (`<h1>`)** | **`Learn Smarter. Remember Better.`** *(exact approved tagline as primary `type.display` hero anchor; alt draft sub-line: "Study from your own material, with clarity you can verify.")* | Clean editorial measure; zero negative letter-spacing if rendered in Hindi. | `Approved` *(tagline)* / `Proposed` *(hero slot)* |
| **Supporting Value Prop** | *"Upload PDFs, slides, Word docs, handwritten notes, or an accessible YouTube lecture link. Build source-cited summaries, formulas, quizzes, and flashcards in English or Hindi—free for students, without exam hype."* | Concise 2–3 lines (`type.body.lg`, max `~60ch`); avoids unvalidated stats or guarantees. | `Proposed` |
| **Primary CTA** | **`Get Started — Free`** → Sign Up (Task 2.5). | Full-width on mobile (`bp.xs`), `lg` button (`min-h 48px`), `accent.bg` + `text.primary` / `#000000` (HC). | `Proposed` |
| **Secondary CTA** | **`See How It Works`** → scrolls to Section (c). *(Optional future enhancement: secondary link `"Explore Sample Kit"` pointing to a static, non-AI pre-seeded preview — `Deferred`.)* | Secondary outlined button (`surface.card`, `border.default`). | `Proposed` / `Deferred` *(sample preview)* |
| **Conceptual Preview Placeholder** | Static editorial card frame labeled **`"Illustrative Example"`** showing the calm study-workspace concept: Private Individual AI pill, Teaching Mode pill (`Explain`), concise equation (`dU = dQ - dW` placeholder), validated-style citation chip (`p. 14`, `Slide 6`), and distinct provenance badges (`Verified PYQ` vs. `AI-Generated`). | **No SVG, PNG, or screenshot created in Task 2.4.** In Phase 3, render as a crisp, accessible HTML/CSS UI mockup (adaptable across all 4 themes!) rather than a static raster screenshot that breaks in Dark/HC modes. | `Proposed` |
| **Calm Value Micro-Strip** | Quiet horizontal/wrapping text items separated by middots or hairlines: `100% Free (Fair-Use Limits)` • `Source-Grounded Citations` • `English & Hindi` • `No Exam Guarantees`. | Plain `text.secondary` + minimal outline icons; zero fake user counts or university logos. | `Proposed` |

---

### (c) Problem -> Solution & How It Works Flow

#### Desktop Wireframe (`>= bp.lg`)

```text
+-----------------------------------------------------------------------+
|  Built around four everyday study problems                            |
|  +---------------+ +---------------+ +---------------+ +------------+ |
|  | Understanding | |   Revision    | |   Retention   | | Exam Prep  | |
|  | Dense notes & | | Hours lost    | | Passive re-   | | Hard to    | |
|  | language gaps | | making notes  | | reading fades | | gauge real | |
|  | -> Grounded   | | -> Structured | | -> Active     | | readiness  | |
|  | explanations, | | kits, manual  | | recall +      | | -> Weak    | |
|  | visuals & EN/ | | + AI-ranked   | | spaced review | | topics &   | |
|  | HI clarity.   | | review queue. | | schedules.    | | honest data| |
|  +---------------+ +---------------+ +---------------+ +------------+ |
|                                                                       |
|  How Gyaani Works (4 calm steps)                                      |
|  (1) Upload Material -> (2) Grounded Study Kit -> (3) Active Recall   |
|                         -> (4) Personalized Revision                  |
|                                                                       |
|  +------------------------------------------------------------------+ |
|  |  Designed for learners across stages   [School] [College] [Exams]| |
|  |  Brief plain-language description tailored to selected tab*      | |
|  |  (*Behavioral specifics labeled unvalidated hypotheses internally) | |
|  +------------------------------------------------------------------+ |
+-----------------------------------------------------------------------+
```

#### Mobile Wireframe (`bp.xs`)

```text
+-----------------------------------+
| Built around four study problems  |
| +-------------------------------+ |
| | 1. Understanding              | |
| +-------------------------------+ |
| | 2. Revision                   | |
| +-------------------------------+ |
| | 3. Memory Retention           | |
| +-------------------------------+ |
| | 4. Exam Preparation           | |
| +-------------------------------+ |
|                                   |
| How Gyaani Works                  |
|  1. Upload Material               |
|     |                             |
|  2. Grounded AI Study Kit         |
|     |                             |
|  3. Active Recall & Practice      |
|     |                             |
|  4. Personalized Revision         |
|                                   |
| Who Gyaani Helps                  |
| [ School | College | Exams ]      |
| +-------------------------------+ |
| | Concise cohort summary...     | |
| +-------------------------------+ |
+-----------------------------------+
```

#### Content & Mapping Spec

1. **The 4 Core Learning Problems (`Approved` pillars from `TARGET_USERS_AND_PROBLEMS.md` Sec. 4):**
   - **Understanding:** *Problem:* Long textbooks, slide decks, handwritten pages, and cross-language lectures are slow to unpack. *Gyaani's response:* Structured explanations, definitions, formulas, 9 visual formats, and grounded Q&A in English or Hindi.
   - **Revision:** *Problem:* Students lose hours condensing notes before actual revision starts and struggle to choose what to revisit first. *Gyaani's response:* Source-linked revision kits plus manual selection, 4-signal AI recommendations, and adaptive study planning.
   - **Memory Retention:** *Problem:* Passive re-reading feels familiar while fading before exam day. *Gyaani's response:* Multi-format practice quizzes, flashcards, spaced-repetition review queues, and 5-part wrong-answer remediation.
   - **Exam Preparation:** *Problem:* Unclear readiness across broad syllabi makes study prioritization guesswork. *Gyaani's response:* Deterministic progress tracking (Preparation Score hidden behind a neutral *"Not enough data yet"* state until sufficient practice exists), weak-topic diagnostics, clearly tagged PYQs, and calm mock exam simulation—with zero exam guarantees.
2. **4-Step Workflow:**
   - **Step 1 — Upload Material:** Batch `.pdf`, `.pptx`, `.docx`, pasted personal notes, scanned PDFs/images via OCR, Hindi/English handwriting recognition (w/ low-confidence warnings), and **up to 1 YouTube link per chat** when accessible transcripts exist *(combinable with uploaded documents; no audio/video file uploads)*. Student chooses whether to retain original files.
   - **Step 2 — Grounded AI Study Kit:** Topic-wise summaries and notes *(UX distinction between notes & summaries preserved as **`Open Question` `TU-OQ-07`**)*, definitions, preserved LaTeX formulas, flashcards, quizzes, 9 visual formats, and verifiable source citations—all editable with version history.
   - **Step 3 — Active Recall & Practice:** Explore with 5 teaching modes, test with MCQ / True-False / Short Answer across Easy / Medium / Hard, review **5-part wrong-answer feedback** (correct answer, explanation, source ref, weak-concept tag, extra practice), use the `25/5` Pomodoro or custom study timer, and drill verified PYQs / AI-generated / student-created sets.
   - **Step 4 — Personalized Revision:** Spaced-repetition queues, weak-topic focus lists, flexible/balanced/intensive adaptive planner (student approves or edits every AI-suggested schedule change), optional two-way Google Calendar sync, offline reading of saved materials/flashcards, and downloadable bilingual/math PDF revision packs.
3. **3-Segment Audience Switcher (`Proposed` — Tabs/Segmented Control):**
   - Tabs: **`School (Classes 6–12)`** | **`College (UG/PG)`** | **`Competitive Exams`**.
   - One calm summary panel below showing relevant inputs, core study benefit, and dashboard-profile preview description *(copy reflects unvalidated segment hypotheses per `TU-OQ-10` — phrased modestly without claiming proven outcomes)*.

---

### (d) Core Feature Highlights

#### Desktop Wireframe (`>= bp.lg`)

```text
+-----------------------------------------------------------------------+
|  Core tools built for deep, verifiable study                          |
|                                                                       |
|  1. Five Teaching Modes (one calm palette, icon + label cues)         |
|  [Explain] [Deep Learning] [Socratic] [Exam] [Quick Revision]         |
|  +------------------------------------------------------------------+ |
|  | Selected mode description + concise study-layout cue (no hype)   | |
|  +------------------------------------------------------------------+ |
|                                                                       |
|  2. Nine Visual Learning Formats         3. Provenance & Citations    |
|  +----------------------------------+    +--------------------------+ |
|  | Flowcharts • Concept maps •      |    | [Verified PYQ]  (shield) | |
|  | Mind maps • Educational diagrams |    | [AI-Generated]  (spark)  | |
|  | Timelines • Process illustrations|    | [Student-Created] (edit) | |
|  | Step-by-step visuals • Charts/   |    |                          | |
|  | graphs • Labeled diagrams        |    | Citations: [p.14][08:42] | |
|  | [Theme-aware • Color-blind safe] |    | Uncertainty: "Not found  | |
|  +----------------------------------+    | in your source material" | |
|                                          +--------------------------+ |
|                                                                       |
|  4. Private Individual AI vs. Shared Group AI                         |
|  +----------------------------------+    +--------------------------+ |
|  | [Lock] Private Individual AI     |    | [Group] Shared Group AI  | |
|  | "Only you can see this."         |    | "Shared — personal       | |
|  | Uses your preference memory      |    |  memory off."            | |
|  | (review/edit/reset/disable).     |    | Zero score/weak-topic    | |
|  | Personal notes & Prep Score stay |    | leakage. Roles: Owner /  | |
|  | strictly private.                |    | Editor / Viewer + comment| |
|  +----------------------------------+    +--------------------------+ |
|                                                                       |
|  Also included on Day One: Adaptive Planner • Pomodoro 25/5 Timer •   |
|  Offline Saved Materials • PDF Revision Packs • 2-Way Calendar Sync   |
|  • Calm Opt-In Streaks & Hideable Leaderboards                        |
+-----------------------------------------------------------------------+
```

#### Mobile Wireframe (`bp.xs`)

```text
+-----------------------------------+
| Core tools for verifiable study   |
|                                   |
| 1. Five Teaching Modes            |
|  [ Select mode: Explain       v ] |  <- Bottom Sheet / stacked cards
|  +-------------------------------+|
|  | Mode description...           ||
|  +-------------------------------+|
|                                   |
| 2. Nine Visual Learning Formats   |
|  +-------------------------------+|
|  | Bullet/chip list of 9 formats ||
|  | + Color-blind-safe note       ||
|  +-------------------------------+|
|                                   |
| 3. Provenance & Source Citations  |
|  +-------------------------------+|
|  | [Verified PYQ]                ||
|  | [AI-Generated]                ||
|  | [Student-Created]             ||
|  | [p. 14] [Slide 6] [08:42]     ||
|  +-------------------------------+|
|                                   |
| 4. Individual vs. Group AI        |
|  +-------------------------------+|
|  | [Lock] Private Individual AI  ||
|  +-------------------------------+|
|  +-------------------------------+|
|  | [Group] Shared Group AI       ||
|  +-------------------------------+|
|                                   |
| Calm Day-One Essentials (compact) |
+-----------------------------------+
```

#### Content Spec & Accuracy Rules

- **Five Teaching Modes (`Approved` `MVP-002`):** **Explain**, **Deep Learning**, **Socratic**, **Exam**, and **Quick Revision**. Differentiated visually using **icon + label + subtle layout cue** under the unified minimal palette (never five clashing rainbow mode colors).
- **Nine Visual Learning Formats (`Approved` `MVP-036`):** **Flowcharts**, **concept maps**, **mind maps**, **educational diagrams**, **timelines**, **process illustrations**, **step-by-step visual explanations**, **charts/graphs**, and **labeled diagrams**. Emphasizes native theme-aware styling (Light/Dark/HC), color-blind-safe cues (line styles, markers, shapes, labels), alt text/captions, and print-safe PDF export *(exact diagram/PDF libraries remain **`Open Question` `OQ-06`/`MVP-UNR-13`**)*.
- **Provenance Badges (`Approved` `MVP-052`):** Shows the actual three-badge contract side by side so students immediately see Gyaani's integrity standard: **`Verified PYQ`** (`verified_pyq`), **`AI-Generated`** (`ai_generated`), and **`Student-Created`** (`student_created`) — explicitly noting AI questions are **never** labeled as official PYQs, and uncertain/outdated exam patterns ask for confirmation.
- **Source Citations & Uncertainty (`Approved` `MVP-009`, `AIR-002`, `MVP-049`):** Illustrates backend-validated citation chips (`p. 14`, `Slide 6`, `08:42`, monospace `chunk_id` traceability inside snippet preview) alongside a quiet **Low-Confidence / Insufficient-Context** callout example (*"Not enough context in your uploaded material to answer reliably"* / *"Low handwriting legibility — review text before generating"* — numeric threshold open under `AI-OQ-02`).
- **Private Individual AI vs. Shared Group AI Boundary (`Approved` `MVP-014`–`018`, `MEM-001`–`004`):** Side-by-side comparison cards showing exact separation between **Private Individual AI** (personal workspace or solo session, opt-outable preference memory, private analytics/scores) and **Shared Group AI** (shared workspace only, personal memory strictly off, zero leakage of individual scores/weak topics). Mentions the finalized **Owner / Editor / Viewer** roles and separate `can_comment` permission cleanly.
- **Calm Day-One Essentials Strip:** Concise single-row summary (no feature-bloat wall) noting:
  - Adaptive study planner (**Flexible / Balanced / Intensive**, student approves/edits AI proposals)
  - Built-in **Pomodoro `25/5` + custom study timer** (completed vs. interrupted tracking)
  - **Offline access** to saved materials & flashcards with safe reconnect sync *(no offline AI/live collab; no installable PWA)*
  - **Downloadable PDF revision packs** (bilingual Devanagari + LaTeX math)
  - **Two-way Google Calendar sync** (explicit OAuth consent)
  - **Calm habit gamification** (understated streaks, XP, badges, and **optional, hideable leaderboards** rewarding meaningful learning — zero panic countdowns)

---

### (e) Trust, Privacy, Free-First & Accessibility Band

#### Desktop Wireframe (`>= bp.lg`, 2×2 Study Card grid)

```text
+-----------------------------------------------------------------------+
|  Built on trust, privacy, and calm accessibility                      |
|                                                                       |
|  +-------------------------------+ +--------------------------------+ |
|  | Workspace Isolation & Control | | Consent-First AI Privacy       | |
|  | Private by default. Choose    | | Private uploads, notes &       | |
|  | whether to retain originals.  | | memory are NEVER used for AI   | |
|  | Delete originals, single      | | training without explicit      | |
|  | study kits, memory, or your   | | opt-in consent. Provider data  | |
|  | entire account independently. | | retention evaluated separately.| |
|  +-------------------------------+ +--------------------------------+ |
|  +-------------------------------+ +--------------------------------+ |
|  | 100% Free & Transparent       | | Accessible & Bilingual Ready   | |
|  | No subscriptions, credit      | | WCAG 2.1 AA target • Light,    | |
|  | packs, or paywalls. Fair-use  | | Dark & High-Contrast modes •   | |
|  | limits keep Gyaani reliable   | | 4 text sizes • Reduced motion  | |
|  | for every student.            | | English, Hindi & LaTeX math.   | |
|  +-------------------------------+ +--------------------------------+ |
|                                                                       |
|  [Info] Honest readiness note: Preparation Scores reflect recorded    |
|  practice only, stay hidden until enough data exists, and never       |
|  guarantee exam ranks, cutoffs, or results.                           |
+-----------------------------------------------------------------------+
```

#### Mobile Wireframe (`bp.xs`, single-column stack)

```text
+-----------------------------------+
| Built on trust & accessibility    |
| +-------------------------------+ |
| | Workspace Isolation & Control | |
| +-------------------------------+ |
| | Consent-First AI Privacy      | |
| +-------------------------------+ |
| | 100% Free & Transparent       | |
| +-------------------------------+ |
| | Accessible & Bilingual Ready  | |
| +-------------------------------+ |
| [Info] Honest readiness note...   |
+-----------------------------------+
```

#### Key Trust Disclosures Required

1. **Workspace Isolation & Granular Deletion:** Strictly private personal workspaces; permission-checked shared workspaces (`Owner`/`Editor`/`Viewer`); choice to retain or auto-purge original files post-extraction; independent deletion of original files vs. individual generated materials *(never auto-deleting separately retained originals or shared sources)* vs. preference memory vs. full account deletion (with clear distinction between immediate active deletion and delayed backup/log expiration — exact windows open under `OQ-12`/`MVP-UNR-15`).
2. **Consent-Based AI Training & Provider Transparency:** Private student uploads, handwritten notes, chats, quiz attempts, and preference memory are **never** used to train models without explicit opt-in consent. Provider data-retention terms (logs/caching) are evaluated separately from no-training terms (`PDR-009`); zero-data-retention is **not** promised unless contractually verified.
3. **Free-First + Fair-Use Clarity:** Plain statement that fair-use limits exist purely to keep shared compute free and sustainable—never to upsell a paid tier *(exact numeric quotas open under `OQ-09`/`MVP-UNR-15`)*.
4. **Accessibility Commitment:** WCAG 2.1 Level AA target; **Light**, **Dark**, **Light HC**, and **Dark HC** themes; adjustable text size (`0.90×`–`1.30×`); full keyboard navigation & `:focus-visible` outlines; screen-reader landmarks/labels; `prefers-reduced-motion: reduce`; color-blind-safe charts and non-color state cues.
5. **Bilingual & Math Integrity:** `EN->EN`, `HI->HI`, `EN->HI`, and `HI->EN` study outputs preserving canonical technical terms and LaTeX math notation (`TU-OQ-09` Hindi terminology style and `OQ-10`/`MVP-UNR-08` UI chrome remain open).
6. **Younger-Student Readability Hook (`Open Question` `TU-OQ-06`):** Keep trust copy plain, jargon-free, and readable for younger learners (Classes 6–12); do not finalize age-gating or guardian-consent wording on the landing page until `TU-OQ-06` legal/policy review resolves it.

---

### (f) FAQ Accordion & Footer

#### Desktop & Mobile Wireframe (Single-Column Centered Measure `max-w 720px–800px`)

```text
+-----------------------------------------------------------------------+
|  Frequently Asked Questions                                           |
|  +-----------------------------------------------------------------+  |
|  | v  Is Gyaani really free for students?                      [-] |  |
|  |    Yes. Gyaani has no subscriptions or paid feature walls.      |  |
|  |    Transparent fair-use limits protect reliability for all      |  |
|  |    students. Exact numeric caps will be published prior to      |  |
|  |    public launch.                                               |  |
|  +-----------------------------------------------------------------+  |
|  | >  Which files, images, and links can I study with?         [+] |  |
|  | >  How do OCR and handwriting recognition handle poor scans?[+] |  |
|  | >  How is my privacy protected? Will AI train on my notes?  [+] |  |
|  | >  Does Gyaani support Hindi and math formulas?             [+] |  |
|  | >  Does Gyaani guarantee exam ranks or predict cutoffs?     [+] |  |
|  | >  Can I study offline or install a mobile app?             [+] |  |
|  +-----------------------------------------------------------------+  |
+-----------------------------------------------------------------------+

FOOTER (Desktop: 4 columns | Mobile: stacked cleanly)
+-----------------------------------------------------------------------+
| Gyaani | ज्ञानी             Product          Trust & Info    Account  |
| Learn Smarter.              How It Works     Privacy Policy  Log In   |
| Remember Better.            Features         Fair-Use Policy Get      |
|                             FAQ              Accessibility   Started  |
|                                              Terms                    |
|-----------------------------------------------------------------------|
| © Gyaani • Partially open-source • Free for students (fair-use limits)|
| Practice insights reflect recorded activity only — not a guarantee    |
| of examination results.                                               |
+-----------------------------------------------------------------------+
```

#### Draft FAQ Content Spec (Exact Policy Compliance)

| # | Question *(Draft)* | Key Facts Required in Answer *(Draft)* | Open-Item / Policy Guardrail |
| :---: | :--- | :--- | :--- |
| **1** | **Is Gyaani really free for students?** | 100% free, zero subscriptions, zero paid feature walls. Transparent fair-use limits keep compute sustainable for everyone. Optional donations/sponsorships may be explored post-launch without gating core features. | Exact numeric limits open under `OQ-09`/`MVP-UNR-15`. |
| **2** | **Which files, images, and links can I study with?** | Multi-document uploads (`.pdf`, `.pptx`, `.docx`), pasted text/personal notes, scanned PDFs/images via **OCR**, **Hindi & English handwriting recognition**, and **1 YouTube URL per chat** when accessible transcripts exist (combinable with uploaded docs in the same workspace). **Audio and video file uploads** (e.g., `.mp3`, `.mp4`, `.wav`) are **not** supported. Do not promise universal YouTube transcript availability. | Legacy `.ppt`/`.doc` and `.txt`/`.md` status open under `MVP-UNR-04`; YouTube method open under `OQ-04`. |
| **3** | **How do OCR and handwriting recognition handle poor scans?** | When text extraction or handwriting legibility is uncertain, Gyaani surfaces a visible **low-confidence warning** instead of guessing, and lets you edit extracted text directly with version history. | Numeric `ocr_confidence` threshold open under `AI-OQ-02`. |
| **4** | **How is my privacy protected? Will AI train on my notes?** | Personal workspaces are private by default; Shared Group AI never accesses private preference memory or scores. Private uploads are **never** used to train AI models without explicit opt-in consent. You choose whether to keep original files and can delete originals, individual study kits, memory, or your entire account independently (active deletion vs. delayed backup/log expiration). | Retention windows open under `OQ-12`/`MVP-UNR-15`; provider retention evaluated separately (`PDR-009`). |
| **5** | **Does Gyaani support Hindi and math formulas?** | Supports **English and Hindi** with independent input/output selection (`EN->EN`, `HI->HI`, `EN->HI`, `HI->EN`), preserving canonical technical terms, LaTeX math notation, and Devanagari rendering across web and exported PDFs. | Terminology style open (`TU-OQ-09`); full Hindi UI chrome open (`OQ-10`/`MVP-UNR-08`); PDF engine open (`OQ-06`/`MVP-UNR-13`). |
| **6** | **Does Gyaani guarantee exam ranks or predict cutoffs?** | **No.** Readiness tracking and deterministic Preparation Scores reflect recorded practice only, remain hidden behind a neutral *"Not enough data yet"* state until minimum practice is logged, and separate **`Verified PYQ`**, **`AI-Generated`**, and **`Student-Created`** questions clearly. | Min assessment threshold open under `TU-OQ-03`/`OQ-07`/`MVP-UNR-09`; PYQ catalog open under `MVP-UNR-07`. |
| **7** | **Can I study offline or install a mobile app?** | Gyaani is a responsive browser web app (no native iOS/Android apps or installable PWA on Day One). Previously saved materials and flashcards stay readable offline across supported browser reloads, with safe reconnect sync for review/timer logs. Offline AI generation and live collaboration are disabled when offline. | Offline caching stack open under `MVP-UNR-11`. |

*(Accordion behavior: multiple items may open independently or single-open—`Proposed` allow independent open so keyboard/screen-reader users can compare answers smoothly; first item optionally expanded by default or all collapsed for calm vertical height.)*

---

## 4. Token & Component Mapping Table

All references strictly use **Task 2.2 semantic token names** (`DESIGN_SYSTEM_TOKENS_AND_RULES.md` `v0.1.0`) and **Task 2.3 component contracts** (`UI_COMPONENTS_AND_INTERACTION_PATTERNS.md` `v0.1.0`) — **no raw hex tables duplicated here** so **Light**, **Dark**, **Light HC**, and **Dark HC** parity stays guaranteed from a single source of truth.

| Landing Section | Task 2.2 Semantic Tokens Used | Task 2.3 Reusable Components Used | Notes / Key Rules |
| :--- | :--- | :--- | :--- |
| **Global Page & Skip Link** | `surface.canvas`, `text.primary`, `accent.focus`, `type.body`, `bp.xs`–`bp.2xl`, `space.4`–`space.16` | **Skip-to-Content Link** (App Shell), landmark layout | First focusable element; visible on `:focus-visible`. Centered `1440px` max on `bp.xl`–`bp.2xl`. |
| **(a) Sticky Top Nav Bar** | `surface.canvas` / `surface.card`, `border.subtle`, `border.default`, `border.strong` (HC), `text.primary`, `text.secondary`, `accent.bg` / `accent.bgHover` / `accent.bgActive`, `accent.focus`, `type.label`, `radius.md`, `elevation.2` (scrolled), `space.2`–`space.6` | **Buttons** (Primary `Get Started`, Secondary/Ghost `Log In`, Icon-Only Hamburger/Theme/Text-Size), **Popovers** (Theme, Text-Size, Language stub menus), **Tooltips** (icon utility labels), **Mobile Drawer Nav** (`< bp.lg`) | `min-h 64px` desktop / `56px` mobile; `44×44px` touch floor; opaque surface + `2px` border in HC; Devanagari non-clipping vertical padding. |
| **(b) Hero Section** | `surface.canvas`, `surface.card` (preview frame), `border.subtle` / `border.default`, `text.primary`, `text.secondary`, `text.muted`, `accent.bg`, `accent.text` (underlined inline link if used), `accent.focus`, `type.display`, `type.body.lg`, `type.caption`, `radius.md`, `radius.xl`, `elevation.1`, `space.4`–`space.16` | **Buttons** (Primary `lg`, Secondary `lg`), **Study Card** (preview placeholder frame, max 2-level nesting), **Provenance Badges** (`Verified PYQ` / `AI-Generated` preview), **AI Context Pill** (`Private Individual AI` preview), **Source Citation Chip** (`p. 14`, `Slide 6` static preview), **Teaching Mode badge** | Zero real SVG/PNG created here; preview frame tagged `"Illustrative Example"`; `60ch` max line length on value prop. |
| **(c) Problem -> Solution & How It Works + Audience Strip** | `surface.canvas`, `surface.card`, `surface.subtle` (segmented track), `border.subtle` / `border.default`, `text.primary`, `text.secondary`, `accent.focus`, `type.h2`, `type.h3`, `type.body`, `type.body.sm`, `type.label`, `radius.md`, `radius.lg`, `elevation.1`, `space.3`–`space.12` | **Study Cards** (4 problem cards; max 2-level nesting), **Segmented Control / Tabs** (`School` / `College` / `Competitive Exams` audience switcher), **Inline numbered step markers** (aligned to calm stepper visual language of Job Tracker without async chrome) | 4-col mobile -> 2×2 tablet -> 4-col desktop for problems; vertical flow mobile -> horizontal desktop for 4 steps. |
| **(d) Core Feature Highlights** | `surface.canvas`, `surface.card`, `surface.subtle`, `border.subtle` / `border.default`, `state.info.*` (`Verified PYQ`, `Shared Group AI`), `state.success.*` (`Student-Created`), `state.uncertainty.*` (dashed low-confidence/insufficient-context demo), `text.primary`, `text.secondary`, `type.h2`–`type.h4`, `type.badge`, `type.code` (subtle `chunk_id` demo), `radius.sm`–`radius.lg`, `elevation.1`, `space.2`–`space.12` | **Teaching Mode Selector** (desktop segmented pill / mobile **Bottom Sheet** preview concept), **Visual Format Container** (static preview wrapper describing 9 formats + color-blind-safe legend), **Provenance Badges** (all 3), **Source Citation Chips + Popover** (example preview), **Low-Confidence / Insufficient-Context Banner** (example), **AI Context Pills** (both Private & Shared side by side) | Strict non-color cues (`WCAG 1.4.1`); `AI-Generated` never uses `state.info` or shield icon; calm essentials row stays flat (no nested card-inside-card-inside-card). |
| **(e) Trust, Privacy, Free-First & Accessibility Band** | `surface.subtle` (gentle section band separation), `surface.card`, `border.subtle` / `border.default`, `state.info.*` (honest readiness alert banner), `text.primary`, `text.secondary`, `text.muted`, `type.h2`, `type.h3`, `type.body`, `type.caption`, `radius.lg`, `elevation.1`, `space.4`–`space.12` | **Study Cards** (2×2 desktop / stacked mobile trust grid), **Inline Alert Banner** (`state.info.*`, honest no-exam-guarantee disclosure) | Clean contrast between `surface.card` and `surface.subtle` band; zero alarmist red/warning banners on trust prose. |
| **(f) FAQ Accordion & Footer** | `surface.canvas`, `surface.subtle` (footer separation optional), `border.subtle` / `border.default`, `text.primary`, `text.secondary`, `text.muted`, `accent.text` (underlined footer links where accented), `accent.focus`, `type.h2`, `type.h3`, `type.body`, `type.body.sm`, `type.caption`, `radius.md`, `radius.lg`, `space.3`–`space.12` | **Accordion / FAQ** (`aria-expanded`, `aria-controls`, `±`/chevron icon, Task 2.3 keyboard disclosure pattern), **Ghost / Text Links** (footer nav + trust links), **Buttons** (compact footer `Log In` / `Get Started` or text links) | Max reading measure `720px–800px` on FAQ; clear hairline dividers between items; calm footer disclaimer always visible. |

---

## 5. Responsive, Accessibility & Theme-Parity Rules

### 5.1 Mobile-First Breakpoint Matrix (`bp.xs`–`bp.2xl`)

| Breakpoint Token | Viewport Width | Grid / Container Behavior | Navigation & Hero | Problems / Features / Trust / Footer |
| :--- | :---: | :--- | :--- | :--- |
| **`bp.xs`** *(base)* | `< 640px` (`320px–639px`) | 4-col, `space.4` (`16px`) outer gutters; single-column vertical flow | Hamburger drawer trigger + compact lockup + primary CTA; Hero text stacks above preview placeholder; full-width stacked CTAs | 1-col stack for Problem, Features, Trust, AI Comparison, and Footer columns; Mode selector collapses to Bottom Sheet/dropdown or vertical list; FAQ full width |
| **`bp.sm`** | `640px–767px` | 4-col, `space.4`–`space.5` gutters | Hamburger drawer; inline Hero CTAs side by side | 2-col compact Problem & Trust cards where Devanagari/large text fits comfortably without wrapping awkwardly |
| **`bp.md`** | `768px–1023px` | 8-col, `space.5` (`20px`) gutters | Hamburger drawer (or compact inline links if zero collision); Hero 1–2 col balance | 2×2 Problem & Trust grids; 2-col Individual vs. Group AI; 2-col Footer |
| **`bp.lg`** | `1024px–1279px` | 12-col, `space.6` (`24px`) gutters | Full sticky top bar w/ horizontal `Gyaani / ज्ञानी` lockup; Hero 6/6 split | 4-col Problems & horizontal 4-step workflow; 2-col Visual+Provenance & Individual+Group AI; 2×2 Trust; 4-col Footer |
| **`bp.xl`** | `1280px–1535px` | 12-col, max `1280px–1440px` centered | Comfortable single-row sticky bar with generous spacing | Balanced editorial whitespace (`space.12`–`space.16` vertical section breaks) |
| **`bp.2xl`** | `>= 1536px` | Centered `1440px` max container | Same as `bp.xl` — calm side margins, never edge-to-edge prose | Long-form reading measures stay capped (`60ch–75ch` hero/trust, `720px–800px` FAQ) |

### 5.2 Reflow, Zoom & Touch-Target Rules

- **`320px` Reflow & `400%` Zoom (`WCAG 2.1 1.4.10`):** At `320px` CSS width (or `1280px` at `400%` browser zoom), **zero horizontal page scrolling** is permitted. Top bar wraps/collapses to the mobile drawer trigger cleanly; buttons, segmented tabs, chips, and badges wrap gracefully instead of clipping or overflowing; preview formulas or code-ID examples scroll strictly inside their own bordered container if needed.
- **Adjustable Text Size (`0.90×`–`1.30×`, `MVP-038`):** Testing must confirm `1.30×` Extra Large plus `200%` browser zoom causes zero overlap, zero clipped Devanagari upper/lower *matras*, and readable vertical button padding.
- **Touch Targets (`44×44px` Minimum):** Every button, link button, mobile drawer trigger, theme/text-size/language trigger, tab, FAQ accordion header, and footer CTA button maintains a **`>= 44×44px`** clickable/tappable area on touch screens with **`>= 8px` (`space.2`)** separation from adjacent interactive controls. *(Inline text links inside prose paragraphs/footer copyright are exempt per WCAG `2.5.8` inline exception but keep generous line-height.)*

### 5.3 Keyboard Navigation, Focus & ARIA Accessibility

- **Skip Link:** First focusable control on the page is **`Skip to main content`**, visually revealed on `:focus-visible` and moving keyboard focus directly to `<main>`.
- **Semantic Landmarks & Heading Hierarchy:** Single `<h1>` (Hero headline) → sequential `<h2>` section headings → `<h3>` cards/FAQ headers (never skipping levels for visual size). Landmarks: `<header>`, `<nav aria-label="Primary">`, `<main id="main-content">`, `<section aria-labelledby="...">`, `<footer>`.
- **Focus Indicators:** Crisp `2px–3px` solid `accent.focus` `:focus-visible` outline (`2px` offset) across every link, button, toggle, tab, and accordion header; double ring in High-Contrast modes. Never strip browser outlines without an accessible replacement.
- **Component Keyboard & ARIA Contracts (Inherited from Task 2.3):**
  - *Mobile Drawer:* Traps `Tab`/`Shift+Tab` inside; `Escape` closes; restores focus to hamburger trigger.
  - *Theme / Text-Size / Language Popovers:* `Enter`/`Space` opens, `ArrowUp`/`ArrowDown` moves, `Escape` closes and restores focus.
  - *Audience & Teaching Mode Tabs:* `ArrowLeft`/`ArrowRight`, `Home`/`End`, roving `tabindex`, `aria-selected`, `aria-controls`.
  - *FAQ Accordion:* Native `<button>` inside heading wrapping each question with `aria-expanded="true|false"` and `aria-controls="faq-panel-N"`; panel region uses `role="region"` + `aria-labelledby`.
  - *Tooltips:* Hover **and** keyboard-focus triggered, dismissible via `Escape` (`WCAG 1.4.13`).
  - *Decorative Icons & Placeholders:* Marked `aria-hidden="true"`; conceptual preview frame carries clear accessible summary text describing what the illustrative study kit shows.

### 5.4 Calm Motion & Reduced-Motion Rules

- **Allowed Motion:** Subtle `120ms–200ms` ease-out hover/focus/accordion transitions; `200ms–260ms` mobile drawer slide; smooth anchor scroll only when motion is allowed.
- **Forbidden Motion:** Zero parallax scroll effects, zero looping floating hero illustrations, zero bouncing mascots, zero shimmering attention badges, zero countdown ticks.
- **`prefers-reduced-motion: reduce` (`WCAG 2.3.3`):** Replaces smooth scroll with instant jump; replaces drawer slide/accordion height animation/tab transitions with instant state swaps or `<= 80ms` opacity fades.

### 5.5 Four-Theme Parity (`Light`, `Dark`, `Light HC`, `Dark HC`)

| Theme Mode | Surface / Ink / Accent Parity Rules | Wordmark & Preview Treatment |
| :--- | :--- | :--- |
| **Light Mode** *(Default Brand Expression)* | Warm Cream canvas (`surface.canvas`), paper-light cards (`surface.card`), Deep Charcoal primary ink (`text.primary`), darkened accent text/links (`accent.text`, underlined on links), primary CTA fill (`accent.bg`) with dark ink. | Dark wordmark + optional accent mark detail (never standalone orange text on Warm Cream). |
| **Dark Mode** *(Low-Glare)* | Deep Charcoal canvas (`surface.canvas`), lifted warm-dark cards (`surface.card`), Warm Cream primary ink (`text.primary`), lightened warm secondary neutral (`text.secondary`), lifted accent text/focus (`accent.text` / `accent.focus`). | Warm Cream wordmark + accent mark detail; zero harsh cold neon glows. |
| **Light HC & Dark HC** *(Maximum Legibility)* | Pure white/black base, solid `2px` `border.default`/`border.strong` outlines on cards, sticky header, buttons, and FAQ panels; zero translucent blurs/shadows; double `:focus-visible` ring; underlined links; forced-colors (`OS`) respected. | Pure single-ink monochrome wordmark + crisp solid-border preview frame. |

*(Print parity note: if a student prints the landing page directly via browser print, map to Light-print surfaces with dark ink and hide sticky header/mobile-drawer chrome via print styles in Phase 3.)*

### 5.6 Bilingual Expansion Tolerance (`EN` / `HI`)

- Buttons, nav links, tabs, pills, and FAQ headings accommodate **~25–40% longer translated labels** without fixed widths or `overflow: hidden` fixed heights.
- Apply **Task 2.2** Devanagari line-height multipliers, **zero** negative letter-spacing, and **zero** `text-transform: uppercase` on any Devanagari text (including `ज्ञानी` in header/footer/headings).

---

## 6. Carried-Forward Open Questions, Deferred Items & Acceptance Criteria

### 6.1 Open Questions Preserved Intact (Zero Invented Answers)

| ID | Open Question / Unresolved Item | Landing Page Impact | Target Resolution | Tag |
| :--- | :--- | :--- | :--- | :--- |
| **`TU-OQ-07`** | **Notes vs. Summaries UX Distinction** | Section 3(c) Step 2 mentions both neutrally without locking final tab/card separation or renaming either concept. | Later **Phase 2** UX tasks (**Tasks 2.6–2.10**) | `Open Question` |
| **`TU-OQ-09`** | **Hindi Output Terminology Style** (everyday academic Hindi + inline English terms vs. formal-Hindi toggle) | Section 3(e) & FAQ #5 describe `EN`/`HI` support generally without fixing Hindi terminology style. | **Phase 2** / V1–V2 Research | `Open Question` |
| **`OQ-10` / `MVP-UNR-08`** | **Full Day-One Hindi UI Chrome Localization** | Top-bar language control is explicitly marked a **stub**; landing copy does **not** promise Day-One full Hindi navigation chrome. | **Phase 2** Frontend/UX Plan | `Open Question` |
| **`OQ-06` / `MVP-UNR-13`** | **PDF Export Engine & 9-Format Visual Diagram Libraries** | Feature Highlights & FAQ describe the 9 visual formats & PDF export capability neutrally without naming unfinalized engines (`SPK-01`). | **Phase 2 / 6** | `Open Question` |
| **`TU-OQ-06`** | **Minor / Younger-Student Guardrails (Classes 6–8)** (age-gating, guardian consent, plain-language privacy notice readability) | Landing trust copy stays plain and welcoming; no unapproved age-gate or consent policy copy is invented. | Research / Legal Review | `Open Question` |
| **`TU-OQ-10`** | **Empirical Cohort Validation (V1–V3)** | School / College / Competitive Exam audience-strip highlights remain unvalidated hypotheses; zero fabricated testimonials or stats shown. | V1–V3 User Research | `Open Question` |

#### Related Cross-Phase Open Items Referenced Without Invented Answers

- **`OQ-09` / `MVP-UNR-15`:** Exact numerical fair-use quotas (file size, pages, OCR/HWR caps, daily AI turns) and exact backup/log retention durations (`OQ-12`). **`Open Question`**
- **`MVP-UNR-04`:** Final Day-One status of legacy `.ppt`/`.doc` and exact plain-text upload extensions (`.txt`, `.md`). **`Open Question`**
- **`OQ-04`:** YouTube transcript extraction method/library. **`Open Question`**
- **`AI-OQ-02`:** Numeric `ocr_confidence` threshold triggering low-confidence warnings. **`Open Question`**
- **`TU-OQ-03` / `OQ-07` / `MVP-UNR-09`:** Preparation Score formula, minimum assessment threshold, active study-time idle rule, SM-2 vs. FSRS, anti-guessing XP rules. **`Open Question`**
- **`MVP-UNR-07`:** Initial curated PYQ/exam-pattern/syllabus catalog scope & verification pipeline. **`Open Question`**

### 6.2 Explicitly Deferred from Task 2.4

| Item | Target Task / Phase | Tag |
| :--- | :--- | :--- |
| Sign-Up, Log-In, Forgot/Reset Password, and Onboarding/Profile-Setup screen wireframes | **Phase 2, Task 2.5** | `Deferred` |
| Core app screen wireframes (Dashboard, Workspaces, Study Kit, Ask AI/Doubt Solver, Quizzes, Exam Simulation, Planner, Settings) | **Phase 2, Tasks 2.6–2.10** | `Deferred` |
| Optional static, non-AI interactive *"Sample Kit Preview"* prototype | Later **Phase 2 / Phase 3** | `Deferred` |
| Vector logo/wordmark SVG artwork, favicons, uniform-stroke icon packs, React/TSX components, Tailwind/CSS implementation & font bundling | **Phase 3** (`Project Foundation & Frontend`) | `Deferred` |
| Final legal review of Privacy Policy, Terms of Service, Fair-Use Policy, Accessibility Statement & localized Hindi landing copy | Pre-Launch Legal / Localization Review | `Deferred` |
| Live `@axe-core/playwright` audits, NVDA/VoiceOver screen-reader passes, `320px`/`400%` zoom QA, 4-theme screenshot diffing, and print-CSS checks | **Phases 3–12** | `Deferred` |

### 6.3 Task 2.4 Acceptance Criteria (Pass/Fail Review Checklist)

| Check ID | Acceptance Criterion | Status |
| :--- | :--- | :---: |
| **`LP-AC-01`** | Documents metadata, documentation-only scope boundaries, no-code/no-SVG disclaimer, and preserves the 5-tag decision taxonomy (`Approved`, `Proposed`, `Open Question`, `Deferred`, `Assumption`). | **Pass** |
| **`LP-AC-02`** | Defines target student segments (School Classes 6–12, College UG/PG, Competitive Exam Aspirants), conversion goals (`Get Started`, `Log In`, `See How It Works`), and strict honest-positioning guardrails (100% free w/ fair-use limits, grounded citations, `EN`/`HI`, zero coaching hype, no panic countdowns, no exam guarantees, no fake testimonials/user counts). | **Pass** |
| **`LP-AC-03`** | Specifies **desktop & mobile ASCII wireframes + content specs** for all 6 required sections: (a) Sticky Top Nav Bar (bilingual lockup, anchors, theme, text-size stub, language stub, CTAs, mobile drawer), (b) Hero (headline/tagline, CTAs, conceptual placeholder w/o SVG/PNG), (c) Problem->Solution (4 problems) + 4-step workflow + 3-segment strip, (d) Core Features (5 teaching modes, 9 visual formats, 3 provenance badges, citations/uncertainty, Private Individual vs. Shared Group AI), (e) Trust/Privacy/Free-First/Accessibility band, and (f) FAQ Accordion (incl. `.pdf`/`.pptx`/`.docx`/notes/OCR/HWR/1 YouTube URL w/ transcript, no audio/video uploads) & Footer. | **Pass** |
| **`LP-AC-04`** | Maps every landing page section directly to **Task 2.2 semantic tokens only** (zero duplicated raw hex tables) and **Task 2.3 reusable components** (Buttons, Study Cards, Provenance Badges, AI Context Pills, Citation Chips, Teaching Mode Selector, Visual Format Container, Low-Confidence Banner, Inline Alert Banner, Accordion/FAQ, Drawers, Popovers, Tooltips). | **Pass** |
| **`LP-AC-05`** | Documents mobile-first responsive rules (`bp.xs`–`bp.2xl`), `320px` / `400%` zoom reflow, `44×44px` min touch targets, keyboard navigation/skip-to-content/ARIA/`focus-visible`, `prefers-reduced-motion: reduce`, 4-theme parity (Light, Dark, Light HC, Dark HC), and bilingual Devanagari expansion tolerance. | **Pass** |
| **`LP-AC-06`** | Preserves all unresolved open questions (`TU-OQ-07`, `TU-OQ-09`, `OQ-10`/`MVP-UNR-08`, `OQ-06`/`MVP-UNR-13`, `TU-OQ-06`, `TU-OQ-10`, plus referenced cross-phase items) verbatim without inventing resolved answers, and lists Task 2.5 / Phase 3 / Phases 3–12 deferrals accurately. | **Pass** |
| **`LP-AC-07`** | Creates **only** `LANDING_PAGE_DESIGN.md` (`v0.1.0` draft) with zero React/TSX/CSS/Tailwind/JSON/SVG code, zero modifications to earlier specs or the 5 tracking docs, and zero Git write actions. | **Pass** |
| **`LP-AC-08`** | **User Review & Approval:** Formally reviewed and approved by Aditya Kumar Singh before updating tracking docs and beginning Task 2.5. | **Pass (Approved 2026-12-23)** |
