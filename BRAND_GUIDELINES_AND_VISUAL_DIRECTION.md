# Brand Guidelines & Visual Direction: Gyaani (ज्ञानी)

**Tagline:** *Learn Smarter. Remember Better.*

---

## 1. Document Metadata, Purpose, Scope Boundaries & Taxonomy

| Attribute | Value |
| :--- | :--- |
| **Product Name** | Gyaani (ज्ञानी) |
| **Document Title** | Brand Guidelines & Visual Direction — Phase 2, Task 2.1 |
| **Roadmap Phase** | Phase 2: UI/UX & Design System (14-Phase Project Roadmap) |
| **Version** | `v0.1.0` — Approved — Awaiting Git Commit/Push |
| **Status** | Approved — Awaiting Git Commit/Push (not yet Completed) |
| **Last Updated** | 2026-12-22 |
| **Upstream Baseline** | Phase 1 Completed (`Tasks 1.1–1.10`; `PHASE_1_TECHNICAL_DECISIONS_AND_APPROVAL.md` `v0.1.0`, commit `daa3ea8`) |
| **Next Sequential Task** | Phase 2, Task 2.2 — Typography, spacing, grid, and concrete design tokens *(Not Started)* |

### 1.1 Document Purpose

This document establishes Gyaani's **official brand identity, visual mood, voice and tone, color usage and contrast direction, bilingual logo/iconography guidance, and academic visual principles**. It translates the approved Phase 1 brand and accessibility decisions (`PRD.md` `v0.2.0`, `TARGET_USERS_AND_PROBLEMS.md`, `MVP_SCOPE.md` `v0.1.4`, `DECISIONS.md`, `PROJECT_CONTEXT.md`, and `PHASE_1_TECHNICAL_DECISIONS_AND_APPROVAL.md` `v0.1.0`) into actionable visual direction for downstream Phase 2 design work.

### 1.2 Explicit Scope Boundaries & Disclaimers

> [!WARNING]
> **Brand Direction Only — Not Design Tokens, Assets, or Wireframes:**
> 1. **No Implementation Code:** This document contains **no** HTML, CSS, Tailwind configuration, React components, design-token JSON, or executable stylesheets.
> 2. **No Generated Logo/Vector Assets:** No SVG files, favicons, illustrations, or raster artwork are created in Task 2.1; Section 4 provides conceptual and usage direction only.
> 3. **No Screen Wireframes or Layout Grids:** Screen flows, component specs, responsive breakpoints, spacing scales, elevation systems, and layout grids belong in later Phase 2 tasks.
> 4. **No Typography Scale or Final Font Selection:** Open-source Latin + Devanagari font pairing, type ramp, line heights, and concrete CSS variables for Light, Dark, and High-Contrast modes are explicitly queued for **Task 2.2** (`OQ-10` / `MVP-UNR-14`).
> 5. **No Silent Resolution of Open Questions:** Unresolved Phase 1 UX/design items (`TU-OQ-07`, `TU-OQ-09`, `OQ-10`, `MVP-UNR-08`, `MVP-UNR-14`, etc.) are preserved intact in Section 6 without invented answers.
> 6. **Not Accessibility Certification:** Contrast ratios cited in Section 3 are mathematically calculated reference checks for the four approved palette hex values and `#FFFFFF`/`#000000` only; full **WCAG 2.1 Level AA** compliance must be verified on real rendered UI screens during Phase 2–12 audits.

### 1.3 Decision Classification Taxonomy

| Tag | Meaning |
| :--- | :--- |
| **`Approved`** | Explicitly finalized in approved Phase 1 deliverables (`Tasks 1.1–1.10`). |
| **`Proposed`** | Recommended brand, semantic-color, logo, iconography, or visual-direction rule awaiting Task 2.1 approval (or downstream verification). |
| **`Open Question`** | Unresolved product, localization, UX, or visual-system decision preserved verbatim without invented answers. |
| **`Deferred`** | Explicitly assigned to a subsequent task or phase (e.g., Task 2.2 typography/CSS tokens, Phase 2–3 SVG assets & components, Phase 6 PDF/diagram engines). |
| **`Assumption`** | Unvalidated premise about student preferences, perception, or cohort behavior requiring user research (`TU-OQ-10`). |

---

## 2. Brand Identity, Positioning & Voice/Tone

### 2.1 Core Brand Identity

| Element | Specification | Source | Tag |
| :--- | :--- | :--- | :--- |
| **Brand Name** | **Gyaani (ज्ञानी)** *(Latin + Devanagari paired identity)* | `PRD` Sec. 1; `DEC` Sec. 1 | `Approved` |
| **Tagline** | *"Learn Smarter. Remember Better."* | `PRD` Sec. 1; `MVP` Header | `Approved` |
| **Product Vision** | Help students understand learning materials, prepare more effectively, and remember what they learn through AI-powered learning resources and personalized revision. | `PRD` Sec. 3; `TUP` Header | `Approved` |
| **Aesthetic Direction** | Calm, focused, student-first **retro-modern minimal** aesthetic: warm, approachable, academic, and professional with strong typographic hierarchy and generous whitespace. | `PRD` `PG-06`, `NFR-006`; `MVP-039`; `DEC` Sec. 7 | `Approved` |
| **Anti-Patterns Rejected** | Zero generic coaching-institute clutter, flashing countdown panic banners, noisy marketing popups, paywall/upsell banners, or dark-pattern engagement pressure. | `PRD` `NG-05`; `MVP-031`; `DEC` Sec. 7 | `Approved` |
| **Pricing & Access Mood** | 100% free for students — visual presentation reflects calm public-good clarity with transparent fair-use notices rather than "Free vs. Pro" upgrade framing. | `PRD` `PG-05`, `NG-01`; `MVP` Sec. 1.1 | `Approved` |

### 2.2 Personality & Aesthetic Pillars (`Proposed`)

To translate "minimal, retro-modern, warm, approachable, and professional" into day-to-day visual judgment:

1. **Paper-Warm Calm (Not Sterile White, Not Heavy Vintage):** Warm ivory/cream surfaces evoke a clean notebook or well-printed reference book without nostalgic gimmicks, faux paper tears, or drop-shadow skeuomorphism. **`Proposed`**
2. **Editorial Precision (Not Playful Toy UI):** Crisp alignment, clear borders, generous breathing room, and restrained accents make dense formulas, Devanagari prose, and long revision sessions easy on the eyes. **`Proposed`**
3. **Purposeful Warm Accent (Not Decorative Neon):** Saffron-orange (`#F25623`) signals intentional focus—active states, key progress highlights, and primary actions—rather than flooding whole screens with bright color. **`Proposed`**
4. **Trustworthy Transparency (Not Hype):** Every AI-generated item, citation, OCR warning, PYQ provenance tag, and readiness indicator looks composed, inspectable, and honest—never flashy or falsely authoritative. **`Proposed`**

### 2.3 Voice & Tone Principles

| Attribute | Guideline | Do Example (Tone Direction) | Avoid Example | Tag |
| :--- | :--- | :--- | :--- | :--- |
| **Clear & Direct** | Plain, concise academic language in both English and Hindi; respect limited study time and younger readers. | *"No formulas were found in this document."* | *"Oops! Our magic brain couldn't spot any equations here!"* | `Proposed` *(aligned with `FR-013`, `TU-OQ-06`)* |
| **Supportive & Calm** | Encourage steady progress without guilt, urgency spikes, or panic around missed daily goals. | *"You missed yesterday's target. Want to adjust today's plan?"* | *"STREAK IN DANGER! Complete 20 questions NOW!"* | `Proposed` *(aligned with `MVP-031`, `MVP-043`, `TU-OQ-08`)* |
| **Honest & Grounded** | Surface limitations, insufficient context, low OCR/HWR legibility, and unavailable YouTube transcripts plainly. | *"This video has no accessible transcript. Try uploading notes instead."* | *"Processing failed—try again later!"* (vague) or guessing content | `Approved` *(requirement)* / `Proposed` *(phrasing)* |
| **No Exam Guarantees** | Frame Preparation Scores and readiness charts strictly as practice history, never predictions of exam ranks or passing. | *"Based on your recorded practice only — not a guarantee of exam results."* | *"92% chance of cracking your exam!"* | `Approved` (`APR-002`, `MVP-025`) |
| **Neutral Insufficient Data** | Before minimum assessment data exists, show a calm neutral state instead of `0%` or failing visuals. | *"Not enough practice data yet. Complete a quiz to unlock this score."* | *"0% — Needs urgent improvement!"* | `Approved` (`APR-003`, `MVP-025`) |
| **Transparent Privacy** | Explain file retention, deletion isolation, Group AI isolation, and consent boundaries without legalese. | *"Private to you — never shared with workspace members or Group AI."* | Silent background memory or vague *"AI knows you best!"* | `Approved` (`MEM-002`–`004`, `MVP-041`) |
| **Fair-Use Honesty** | Frame usage caps neutrally as keeping Gyaani free and reliable for all students—never as upsells. | *"Daily OCR limit reached to keep Gyaani free for everyone. Resets tomorrow."* | *"Upgrade now for unlimited scans!"* | `Approved` (`MVP` Sec. 1.1; `FR-007`) |

### 2.4 Multi-Cohort Visual Adaptability

Gyaani serves three confirmed student segments (`TARGET_USERS_AND_PROBLEMS.md` Sec. 3, `MVP-042`). *(Reminder: segment behavioral specifics remain unvalidated **`Assumption`** hypotheses pending `TU-OQ-10` research.)* Rather than building three jarring sub-brands, **one unified visual identity** adapts gently through layout density and switchable dashboard profiles:

| Cohort | Visual Tone Goal | What Adapts (Without Changing Brand Identity) | What Stays Identical | Tag |
| :--- | :--- | :--- | :--- | :--- |
| **School Students (Classes 6–12)** | Approachable, uncluttered, encouraging—never childish or cartoonish. | Slightly calmer card density, clearer plain-language empty states, approachable formula/definition spacing *(minor-readability hooks noted under `TU-OQ-06`)*. | Palette, wordmark, calm voice, accessible controls, honest scoring. | `Proposed` / `Assumption` *(segment behavior)* |
| **College Students (UG/PG)** | Clean, scholarly, distraction-free workspace for heavy reading and dense decks. | Balanced multi-source document density, crisp code/formula/citation framing, calm collaboration affordances for group projects. | Palette, wordmark, minimal chrome, retro-modern discipline. | `Proposed` / `Assumption` *(segment behavior)* |
| **Competitive Exam Aspirants** | Focused, disciplined, high-clarity exam readiness—zero coaching-poster anxiety. | Compact progress/revision summaries, unambiguous PYQ vs. AI vs. student badges, calm timed/simulation chrome without flashing red panic alerts. | Palette, wordmark, no-guarantee disclosures, calm gamification. | `Proposed` / `Assumption` *(segment behavior)* |

---

## 3. Color Palette, Semantic Roles & Accessibility Direction

### 3.1 Approved Core Brand Palette

The four core brand colors below are **`Approved`** across `PRD.md` (`NFR-006`, Sec. 20), `MVP_SCOPE.md` (`MVP-039`), and `DECISIONS.md` (Sec. 7). *(Alias note: Phase 1 docs refer to `#F3EDDA` as "Warm Ivory" and `#171717` as "Black", `#F25623` as "Orange", and `#4D4D4D` as "Dark Gray"; the descriptive names below preserve exact hex parity.)*

| Role | Name (Phase 1 Alias) | Exact Hex | Intended Visual Role | Tag |
| :--- | :--- | :---: | :--- | :--- |
| **Primary Light Surface** | Warm Cream *(Warm Ivory)* | `#F3EDDA` | Default Light-mode canvas/background, warm reading surfaces, and Light-mode brand field; inverted foreground text candidate in Dark mode (subject to Task 2.2 verification). | `Approved` *(hex)* / `Proposed` *(pairing)* |
| **Primary Ink / Dark Surface** | Deep Charcoal *(Black)* | `#171717` | Primary text, headings, crisp dividers, and high-emphasis icons in Light mode; foundational dark canvas/background direction in Dark mode. | `Approved` *(hex)* / `Proposed` *(pairing)* |
| **Brand Accent** | Saffron-Orange *(Orange)* | `#F25623` | Intentional accent for primary actions *(paired with verified dark ink)*, active indicators, brand mark accent, focus/highlight accents, and key milestones—used sparingly. | `Approved` *(hex)* / `Proposed` *(pairing)* |
| **Secondary Neutral** | Neutral Gray *(Dark Gray)* | `#4D4D4D` | Secondary/supporting copy, metadata, captions, inactive UI chrome, and muted icons on Light surfaces *(must **not** be used as body text on `#171717` Dark surfaces)*. | `Approved` *(hex)* / `Proposed` *(pairing)* |

### 3.2 Verified WCAG 2.1 Contrast Reference Checks (Core Hexes)

All ratios below are computed directly using the **WCAG 2.1 relative luminance formula** (`L = 0.2126R + 0.7152G + 0.0722B`; ratio = `(L1 + 0.05) / (L2 + 0.05)`). Targets: **AA Normal Text `>= 4.5:1`**, **AA Large Text (`>= 18pt` / `24px` or `>= 14pt` / `18.66px` bold) & Non-Text UI Components `>= 3.0:1`**, **AAA Normal Text `>= 7.0:1`**.

| Foreground / Background Pair | Ratio | Normal Text AA (`>= 4.5:1`) | Large Text / UI AA (`>= 3.0:1`) | Design Usage Verdict |
| :--- | :---: | :---: | :---: | :--- |
| `#171717` on `#F3EDDA` | **15.31:1** | Pass *(AAA)* | Pass | **Primary Light-mode reading pair.** |
| `#4D4D4D` on `#F3EDDA` | **7.22:1** | Pass *(AAA)* | Pass | **Secondary Light-mode text/metadata.** |
| `#171717` on `#FFFFFF` | **17.93:1** | Pass *(AAA)* | Pass | **High-contrast card/input/PDF paper surface.** |
| `#4D4D4D` on `#FFFFFF` | **8.45:1** | Pass *(AAA)* | Pass | **Secondary text on white card/input surfaces.** |
| `#F3EDDA` on `#171717` | **15.31:1** | Pass *(AAA)* | Pass | **Primary Dark-mode reading pair direction.** |
| `#171717` on `#F25623` | **5.23:1** | Pass *(AA)* | Pass | **Recommended text/icon ink inside Saffron-Orange buttons.** |
| `#000000` on `#F25623` | **6.13:1** | Pass *(AA)* | Pass | **Stronger High-Contrast ink option on Saffron-Orange.** |
| `#F25623` on `#171717` | **5.23:1** | Pass *(AA)* | Pass | **Accent text, links, and active indicators on Dark surfaces.** |
| `#FFFFFF` on `#F25623` | **3.43:1** | **Fail** | Pass *(large/UI only)* | **Do NOT use for normal-size button/label text.** |
| `#F25623` on `#FFFFFF` | **3.43:1** | **Fail** | Pass *(large/UI only)* | **Do NOT use for normal body text or small links on white.** |
| `#F25623` on `#F3EDDA` | **2.93:1** | **Fail** | **Fail** | **Do NOT use as standalone text, link, or lone UI border on Warm Cream.** |
| `#F3EDDA` on `#F25623` | **2.93:1** | **Fail** | **Fail** | **Never place Warm Cream text on Saffron-Orange fills.** |
| `#4D4D4D` on `#171717` | **2.12:1** | **Fail** | **Fail** | **Do NOT reuse `#4D4D4D` as secondary text/borders in Dark mode.** |

> [!IMPORTANT]
> **Critical Saffron-Orange (`#F25623`) Guardrail:**
> Because `#F25623` yields only **`2.93:1`** against Warm Cream (`#F3EDDA`) and **`3.43:1`** against pure white (`#FFFFFF`), it **must not** be used directly for normal-size text, inline links, or lone border/focus indicators on Light backgrounds. On `#F25623` buttons/badges, pair **`#171717`** (`5.23:1`, AA Pass) or **`#000000`** (`6.13:1`, AA Pass)—never `#FFFFFF` or `#F3EDDA` for regular text. Any Light-mode orange text link or focus ring on `#F3EDDA`/`#FFFFFF` requires a **darkened accent shade** or a **#171717 companion outline/underline**, to be defined and verified in **Task 2.2** (`MVP-UNR-14`).

### 3.3 Theme Modes Direction: Light, Dark & High-Contrast

All three theme modes—**Light Mode**, **Dark Mode** (manual toggle or follow OS preference, persisted), and **High-Contrast Mode**—are **`Approved`** requirements (`MVP-038`, `MVP-039`). Exact CSS custom properties and derived tint/shade hexes are **`Deferred` to Task 2.2** (`MVP-UNR-14`).

| Mode | Visual Direction | Contrast & Token Expectations for Task 2.2 | Tag |
| :--- | :--- | :--- | :--- |
| **Light Mode** *(Default Brand Expression)* | Warm Cream (`#F3EDDA`) canvas, subtly elevated crisp neutral or paper-light cards, Deep Charcoal (`#171717`) primary ink, Neutral Gray (`#4D4D4D`) secondary ink, restrained Saffron-Orange (`#F25623`) accents paired with `#171717` ink/borders. | Normal text `>= 4.5:1`; large text & UI/focus indicators `>= 3.0:1`; darkened accent variant required if orange text/links appear on `#F3EDDA`/`#FFFFFF`. | `Approved` *(mode)* / `Proposed` *(direction)* |
| **Dark Mode** *(Low-Glare Study Mode)* | Deep Charcoal (`#171717`) base canvas *(avoid harsh pure-black eye fatigue where subtle elevation is needed)*, slightly lifted dark-neutral cards, Warm Cream (`#F3EDDA`) primary text *(or soft warm off-white if gentler in tests)*, lightened neutral gray secondary text replacing `#4D4D4D`, and `#F25623` accents (which already hit `5.23:1` on `#171717`). | Secondary text must be lifted well above `#4D4D4D` (`2.12:1` fails); subtle surface separation via luminance steps + hairline borders; preserve warm personality (no cold neon-blue dark theme). | `Approved` *(mode)* / `Proposed` *(direction)* |
| **High-Contrast Mode** *(Accessibility First)* | Maximum-clarity surfaces and ink with bold, unmistakable borders, zero low-contrast translucent overlays, reinforced focus rings, and explicit icon/text cues alongside every color state. | Exceed WCAG AA (targeting `>= 7.0:1` primary text and strong `>= 3.0:1`–`4.5:1` borders/focus outlines); drop decorative warmth where it reduces legibility; test against OS forced-colors expectations. | `Approved` *(mode)* / `Proposed` *(direction)* |

*(Reminder: **Adjustable text size** (`MVP-038`), **keyboard focus visibility**, and **screen-reader compatibility** apply across all three themes simultaneously.)*

### 3.4 Proposed Semantic State Roles (Color + Icon + Text Rule)

To satisfy **WCAG 2.1 Level AA (`1.4.1 Use of Color`)**, **no semantic state may rely on color alone**—every badge, banner, validation message, or status chip must combine **color + distinct icon/shape + concise text label**. Exact hex values for semantic states are **`Deferred` to Task 2.2** (`MVP-UNR-14`).

| Semantic Role | Tone / Visual Family Direction | Typical Gyaani Usage | Mandatory Non-Color Cue | Tag |
| :--- | :--- | :--- | :--- | :--- |
| **Success / Completed** | Muted academic forest/sage green *(calm, not neon lime)* | Job completed, correct quiz answer, synced calendar/offline item, goal met | Checkmark icon + status label (*"Completed"*, *"Correct"*, *"Synced"*) | `Proposed` |
| **Warning / Caution** | Warm amber/ochre *(visually distinct from `#F25623` brand action accent)* | Approaching fair-use quota, unsaved changes, outdated/uncertain exam pattern confirmation, calendar conflict | Alert/triangle icon + actionable wording | `Proposed` |
| **Error / Destructive** | Grounded brick/crimson red *(distinct from Saffron-Orange)* | Failed ingestion/job, incorrect quiz answer, invalid form field, irreversible deletion confirmations | Cross/octagon icon + clear reason & next step | `Proposed` |
| **Info / Grounded Notice** | Muted slate/ink blue-gray *(neutral, scholarly)* | General tips, processing in progress, Individual vs. Group AI privacy scope notice, citation hover context | Info icon + concise label | `Proposed` |
| **Low-Confidence OCR / HWR / AI Uncertainty** | Distinct muted amber-striped/dashed caution border *(never blended with normal body text)* | Low-confidence handwriting/OCR extraction (`MVP-006`, `AI-OQ-02`), insufficient RAG context (`MVP-049`), unverified pattern warning | Warning/scan icon + *"Review text"* / *"Not found in source"* label | `Proposed` |
| **Insufficient-Data State** | Calm neutral gray/paper-toned surface *(explicitly NOT red/error or amber/warning)* | Preparation Score before minimum assessment threshold (`APR-003`, `MVP-025`), empty analytics/formulas (`FR-013`) | Dash/empty-chart icon + neutral explanation | `Proposed` |
| **Offline / Pending Sync** | Muted slate/charcoal pill with crisp border *(calm, non-alarming)* | Offline viewing active, queued flashcard/timer changes awaiting reconnect (`MVP-029`, `MVP-047`) | Cloud-off / sync-pending icon + *"Saved offline"* / *"Pending sync"* | `Proposed` |

---

## 4. Logo, Wordmark & Iconography Direction

*(Conceptual and usage guidance only — **no SVG/raster assets or font files are created in Task 2.1**.)*

### 4.1 Bilingual Wordmark Direction (`Gyaani` / `ज्ञानी`)

Gyaani's identity bridges **English and Hindi** learners natively (`LR-001`–`LR-006`). The wordmark treats **Latin (`Gyaani`)** and **Devanagari (`ज्ञानी`)** as equal, dignified partners rather than making Devanagari an afterthought ornament.

| Lockup Option | Composition Concept | Recommended Placement | Tag |
| :--- | :--- | :--- | :--- |
| **Primary Horizontal Lockup** | Compact brand mark (optional) + **`Gyaani`** paired cleanly beside **`ज्ञानी`** (subtle vertical divider or balanced kerning, optically aligned around *shirorekha* and Latin cap-height). | Landing header, desktop navigation bar (where width allows), PDF revision pack cover header, auth screens. | `Proposed` |
| **Stacked Bilingual Lockup** | **`Gyaani`** above smaller optically balanced **`ज्ञानी`** (or reversed **`ज्ञानी`** above **`Gyaani`** if Hindi UI chrome is enabled under `MVP-UNR-08`). | Centered auth cards, printable cover pages, splash/about headers, empty-state brand stamps. | `Proposed` |
| **Single-Script Compact Lockup** | **`Gyaani`** *(English context)* or **`ज्ञानी`** *(Hindi context)* without cluttering narrow rails. | Narrow mobile headers, collapsed desktop sidebars, dense top bars in Exam Simulation mode. | `Proposed` |

#### Clear-Space, Sizing & Background Rules (`Proposed`)

- **Clear-Space Rule:** Maintain a minimum unobstructed padding zone around the logo equal to **at least `1×` the Latin cap-height (`H`)** on all four sides (measured from the outermost Devanagari *shirorekha* / *matra* ascender and descender bounding box so Hindi vowel marks are never clipped).
- **Minimum Size Guidance (Conceptual Targets — verify on rendered vectors in Task 2.2 / Phase 3):**
  - *Bilingual Horizontal Lockup:* Large enough that the Devanagari conjunct **`ज्ञ`** and top *matra* **`ी`** remain crisp and un-plugged on standard `1×` displays *(no cramped micro-headers)*.
  - *Single-Script Wordmark / App Mark:* When horizontal space falls below legible Devanagari glyph clarity, switch cleanly to the **compact app mark** (Section 4.2) rather than shrinking the bilingual wordmark into illegibility.
- **Misuse Guardrails (`Do Not`):**
  - Do **not** stretch, skew, rotate, outline with heavy shadows, or apply rainbow/neon gradients to either script.
  - Do **not** detach or break the Devanagari *shirorekha* line with random decorative cuts that harm reading legibility.
  - Do **not** place Saffron-Orange (`#F25623`) wordmark text directly on Warm Cream (`#F3EDDA`) (`2.93:1` fails contrast).
  - Do **not** add marketing tags like *"AI Pro"*, *"Exam Guarantee"*, or coaching slogans directly onto the logo lockup.

#### Theme-Variant Logo Rules

| Theme / Surface | Mark & Wordmark Treatment | Tag |
| :--- | :--- | :--- |
| **Light Mode (`#F3EDDA` / `#FFFFFF`)** | Deep Charcoal (`#171717`) wordmark + optional `#F25623` accent detail on the compact geometric mark *(with `#171717` structural weight so `#F25623` never carries standalone readability)*. Monochrome fallback: pure `#171717`. | `Proposed` |
| **Dark Mode (`#171717`)** | Warm Cream (`#F3EDDA`) wordmark (`15.31:1`) + optional `#F25623` accent mark (`5.23:1`). Monochrome fallback: pure `#F3EDDA`. | `Proposed` |
| **High-Contrast Mode & Print/PDF** | Pure single-ink monochrome (`#000000` on `#FFFFFF`, or `#FFFFFF` on `#000000` in dark high-contrast) ensuring crisp laser/inkjet printouts and accessibility compliance. | `Proposed` |

### 4.2 Favicon & Compact App-Mark Concept Direction (`Proposed` — No SVG Yet)

- **Conceptual Motif:** Simple, geometric, retro-modern emblem representing **clarity, structured knowledge, and active recall**—candidates to explore during vector design include:
  1. A minimal geometric **open book / folded revision card** silhouette with a crisp Saffron-Orange corner bookmark/dot accent.
  2. A clean **monogram `G` or stylized geometric `ज्ञ` / rising spark** built on bold simple shapes *(must be tested carefully so any Devanagari-inspired mark remains respectful, culturally authentic, and unmistakably legible at `16×16` px)*.
- **Small-Size Discipline:** Must read unmistakably as a crisp silhouette at **`16×16` px** and **`32×32` px** browser tab favicons and `1×` DPI screens—no fine hairlines, thin gradients, or multi-letter words jammed into a square mark.
- **No PWA App-Store Icon Framing:** Consistent with Phase 1 exclusions (`MVP_SCOPE.md` Sec. 5), do not design app-store promo badges or installable-PWA prompts.

### 4.3 Iconography Direction (`Proposed`)

- **Style:** Minimal, **consistent uniform-stroke outline icons** with clean geometric corners/caps echoing the retro-modern editorial aesthetic—never mixing 3D glossy icons, thick cartoon emoji sets, and wireframe icons on the same screen.
- **Dual-Script Optical Alignment:** Center icons carefully against the shared visual midline of both **Latin glyphs** and **Devanagari text** (accounting for *shirorekha* visual top-heaviness and *matras* extending above/below the main band).
- **State Clarity Without Color Alone:**
  - *Inactive vs. Active:* Shift from outline stroke to filled/heavier stroke + distinct container pill, underline, or bolded label—never rely on a color flip alone.
  - *Disabled:* Clearly reduced contrast **plus** explicit disabled cursor/ARIA state and tooltip where helpful (not vanishing invisibly).
  - *Decorative vs. Meaningful:* Purely decorative icons stay silent for screen readers; action-only icon buttons require accessible labels and tooltips (`MVP-038`).

---

## 5. Academic Visual & Bilingual Readiness Principles

### 5.1 Dense Study Content Hierarchy (`Proposed`)

Gyaani screens carry complex academic density—textbooks, lecture slides, LaTeX formulas, Hindi conjuncts, inline citations, and versioned user edits. Visual hierarchy must make scanning effortless:

| Content Element | Visual Direction & Separation Rule | Traceability / Source Requirement | Tag |
| :--- | :--- | :--- | :--- |
| **Headings & Section Structure** | Clear, calm top-down rhythm separating Workspace -> Folder -> Material -> Topic -> Sub-section with generous whitespace; avoid boxed card-inside-card nesting overload. | `MVP-050`, `FR-009` | `Proposed` |
| **Formulas & LaTeX Math** | Visually distinct math blocks (display equations centered/breathing space; inline math aligned cleanly to both Latin & Devanagari baselines) — **never styled as noisy code dumps**, never altered across `EN`/`HI` language switches. | `AIR-004`, `LR-005`, `FR-012` | `Approved` *(integrity)* / `Proposed` *(visual)* |
| **Source Citations (`chunk_id` / Page / Slide / Timestamp)** | Subtle, compact, interactive inline or footer pills anchored to backend-validated source chunks (e.g., *`p. 14`*, *`Slide 6`*, *`08:42`*). Styled quiet enough not to break reading flow, unmistakable enough to click and inspect. | `MVP-009`, `AIR-002` | `Approved` *(validation)* / `Proposed` *(visual)* |
| **Question & Content Provenance Badges** | **Three strictly visually distinct badge styles** (distinct icon + concise text + calm tint/border) so students can never confuse them: **`Verified PYQ`** (`verified_pyq`), **`AI-Generated`** (`ai_generated`), and **`Student-Created`** (`student_created`). `AI-Generated` must **never** borrow the `Verified PYQ` checkmark or badge tone. | `MVP-052`, `DB` Sec. 9.4 | `Approved` *(separation)* / `Proposed` *(badge style)* |
| **Editable AI Content & Version History** | Quiet edit affordance on editable notes/summaries/definitions/formulas/flashcards (`MVP-010`), subtle *"Edited"* / editor attribution (or **`"Deleted User"`** where account deleted per Task 1.6), and clear visual **read-only vs. editing vs. restoring version** states (`MVP-011`). | `MVP-010`, `MVP-011`; `DB` Sec. 8.2 | `Approved` *(behavior)* / `Proposed` *(visual)* |
| **Individual vs. Group AI Context** | Persistent, unmistakable context header/pill inside AI panels distinguishing **Private Individual AI** (user icon/lock + *"Only you can see this"*) from **Shared Group AI** (group icon + *"Shared — personal memory off"*). | `MVP-017`, `MVP-018`, `MEM-004` | `Approved` *(isolation)* / `Proposed` *(visual)* |
| **Bilingual Mixed Lines (`EN`/`HI` + Math)** | Generous line spacing and vertical breathing room to prevent Devanagari upper *matras*, lower *matras*, Latin descenders, and inline LaTeX fractions/subscripts from colliding. *(Exact line-height/font choices queued for Task 2.2.)* | `LR-004`–`LR-006` | `Approved` *(rendering)* / `Proposed` *(spacing rule)* |

### 5.2 Visual Clarity for the Five Finalized Teaching Modes

All **five teaching modes** (`MVP-002`) remain visually cohesive under Gyaani's minimal palette—differentiated through **clear icon + concise label + subtle structural cue**, **not** five loud unrelated theme colors:

| Teaching Mode | Visual Expression / Personality Cue | Reading Layout Intent | Tag |
| :--- | :--- | :--- | :--- |
| **1. Explain Mode** | Calm, open, conversational explanation styling with clear step breaks and inline citations. | Balanced single-column readability with uncluttered examples. | `Approved` *(mode)* / `Proposed` *(visual)* |
| **2. Deep Learning Mode** | Structured, textbook-like analytical depth with clear collapsible sub-layers, derivations, and source anchors. | Slightly richer vertical hierarchy distinguishing intuition, formal definition, derivation, and edge cases. | `Approved` *(mode)* / `Proposed` *(visual)* |
| **3. Socratic Mode** | Dialogic, turn-based prompt rhythm gently spotlighting guiding questions and student reflection without revealing full answers prematurely. | Distinct calm prompt framing inviting thought before hints/answers expand. | `Approved` *(mode)* / `Proposed` *(visual)* |
| **4. Exam Mode** | Crisp, disciplined, zero-fluff academic framing highlighting key scoring points, structure, constraints, and marking cues. | Tighter scannable blocks separating expected answer structure, pitfalls, and citations. | `Approved` *(mode)* / `Proposed` *(visual)* |
| **5. Quick Revision Mode** | High-scanability concise bullets, bolded terms, and compact formula callouts optimized for last-minute calm review. | Minimal prose density; instant eye-scanning across key takeaways. | `Approved` *(mode)* / `Proposed` *(visual)* |

### 5.3 Native Visual Styling for the Nine Finalized Visual Learning Formats

Generated visuals across all **nine finalized formats** (`MVP-036`)—**flowcharts, concept maps, mind maps, educational diagrams, timelines, process illustrations, step-by-step visual explanations, charts/graphs, and labeled diagrams**—must look **native to Gyaani** rather than pasted from mismatched default library themes:

- **Palette Discipline:** Inherit the active theme's Warm Cream/neutral surface, Deep Charcoal ink, Neutral Gray connectors/gridlines, and restrained Saffron-Orange + verified muted semantic accents—never garish default rainbow charts. **`Proposed`**
- **Color-Blind Safe Differentiation:** In charts, graphs, flowcharts, and labeled diagrams, pair hue differences with **distinct line styles (solid/dashed/dotted), marker shapes, node shapes, hatching, or direct text labels**. **`Proposed`** (aligned with `MVP-038`)
- **Clean Connectors & Legible Labels:** Crisp consistent stroke weights, generous padding inside diagram nodes, zero overlapping Devanagari *matras* or formula subscripts, and reliable readable legends. **`Proposed`**
- **Theme-Aware & Print-Safe Rendering:** Diagrams and charts adapt cleanly across **Light**, **Dark**, **High-Contrast**, and **downloadable PDF revision packs** (never exporting dark-mode text invisibly onto white PDF paper). **`Proposed`** (aligned with `MVP-037`, `MVP-039`, `OQ-06` / `MVP-UNR-13`)
- **Accessibility Support:** Provide meaningful alt descriptions/captions or structured text equivalents for generated visuals so screen-reader users are not excluded (`MVP-038`). **`Proposed`**

### 5.4 Calm Habit Gamification & Optional/Hideable Leaderboard Styling

Consistent with the reconciled Phase 1 decision (`MVP-031`, `MVP-046`, `DECISIONS.md` Sec. 12), Gyaani includes **habit gamification** styled explicitly to reject coaching-institute hype:

- **Quiet Progress Visibility:** Streaks, XP, achievement badges, daily/weekly challenges, and milestones live as **calm, understated status accents**—never giant pulsing popups, screen-blocking confetti bursts, or guilt-driven countdown timers. **`Proposed`**
- **Minimal Badge Aesthetic:** Simple geometric retro-modern emblem badges (line/duotone icons in brand/muted semantic tones) celebrating genuine consistency and completed revision cycles—never loud casino-style shiny trophies. **`Proposed`**
- **Optional & Hideable Leaderboards (`MVP-046`):**
  - Clean, understated table/list aesthetics showing only opt-in ranking metrics (zero exposure of private preference memory, weak topics, or individual Preparation Scores per `MEM-004`). **`Approved`** *(privacy)* / `Proposed` *(styling)*
  - Obvious, calm **hide/opt-out control** styled respectfully without shaming language or manipulative confirmation dialogs. **`Proposed`**
- **Anti-Guessing Framing:** Visual rewards visibly emphasize meaningful completion and accuracy over rapid click-spamming (`MVP-046`; heuristics open under `MVP-UNR-09`). **`Approved`** *(goal)* / `Proposed` *(visual cue)*

---

## 6. Carried-Forward Open Questions & Task 2.1 Acceptance Criteria

### 6.1 Open Questions Affecting Phase 2 (Preserved Intact — Zero Invented Answers)

| ID | Open Question / Unresolved Item | Impact on Phase 2 | Target Resolution | Tag |
| :--- | :--- | :--- | :--- | :--- |
| **`TU-OQ-07`** | **Notes vs. Summaries UX Distinction:** How should "notes" and "summaries" be differentiated cleanly in the UI so students understand when to use each without redundant AI output? | Navigation labels, study-kit tab/card hierarchy, empty-state copy. | **Phase 2** (UX / IA tasks) | `Open Question` |
| **`TU-OQ-09`** | **Hindi Output Terminology Style:** Default to everyday academic Hindi with English technical terms inline/parentheses vs. offering a formal-Hindi toggle for Hindi-medium board/exam students? | Bilingual tone examples, language-toggle UX, microcopy rules. | **Phase 2** / V1–V2 Research | `Open Question` |
| **`OQ-10` / `MVP-UNR-08`** | **Full Day-One Hindi UI Chrome Localization:** Whether navigation menus, buttons, and system UI chrome are localized into Hindi on Day One alongside English/Hindi study content. | Wordmark single-script fallback defaults, string-length room for Devanagari buttons/tabs, RTL-free dual-locale QA. | **Phase 2** (UI/UX & Frontend Plan) | `Open Question` |
| **`OQ-10` / `MVP-UNR-14`** | **Latin + Devanagari Font Pairing & Light/Dark/High-Contrast CSS Tokens:** Exact open-source font families (supporting Devanagari conjuncts + math readability) and exact derived CSS color-token mappings preserving `#F3EDDA`, `#171717`, `#F25623`, `#4D4D4D` and WCAG 2.1 AA. | Concrete typography, spacing/grid system, verified Light/Dark/High-Contrast token tables. | **Phase 2, Task 2.2** | `Open Question` |

#### Related Cross-Phase Open Items to Keep Visible During Phase 2 Design

- **`OQ-06` / `MVP-UNR-13`:** Bilingual Devanagari + LaTeX + 9-format visual PDF export engine (`WeasyPrint` vs. `Typst` vs. sandboxed Chromium) and frontend diagram library combo (`SPK-01`). **`Open Question`**
- **`TU-OQ-06`:** Minor/younger-student (Classes 6–8) age-gating, guardian-consent policy, and plain-language privacy notice readability. **`Open Question`**
- **`TU-OQ-03` / `OQ-07` / `MVP-UNR-09`:** Preparation Score formula & min assessment threshold, SM-2 vs. FSRS, active study-time idle rule, anti-guessing XP rules. **`Open Question`**
- **`AI-OQ-02`:** Numeric `ocr_confidence` threshold triggering low-confidence warnings (visual caution state defined here; threshold pending Phase 6–7). **`Open Question`**
- **`TU-OQ-10`:** Empirical V1–V3 student cohort validation (current School/College/Competitive profile assumptions remain unvalidated hypotheses). **`Open Question`**

### 6.2 Explicitly Deferred from Task 2.1

| Item | Target Task / Phase | Tag |
| :--- | :--- | :--- |
| Concrete Latin + Devanagari font selection, type scale, line heights, spacing/grid system, elevation, and exact CSS custom properties (Light / Dark / High-Contrast + darkened `#F25623` text/UI variant) | **Phase 2, Task 2.2** | `Deferred` |
| Vector logo/wordmark SVG artwork, favicons, and emblem icon packs | Later **Phase 2** / **Phase 3** | `Deferred` |
| Screen wireframes, component library specs, interactive prototypes, and Tailwind/CSS code | Later **Phase 2** / **Phase 3** | `Deferred` |
| Rendered browser & PDF visual/contrast QA (`@axe-core/playwright`, bilingual Devanagari+math export checks) | **Phases 3–12** | `Deferred` |

### 6.3 Task 2.1 Acceptance Criteria (Pass/Fail Review Checklist)

| Check ID | Acceptance Criterion | Status |
| :--- | :--- | :---: |
| **`BG-AC-01`** | Defines Gyaani's identity (**Gyaani (ज्ञानी)**, *"Learn Smarter. Remember Better."*), calm retro-modern minimal direction, voice/tone rules (zero hype, no exam guarantees, honest limitations), and multi-cohort adaptability (School/College/Competitive). | **Pass** |
| **`BG-AC-02`** | Preserves the exact four approved core palette hexes (`#F3EDDA`, `#171717`, `#F25623`, `#4D4D4D`) and mathematically flags `#F25623` contrast limits (`2.93:1` on `#F3EDDA`, `3.43:1` on `#FFFFFF`, `5.23:1` with `#171717`) plus `#4D4D4D` Dark-mode failure (`2.12:1` on `#171717`). | **Pass** |
| **`BG-AC-03`** | Covers **Light**, **Dark**, and **High-Contrast** mode direction targeting **WCAG 2.1 Level AA**, and tags proposed semantic state roles clearly with mandatory non-color cues. | **Pass** |
| **`BG-AC-04`** | Provides bilingual logo/wordmark lockup direction (`Gyaani` / `ज्ञानी`), clear-space/minimum-size/theme-monochrome guidance, compact app-mark concept, and dual-script stroke iconography direction—without generating SVG files. | **Pass** |
| **`BG-AC-05`** | Covers academic visual hierarchy (formulas/LaTeX, `chunk_id` citations, `verified_pyq` vs. `ai_generated` vs. `student_created`, editable/versioned content, Individual vs. Group AI), all **5 teaching modes**, all **9 visual learning formats**, and calm opt-in/hideable gamification. | **Pass** |
| **`BG-AC-06`** | Preserves all Phase 2 open questions (`TU-OQ-07`, `TU-OQ-09`, `OQ-10`, `MVP-UNR-08`, `MVP-UNR-14`, plus related cross-phase items) verbatim without inventing approved answers. | **Pass** |
| **`BG-AC-07`** | Uses the 5-tag decision taxonomy consistently (`Approved`, `Proposed`, `Open Question`, `Deferred`, `Assumption`) and excludes CSS/Tailwind code, typography/spacing/grid specs (Task 2.2), and screen wireframes. | **Pass** |
| **`BG-AC-08`** | Zero modifications made to Phase 1 specs or the 5 project tracking documents; zero Git write commands executed. | **Pass** |
| **`BG-AC-09`** | **User Review & Approval:** Formally reviewed and approved by Aditya Kumar Singh before updating tracking docs and beginning Task 2.2. | **Pass (Approved 2026-12-22)** |
