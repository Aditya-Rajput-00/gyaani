# Design System Tokens & Rules: Gyaani (ज्ञानी)

**Tagline:** *Learn Smarter. Remember Better.*

---

## 1. Document Metadata, Purpose, Scope Boundaries & Taxonomy

| Attribute | Value |
| :--- | :--- |
| **Product Name** | Gyaani (ज्ञानी) |
| **Document Title** | Typography, Spacing, Color Tokens & Responsive Rules — Phase 2, Task 2.2 |
| **Roadmap Phase** | Phase 2: UI/UX & Design System (14-Phase Project Roadmap) |
| **Version** | `v0.1.0` — Approved — Awaiting Git Commit/Push |
| **Status** | Approved — Awaiting Git Commit/Push (not yet Completed) |
| **Last Updated** | 2026-12-22 |
| **Upstream Baseline** | Phase 1 Completed (`daa3ea8`, closure `1d27d42`); Phase 2, Task 2.1 Completed (`BRAND_GUIDELINES_AND_VISUAL_DIRECTION.md` `v0.1.0`, commit `0739a00`, closure `9db06eb`) |
| **Next Sequential Task** | Phase 2, Task 2.3 *(Not Started; pending task planning / Task 2.2 closure)* |

### 1.1 Document Purpose

This document translates Gyaani's approved brand identity and visual direction (`BRAND_GUIDELINES_AND_VISUAL_DIRECTION.md` `v0.1.0`) into concrete, measurable **typography, spacing, layout-grid, border-radius, elevation, semantic color-token, contrast-verification, responsive-breakpoint, touch-target, density, and motion/print rules**. It provides the proposed baseline intended to resolve **`MVP-UNR-14`** (Light, Dark, and High-Contrast palette token variants) and advance **`OQ-10`** (Latin + Devanagari font pairing), pending user approval and later browser/PDF verification.

### 1.2 Explicit Scope Boundaries & Disclaimers

> [!WARNING]
> **Documentation-Only Design-Rules Spec — Not Executable Code or Wireframes:**
> 1. **No Executable Stylesheets or Token Files:** This document contains **no** CSS, Tailwind configuration, SCSS, JSON token exports, or React component code. Implementation files belong in **Phase 3**.
> 2. **No Component Specs or Wireframes:** Reusable component APIs, screen layouts, navigation diagrams, and interactive prototypes belong in later Phase 2 tasks (**Tasks 2.3–2.10**).
> 3. **No Live Font Loading or Browser/PDF Certification:** Contrast ratios in Section 4 are mathematically calculated from the **WCAG 2.1 relative luminance formula** against the exact hexes listed here. Actual font rendering (Devanagari conjuncts, *matras*, KaTeX alignment, PDF export), focus visibility, and OS forced-colors compliance must be verified on real browsers and exported PDFs in **Phases 3–12**.
> 4. **No Silent Resolution of Open Questions:** Unresolved items (`TU-OQ-07`, `TU-OQ-09`, `OQ-10` / `MVP-UNR-08` Hindi UI chrome localization, `OQ-06` / `MVP-UNR-13` PDF/diagram engines) remain preserved intact in Section 7.

### 1.3 Decision Classification Taxonomy

| Tag | Meaning |
| :--- | :--- |
| **`Approved`** | Explicitly finalized in approved Phase 1 or Phase 2 Task 2.1 deliverables. |
| **`Proposed`** | Recommended font pairing, scale, derived hex token, breakpoint, or design rule awaiting Task 2.2 approval. |
| **`Open Question`** | Unresolved product, localization, UX, or technical decision preserved verbatim without invented answers. |
| **`Deferred`** | Assigned to a later phase/task (e.g., CSS/Tailwind implementation in Phase 3, bilingual PDF rendering checks in Phases 3/11, rendered accessibility QA in Phases 3–12). |
| **`Assumption`** | Unvalidated premise about reading comfort, device usage, or cohort preferences requiring usability testing (`TU-OQ-10`). |

---

## 2. Typography System (Latin + Devanagari + Math/LaTeX)

### 2.1 Proposed Open-Source Font Pairing (`Proposed` — Verify in Phases 3 & 11)

All recommended typefaces are open-source and support both screen reading and embeddable print/PDF workflows *(exact font package versions and bundling/subsetting choices remain **`Deferred` to Phase 3**; PDF embedding validation remains tied to `SPK-01` / `OQ-06` / `MVP-UNR-13`)*.

| Role | Primary Candidate | Script / Fallback Stack | Rationale & Notes | Tag |
| :--- | :--- | :--- | :--- | :--- |
| **UI & Body Prose (Latin)** | **`Inter`** *(or **`Noto Sans`**)* | `Inter`, `Noto Sans`, `system-ui`, `-apple-system`, `sans-serif` | High x-height, clear tabular numerals (`tabular-nums`) for scores/timers/tables, calm editorial neutrality matching retro-modern minimalism. | `Proposed` |
| **UI & Body Prose (Devanagari)** | **`Noto Sans Devanagari`** | `Noto Sans Devanagari`, `Kohinoor Devanagari`, `sans-serif` | Broad glyph coverage for conjuncts (*matras*, halants, nuktas), consistent stroke weight alongside `Inter`/`Noto Sans`, free SIL OFL licensing for web & PDF. | `Proposed` |
| **Display / Headings (Optional Editorial Accent)** | **`Plus Jakarta Sans`** *(or **`Inter`**)* + **`Noto Sans Devanagari`** | Single-family (`Inter` + `Noto Sans Devanagari`) fallback preferred if bundle size is tighter | Keeps bundle lightweight on 8 GB dev laptops and low-bandwidth student connections; verify optical balance with Devanagari *shirorekha* before adopting a second Latin family. | `Proposed` |
| **Monospace (Code, IDs, Equations Source, Keyboard Hints)** | **`JetBrains Mono`** *(or **`Noto Sans Mono`**)* | `JetBrains Mono`, `ui-monospace`, `SFMono-Regular`, `monospace` | Distinct `0`/`O` and `1`/`l`/`I` glyphs for code snippets, `chunk_id` references, raw LaTeX edit mode, and timer digits. | `Proposed` |
| **Mathematical Notation (Rendered)** | **KaTeX / LaTeX standard math font set** *(bundled by chosen renderer)* | Renderer-native Computer Modern / KaTeX fonts (never translated across `EN`/`HI`) | Ensures fractions, Greek letters, subscripts, matrices, and chemical equations render consistently (`AIR-004`, `LR-005`). Concrete renderer proposed in Task 1.8 (`KaTeX`); final browser + PDF parity verified in Phases 3 & 11. | `Proposed` |

> [!NOTE]
> **Bilingual Script-Order & Mixed-Line Rule (`Proposed`):**
> Place the Latin UI family **before** `Noto Sans Devanagari` in the CSS font stack so numerals, Latin acronyms, and inline technical terms keep consistent proportions, while Devanagari code points fall straight through to `Noto Sans Devanagari`. Use `tabular-nums` on timers (`25:00`), Preparation Scores, quiz question indices, mock-exam countdowns, and analytics tables to prevent horizontal jitter.

### 2.2 Type Scale, Weights & Dual-Script Line-Height Rules (`Proposed`)

Baseline root font size = **`16px` (`1rem`)** at `100%` scale. Line heights are **deliberately generous** on body, heading, and mixed-script roles so Devanagari upper *matras* (e.g., `ी`, `ै`, `ं`), lower *matras* (e.g., `ु`, `ू`, `ृ`), and inline LaTeX fractions/subscripts never collide or clip.

| Token Name | Size (`rem` / `px` at 100%) | Weight | Line Height (Latin) | Line Height (Devanagari / Mixed `EN+HI+Math`) | Letter Spacing | Primary Usage |
| :--- | :---: | :---: | :---: | :---: | :---: | :--- |
| `type.display` | `2.25rem` / `36px` | `700` (Bold) | `1.20` | `1.35` | `-0.02em` (Latin) / `0` (HI) | Landing hero titles, PDF revision pack covers |
| `type.h1` | `1.75rem` / `28px` | `700` (Bold) | `1.25` | `1.40` | `-0.015em` / `0` | Page titles (Dashboard, Workspace, Exam Simulation) |
| `type.h2` | `1.375rem` / `22px` | `600` (SemiBold) | `1.30` | `1.45` | `-0.01em` / `0` | Major section & study-kit headers |
| `type.h3` | `1.125rem` / `18px` | `600` (SemiBold) | `1.35` | `1.50` | `0` | Topic titles, card headings, modal titles |
| `type.h4` | `1.0rem` / `16px` | `600` (SemiBold) | `1.40` | `1.55` | `0` | Sub-topic headings, panel titles |
| `type.body.lg` | `1.0625rem` / `17px` | `400` (Regular) | `1.60` | `1.75` | `0` | Long-form study notes, summaries, Ask AI answers |
| `type.body` | `1.0rem` / `16px` | `400` (Regular) | `1.55` | `1.70` | `0` | Default UI prose, quiz questions, flashcards |
| `type.body.sm` | `0.875rem` / `14px` | `400`–`500` | `1.50` | `1.65` | `0` | Lists, sidebar nav, table cells, secondary descriptions |
| `type.label` | `0.875rem` / `14px` | `500`–`600` | `1.35` | `1.50` | `0.005em` / `0` | Form labels, buttons, tab labels |
| `type.caption` | `0.75rem` / `12px` | `400`–`500` | `1.40` | `1.55` | `0.01em` / `0` | Timestamps, metadata, helper hints, disclaimer footers |
| `type.badge` | `0.75rem` / `12px` | `600` (SemiBold) | `1.20` | `1.40` | `0.02em` / `0` | `Verified PYQ` / `AI-Generated` / `Student-Created`, citation pills, status chips |
| `type.code` | `0.875rem` / `14px` | `400` (Regular) | `1.55` | N/A | `0` | Inline code, raw LaTeX editing, `chunk_id` snippets |

**Typography Guardrails (`Proposed`):**
- **Never apply negative letter-spacing (`tracking`) or `text-transform: uppercase` to Devanagari text**—negative tracking breaks *shirorekha* continuity and uppercase transforms are meaningless for Hindi.
- **Minimum readable size floor:** `12px` (`0.75rem`) for badges/captions only; never drop body or form input text below `14px` (`16px` preferred on mobile inputs to prevent forced browser zoom).
- **Optimal reading measure:** Limit long-form study notes/summaries/Ask AI answers to **`60–75` characters** (`~65ch` Latin) for low cognitive fatigue.
- **No clipped vertical overflow:** Avoid fixed-height buttons/badges/tabs with tight `overflow: hidden` that could slice Devanagari top/bottom *matras*.

### 2.3 Adjustable Text-Size Scaling (`Approved` req `MVP-038` / `Proposed` tiers)

Students must be able to adjust text size smoothly without breaking layout, clipping Devanagari *matras*, or overlapping math expressions (`MVP-038`):

| Setting Tier | Root Scale Multiplier | Base Body Size | Usage Rule | Tag |
| :--- | :---: | :---: | :--- | :--- |
| **Compact** | `0.90×` | `~14.4px` | Dense desktop review / power users *(must still keep badges/meta `>= 12px` floor)* | `Proposed` |
| **Default** | `1.00×` | `16px` | Standard baseline across all themes and dashboards | `Proposed` |
| **Large** | `1.15×` | `~18.4px` | Improved reading comfort, younger students, long study sessions | `Proposed` |
| **Extra Large** | `1.30×` | `~20.8px` | Low-vision accessibility support *(layouts must reflow gracefully with zero horizontal scroll at `200%` browser zoom per WCAG 2.1 `1.4.10`)* | `Proposed` |

*(All sizes, spacing relative to text, and vertical line heights scale proportionally from `rem` units; user preference persists per account alongside theme mode.)*

---

## 3. Spacing, Layout Grid, Border Radius & Elevation

### 3.1 Base Spacing Scale (`4px` / `8px` Rhythm — `Proposed`)

Gyaani uses a disciplined **`4px` sub-grid** with primary rhythm anchored to **`8px` multiples** to keep editorial alignment clean without clutter:

| Token Name | Value (`px` / `rem`) | Typical Usage |
| :--- | :---: | :--- |
| `space.0` | `0px` / `0` | Reset / flush alignment |
| `space.0.5` | `2px` / `0.125rem` | Hairline visual nudge, inline badge optical offset |
| `space.1` | `4px` / `0.25rem` | Tight icon-to-label inner gap, compact inline pill gap |
| `space.2` | `8px` / `0.5rem` | Standard icon-to-text gap, chip spacing, compact form gap |
| `space.3` | `12px` / `0.75rem` | Compact card padding, button horizontal padding (small), dense list row gap |
| `space.4` | `16px` / `1rem` | Default mobile gutter, standard card padding, paragraph/input spacing |
| `space.5` | `20px` / `1.25rem` | Cozy card padding, tablet section spacing |
| `space.6` | `24px` / `1.5rem` | Desktop card padding, default modal padding, column gap |
| `space.8` | `32px` / `2rem` | Section gap inside pages, desktop outer margin |
| `space.10` | `40px` / `2.5rem` | Major section break, reading workspace top/bottom padding |
| `space.12` | `48px` / `3rem` | Page-level vertical rhythm, auth card outer spacing |
| `space.16` | `64px` / `4rem` | Landing hero section breathing room |

### 3.2 Component Padding Tiers & Card-Nesting Limits (`Proposed`)

| Component Tier | Padding Token | Minimum Gap Between Siblings | Max Nesting Rule |
| :--- | :---: | :---: | :--- |
| **Compact Controls** (chips, inline citations, badges) | `space.1` vertical × `space.2` horizontal | `space.1`–`space.2` | Never embed interactive pills inside other clickable cards without clear hit separation |
| **Standard Inputs & Buttons** | `space.2.5`–`space.3` vertical × `space.4` horizontal *(min height `44px` on touch)* | `space.2`–`space.3` | Clear focus ring clearance (`>= 2px` offset) |
| **Study Cards / Widgets** | `space.4` (mobile) / `space.5`–`space.6` (desktop) | `space.4` (mobile) / `space.6` (desktop) | **Max 2 visual card levels:** outer page canvas → card → subtle inner divider/list row *(never card-inside-card-inside-card)* |
| **Modals / Drawers** | `space.5`–`space.6` | `space.4` vertical flow | Always maintain clear close control + Escape keyboard exit |
| **Long-Form Reading Surface** (notes, summaries, Ask AI) | `space.6`–`space.10` | `space.4` between blocks; `space.8` between topics | Keep background calm; separate sections via whitespace and subtle `border.subtle` hairlines rather than heavy boxes |

### 3.3 Layout Grid & Max Content Widths (`Proposed`)

- **Column Grid:** **4 columns** (mobile `< 640px`), **8 columns** (tablet `640px–1023px`), **12 columns** (desktop `>= 1024px`).
- **Standard Gutters:** `16px` (`space.4`) on mobile, `20px` (`space.5`) on tablet, `24px` (`space.6`) on desktop.
- **Max Container Widths:**
  - *Long-Form Reading / Auth:* `720px–800px` (`~65ch` comfortable reading line).
  - *Primary Study Workspace (split document + Ask AI / editor):* `1440px` max centered *(fluid up to `100%` within sidebars on wide screens)*.
  - *Dashboard & Exam Simulation:* `1280px–1440px` max centered with calm outer margins.
  - *Collapsible Sidebar Width (Desktop):* `240px–264px` expanded; `64px–72px` collapsed icon rail.

### 3.4 Border Radius Scale (`Proposed` — Retro-Modern Minimal)

Moderate, crisp rounding reflects a warm notebook/editorial look—avoiding both harsh brutalist zero-radius walls everywhere and bubbly pillow-pill cards:

| Token Name | Value (`px`) | Intended Usage |
| :--- | :---: | :--- |
| `radius.none` | `0px` | Full-bleed bars, inline table dividers, PDF page edges |
| `radius.sm` | `4px` | Checkboxes, small tags, code blocks, inline citation anchors |
| `radius.md` | `8px` | Buttons, inputs, selects, tabs, dropdown menus, toast alerts |
| `radius.lg` | `12px` | Standard cards, study-kit panels, dashboard widgets, callout boxes |
| `radius.xl` | `16px` | Modals, onboarding cards, featured landing containers |
| `radius.full` | `9999px` | Provenance badges/status pills (optional), avatars, toggle switches, focus-timer ring |

### 3.5 Elevation & Border-First Depth Rules (`Proposed`)

Gyaani favors **flat, crisp border-first layering** (aligned with the warm editorial/retro-modern aesthetic) over heavy floating drop shadows:

| Elevation Level | Light Mode Rule | Dark Mode Rule | High-Contrast Mode Rule | Usage |
| :--- | :--- | :--- | :--- | :--- |
| **`elevation.0` (Base)** | `surface.canvas` (`#F3EDDA`), no shadow | `surface.canvas` (`#171717`), no shadow | Pure `#FFFFFF` or `#000000`, no shadow | Page background |
| **`elevation.1` (Surface / Card)** | `surface.card` (`#FAF7EE`) + `1px solid border.subtle` *(or `border.default` for interactive cards)*; no/minimal ambient shadow | `surface.card` (`#22211E`) + `1px solid border.subtle`; no shadow | `1px–2px solid` `#000000` / `#FFFFFF` border; zero shadow | Cards, dashboard widgets, side panels |
| **`elevation.2` (Floating UI)** | `surface.elevated` (`#FFFFFF`) + `1px solid border.default` + soft subtle shadow (`0 4px 12px`, `~8%` charcoal opacity) | `surface.elevated` (`#2B2A26`) + `1px solid border.default` + deeper crisp border separation | `2px solid` high-contrast border; zero translucent shadow | Dropdowns, popovers, tooltips, sticky action bars |
| **`elevation.3` (Overlay / Modal)** | `surface.elevated` (`#FFFFFF`) + `1px solid border.strong` + soft modal shadow (`0 12px 32px`, `~14%` charcoal opacity) + calm backdrop dim | `surface.elevated` (`#2B2A26`) + `1px solid border.strong` + darker opaque backdrop | `2px–3px solid` high-contrast border + opaque/solid backdrop scrim | Modals, confirmation dialogs, mobile drawers |

---

## 4. Color Token System & WCAG 2.1 Verification

### 4.1 Approved Core Brand Anchors (`Approved`)

Exact core palette preserved unchanged from `PRD.md`, `MVP_SCOPE.md` (`MVP-039`), and `BRAND_GUIDELINES_AND_VISUAL_DIRECTION.md` (`v0.1.0`):
- **Warm Cream *(Warm Ivory)*:** `#F3EDDA`
- **Deep Charcoal *(Black)*:** `#171717`
- **Saffron-Orange *(Orange)*:** `#F25623`
- **Neutral Gray *(Dark Gray)*:** `#4D4D4D`

> [!IMPORTANT]
> **Baseline Proposed Resolution for `MVP-UNR-14`:**
> All derived surface, border, hover, focus, darkened-accent, lightened-neutral, and semantic-state hexes in Sections 4.2–4.4 are tagged **`Proposed`**. Every pair listed below has been **mathematically verified** with the WCAG 2.1 relative luminance formula (`AA normal text >= 4.5:1`; `AA large text / non-text UI components >= 3.0:1`; `AAA normal text >= 7.0:1`). **No semantic state may rely on color alone** — always pair with a distinct icon/shape and concise text label (`WCAG 1.4.1`).

### 4.2 Light Mode Semantic Color Tokens (`Proposed`)

| Token Name | Hex | Role / Usage | Verified Contrast Check | WCAG Verdict |
| :--- | :---: | :--- | :--- | :---: |
| `light.surface.canvas` | `#F3EDDA` | Default page canvas *(Approved core)* | Base surface | — |
| `light.surface.subtle` | `#EAE2CA` | Recessed wells, table headers, subtle row hover | Base surface | — |
| `light.surface.card` | `#FAF7EE` | Primary card & study-panel surface | Base surface | — |
| `light.surface.elevated` | `#FFFFFF` | Inputs, modals, popovers, print/PDF preview surface | Base surface | — |
| `light.text.primary` | `#171717` | Primary ink, headings, active labels *(Approved core)* | `15.31:1` on `#F3EDDA`; `16.74:1` on `#FAF7EE`; `17.93:1` on `#FFFFFF`; `13.86:1` on `#EAE2CA` | **AAA Pass** |
| `light.text.secondary` | `#4D4D4D` | Supporting copy, metadata *(Approved core)* | `7.22:1` on `#F3EDDA`; `7.89:1` on `#FAF7EE`; `8.45:1` on `#FFFFFF`; `6.53:1` on `#EAE2CA` | **AA / AAA Pass** |
| `light.text.muted` | `#595959` | Captions, placeholders, subtle helper hints | `5.98:1` on `#F3EDDA`; `6.54:1` on `#FAF7EE`; `7.00:1` on `#FFFFFF`; `5.41:1` on `#EAE2CA` | **AA Pass** |
| `light.border.subtle` | `#C9BFA5` | Decorative hairline dividers only *(never sole UI control border)* | Decorative only | N/A *(decorative)* |
| `light.border.default` | `#766D59` | Form inputs, interactive card/button outlines | `4.37:1` on `#F3EDDA`; `4.78:1` on `#FAF7EE`; `5.12:1` on `#FFFFFF` | **AA UI Pass** (`>= 3.0:1`) |
| `light.border.strong` | `#171717` | Active dividers, modal outlines, high-emphasis rules | `15.31:1` on `#F3EDDA` | **AAA Pass** |
| `light.accent.bg` | `#F25623` | Primary CTA button fill, active milestone *(Approved core)* | `#171717` text = **`5.23:1`** *(never `#FFFFFF`/`#F3EDDA`)* | **AA Pass** |
| `light.accent.bgHover` | `#F56E42` | Primary CTA hover fill *(keeps `#171717` ink consistent)* | `#171717` text = **`6.14:1`** | **AA Pass** |
| `light.accent.bgActive` | `#E85120` | Primary CTA pressed fill *(keeps `#171717` ink consistent)* | `#171717` text = **`4.81:1`** | **AA Pass** |
| `light.accent.text` | **`#AD320B`** | **Darkened Saffron-Orange** for inline links, active nav text & small accent labels on Light surfaces | `5.54:1` on `#F3EDDA`; `6.05:1` on `#FAF7EE`; `6.49:1` on `#FFFFFF`; `5.01:1` on `#EAE2CA` | **AA Pass** |
| `light.accent.focus` | **`#AD320B`** | Keyboard focus ring (`2px–3px` outline with `2px` offset; pair with `#171717` ring in HC) | `5.54:1` on `#F3EDDA`; `6.49:1` on `#FFFFFF` | **AA UI Pass** |
| `light.state.success.*` | Text `#1E5C34` / Bg `#E5F2E9` / Border `#2E7D4A` | Completed jobs, correct answers, synced items *(+ check icon)* | Text/Bg `6.91:1`; Border/Bg `4.39:1`; Border/Canvas `4.32:1` | **AA Pass** |
| `light.state.warning.*` | Text `#7A4E00` / Bg `#FBF0D9` / Border `#9A6500` | Fair-use nearing cap, unsaved changes, pattern/calendar conflict *(+ triangle icon)* | Text/Bg `6.36:1`; Border/Bg `4.38:1`; Border/Canvas `4.23:1` | **AA Pass** |
| `light.state.error.*` | Text `#9E1F1F` / Bg `#FBE8E8` / Border `#BA2D2D` | Failed jobs, wrong answers, destructive actions *(+ cross/octagon icon)* | Text/Bg `6.67:1`; Border/Bg `5.09:1`; Border/Canvas `5.12:1` | **AA Pass** |
| `light.state.info.*` | Text `#1E4A6B` / Bg `#E6EFF5` / Border `#2C648F` | Info notices, privacy scope reminders, citation context *(+ info icon)* | Text/Bg `8.02:1`; Border/Bg `5.42:1`; Border/Canvas `5.39:1` | **AA / AAA Pass** |
| `light.state.uncertainty.*` | Text `#6E470B` / Bg `#F7ECDA` / Border `#8F5E10` | Low-confidence OCR/HWR, insufficient RAG context *(+ dashed border + scan/warn icon)* | Text/Bg `6.99:1`; Border/Bg `4.76:1`; Border/Canvas `4.75:1` | **AA Pass** |
| `light.state.insufficient.*` | Text `#4D4D4D` / Bg `#E8E3D5` / Border `#766D59` | Neutral insufficient-data Preparation Score, empty formulas *(+ dash/chart icon)* | Text/Bg `6.59:1`; Border/Bg `3.99:1`; Border/Canvas `4.37:1` | **AA Pass** |
| `light.state.offline.*` | Text `#363D44` / Bg `#E6E8EA` / Border `#5A6570` | Offline viewing, queued reconnect sync *(+ cloud-off/sync icon)* | Text/Bg `8.96:1`; Border/Bg `4.84:1`; Border/Canvas `5.08:1` | **AA / AAA Pass** |

### 4.3 Dark Mode Semantic Color Tokens (`Proposed`)

| Token Name | Hex | Role / Usage | Verified Contrast Check | WCAG Verdict |
| :--- | :---: | :--- | :--- | :---: |
| `dark.surface.canvas` | `#171717` | Default dark canvas *(Approved core)* | Base surface | — |
| `dark.surface.subtle` | `#1F1F1D` | Recessed wells, table headers, subtle row hover | Base surface | — |
| `dark.surface.card` | `#22211E` | Elevated study cards & panels | Base surface | — |
| `dark.surface.elevated` | `#2B2A26` | Modals, popovers, inputs | Base surface | — |
| `dark.text.primary` | `#F3EDDA` | Primary ink *(Approved core)* | `15.31:1` on `#171717`; `14.10:1` on `#1F1F1D`; `13.75:1` on `#22211E`; `12.27:1` on `#2B2A26` | **AAA Pass** |
| `dark.text.secondary` | **`#C8C1AE`** | **Lightened warm secondary neutral** *(replaces `#4D4D4D`, which fails at `2.12:1`)* | `9.98:1` on `#171717`; `8.97:1` on `#22211E`; `8.00:1` on `#2B2A26` | **AAA Pass** |
| `dark.text.muted` | `#ABA493` | Captions, placeholders, subtle helper hints | `7.22:1` on `#171717`; `6.49:1` on `#22211E`; `5.79:1` on `#2B2A26` | **AA / AAA Pass** |
| `dark.border.subtle` | `#3A3832` | Decorative hairline dividers only | Decorative only | N/A *(decorative)* |
| `dark.border.default` | `#7E786B` | Form inputs, interactive card/button outlines | `4.09:1` on `#171717`; `3.67:1` on `#22211E`; `3.27:1` on `#2B2A26` | **AA UI Pass** (`>= 3.0:1`) |
| `dark.border.strong` | `#F3EDDA` | Active dividers, modal outlines | `15.31:1` on `#171717` | **AAA Pass** |
| `dark.accent.bg` | `#F25623` | Primary CTA button fill *(Approved core)* | `#171717` text = **`5.23:1`** | **AA Pass** |
| `dark.accent.bgHover` | `#FF6B3D` | Primary CTA hover fill | `#171717` text = **`6.34:1`** | **AA Pass** |
| `dark.accent.bgActive` | `#E85120` | Primary CTA pressed fill | `#171717` text = **`4.81:1`** | **AA Pass** |
| `dark.accent.text` | **`#FF7E52`** | Accent links/text/active labels across **all** Dark surfaces *(note: raw `#F25623` drops to `4.19:1` on `#2B2A26`)* | `7.14:1` on `#171717`; `6.57:1` on `#1F1F1D`; `6.41:1` on `#22211E`; `5.72:1` on `#2B2A26` | **AA / AAA Pass** |
| `dark.accent.focus` | **`#FF7E52`** | Keyboard focus ring (`2px–3px` outline with `2px` offset) | `7.14:1` on `#171717`; `5.72:1` on `#2B2A26` | **AA UI Pass** |
| `dark.state.success.*` | Text `#7FD69B` / Bg `#162B1E` / Border `#4FB372` | Completed, correct, synced *(+ check icon)* | Text/Bg `8.58:1`; Border/Bg `5.74:1`; Border/Canvas `6.85:1` | **AA / AAA Pass** |
| `dark.state.warning.*` | Text `#F2C464` / Bg `#2E2311` / Border `#D49B2A` | Caution, quota nearing, conflict *(+ triangle icon)* | Text/Bg `9.42:1`; Border/Bg `6.24:1`; Border/Canvas `7.27:1` | **AA / AAA Pass** |
| `dark.state.error.*` | Text `#F59292` / Bg `#321818` / Border `#E06464` | Failed, wrong, destructive *(+ cross/octagon icon)* | Text/Bg `7.35:1`; Border/Bg `4.83:1`; Border/Canvas `5.27:1` | **AA / AAA Pass** |
| `dark.state.info.*` | Text `#8CC4EB` / Bg `#152633` / Border `#559AD0` | Info, privacy notices, citations *(+ info icon)* | Text/Bg `8.26:1`; Border/Bg `5.10:1`; Border/Canvas `5.91:1` | **AA / AAA Pass** |
| `dark.state.uncertainty.*` | Text `#E9BE73` / Bg `#2B2112` / Border `#C99538` | Low-confidence OCR/HWR, insufficient RAG *(+ dashed border + scan/warn icon)* | Text/Bg `9.09:1`; Border/Bg `5.90:1`; Border/Canvas `6.69:1` | **AA / AAA Pass** |
| `dark.state.insufficient.*` | Text `#C8C1AE` / Bg `#262522` / Border `#7E786B` | Neutral insufficient-data state *(+ dash/chart icon)* | Text/Bg `8.54:1`; Border/Bg `3.49:1`; Border/Canvas `4.09:1` | **AA / AAA Pass** |
| `dark.state.offline.*` | Text `#B8C3CE` / Bg `#1E2328` / Border `#7A8896` | Offline / pending sync *(+ cloud-off/sync icon)* | Text/Bg `8.85:1`; Border/Bg `4.37:1`; Border/Canvas `4.94:1` | **AA / AAA Pass** |

### 4.4 High-Contrast Mode Tokens (`Proposed` — Light HC & Dark HC, Targeting AAA `>= 7.0:1`)

High-Contrast mode removes soft decorative warmth where maximum legibility helps, enforces solid `2px` borders, disables translucent overlays, and respects OS `forced-colors` expectations (`MVP-038`):

| Token Role | Light High-Contrast Hex *(on `#FFFFFF`)* | Verified Ratio | Dark High-Contrast Hex *(on `#000000`)* | Verified Ratio |
| :--- | :---: | :---: | :---: | :---: |
| `surface.canvas` / `card` / `elevated` | `#FFFFFF` (`subtle`: `#F2F2F2`) | Base | `#000000` (`elevated`: `#0D0D0D`, `subtle`: `#141414`) | Base |
| `text.primary` | `#000000` | **`21.00:1`** (`18.76:1` on `#F2F2F2`) | `#FFFFFF` | **`21.00:1`** (`19.44:1` on `#0D0D0D`) |
| `text.secondary` | `#1A1A1A` | **`17.40:1`** | `#F3EDDA` | **`17.94:1`** |
| `border.default` / `strong` | `#000000` (`2px` solid) | **`21.00:1`** | `#FFFFFF` (`2px` solid) | **`21.00:1`** |
| `accent.bg` *(paired with `#000000` text)* | `#F25623` *(+ `2px solid #000000` outline)* | **`6.13:1`** *(AA)* | `#FF7043` *(+ `2px solid #FFFFFF` outline)* | **`7.65:1`** *(AAA)* |
| `accent.text` / `link` *(underlined)* | `#8F2600` *(alt `#9E2A00`: `7.54:1`)* | **`8.59:1`** *(AAA)* | `#FF916B` | **`9.51:1`** *(AAA; `8.35:1` on `#141414`)* |
| `focus` ring | Double ring: `2px #000000` + `2px #FFFFFF` gap | **`21.00:1`** | Double ring: `2px #FFFFFF` + `2px #000000` gap | **`21.00:1`** |
| `state.success.text` | `#14522A` | **`9.25:1`** *(AAA)* | `#8CE8A8` | **`14.22:1`** *(AAA)* |
| `state.warning.text` | `#6B4100` | **`8.82:1`** *(AAA)* | `#FFD470` | **`14.90:1`** *(AAA)* |
| `state.error.text` | `#8C1515` | **`9.40:1`** *(AAA)* | `#FFA3A3` | **`11.02:1`** *(AAA)* |
| `state.info.text` | `#103E63` | **`11.10:1`** *(AAA)* | `#99D1FF` | **`12.92:1`** *(AAA)* |
| `state.uncertainty.text` | `#5C3B00` | **`10.09:1`** *(AAA)* | `#F5C97A` | **`13.52:1`** *(AAA)* |
| `state.insufficient.text` | `#333333` | **`12.63:1`** *(AAA)* | `#E6E6E6` | **`16.83:1`** *(AAA)* |
| `state.offline.text` | `#25303A` | **`13.44:1`** *(AAA)* | `#C9D6E2` | **`14.20:1`** *(AAA)* |

### 4.5 Provenance & AI-Context Visual Token Mapping (`Proposed`)

Strict separation rules inherited from `MVP-052`, `MEM-004`, and Task 2.1:

| Semantic Element | Token Pairing | Mandatory Non-Color Cue |
| :--- | :--- | :--- |
| **`Verified PYQ`** (`verified_pyq`) | `state.info` (slate blue-gray) | Shield/verified-badge icon + `"Verified PYQ"` text |
| **`AI-Generated`** (`ai_generated`) | Neutral surface (`surface.subtle` + `border.default`) | Spark/bot icon + `"AI-Generated"` *(never borrows Verified shield/color)* |
| **`Student-Created`** (`student_created`) | `state.success` (muted sage) | Edit/user icon + `"Student-Created"` |
| **Private Individual AI** | `surface.card` + `border.default` | Lock/person icon + `"Private — Only you"` |
| **Shared Group AI** | `state.info` tint + crisp border | Group icon + `"Shared — Personal memory off"` |

*(Reminder: **Color-blind-safe charts/diagrams** must combine color with line styles, marker shapes, hatching, or direct text labels across all 9 visual formats.)*

---

## 5. Responsive Breakpoints, Touch Targets & Density Rules

### 5.1 Responsive Breakpoints (`Proposed` — Mobile-First Web App)

*(Per `MVP_SCOPE.md` Sec. 5, Gyaani is a responsive browser web app — no native mobile apps or installable PWA packaging.)*

| Breakpoint Token | Viewport Width Range | Target Devices / Context | Structural Layout Behavior |
| :--- | :---: | :--- | :--- |
| `bp.xs` *(base)* | `< 640px` (`320px–639px`) | Smartphones (portrait), split mobile panes | Single-column stack; collapsible drawer navigation; bottom sheet or dedicated tab switch between Study Material & Ask AI; `16px` outer gutters. |
| `bp.sm` | `640px–767px` | Large phones / small tablets (landscape) | 1–2 column compact cards; horizontal scrolling avoided; full-width inputs/modals. |
| `bp.md` | `768px–1023px` | Tablets (portrait & compact landscape) | 8-column grid; collapsible icon-rail sidebar; tabbed or stacked split views for notes + Doubt Solver / quiz. |
| `bp.lg` | `1024px–1279px` | Laptops (incl. standard Windows 11 8 GB dev laptops) | 12-column grid; expandable left sidebar (`240px`); side-by-side Study Material + Ask AI / editor panels. |
| `bp.xl` | `1280px–1535px` | Desktop monitors / large laptops | Comfortable 12-column dashboard grid (`max 1440px` container); full split workspace + optional right inspector rail. |
| `bp.2xl` | `>= 1536px` | Wide external monitors | Centered max-width container (`1440px`) preserving calm reading margins—never stretching body prose edge-to-edge. |

**Reflow & Zoom Guarantee (`WCAG 2.1 1.4.10`):** At **`320px` CSS width** (or `1280px` at `400%` browser zoom), primary study content, forms, flashcards, and quizzes must reflow vertically with **no horizontal page scrolling** (only wide data tables, code blocks, or complex interactive diagrams/equations may scroll inside their own contained wrapper).

### 5.2 Minimum Touch Targets & Interactive Spacing (`Proposed`)

| Control Type | Minimum Hit Target | Minimum Separation Between Adjacent Targets | Tag |
| :--- | :---: | :---: | :---: |
| **Buttons, Icon Buttons, Nav Items, Checkboxes/Radios, Quiz Options** | **`44 × 44 px`** on touch/mobile (`>= 36 × 36 px` dense desktop fallback **only** where not violating WCAG `2.5.8` `24×24px` minimum + generous gap) | `8px` (`space.2`) | `Proposed` |
| **Inline Source Citation Pills (`chunk_id` / `p. 14`)** | Visual height `>= 24px` with vertical/tap hit padding expanding cleanly | `4px`–`6px` | `Proposed` |
| **Flashcard Review Actions (Recall Ratings)** | `44–48px` height, full balanced width on mobile | `8px` (`space.2`) | `Proposed` |
| **Exam Simulation Palette Buttons** | `>= 36 × 36 px` desktop / `44 × 44 px` touch | `6px–8px` | `Proposed` |

### 5.3 Content Density Rules Across Profiles & Workflows (`Proposed`)

One unified token set adapts gently across dashboard profiles (`MVP-042`) and task contexts *(behavioral assumptions remain unvalidated pending `TU-OQ-10`)*:

| Context / Profile | Density Tier | Spacing & Scannability Guidance | Tag |
| :--- | :---: | :--- | :--- |
| **School Dashboard Profile (Classes 6–12)** | **Relaxed** | `space.6` card padding, generous `type.body` sizing, fewer concurrent widgets per row, clear plain-language labels. | `Proposed` / `Assumption` |
| **College Dashboard Profile (UG/PG)** | **Balanced** | `space.4`–`space.5` padding, balanced multi-course list density, crisp formula/citation spacing. | `Proposed` / `Assumption` |
| **Competitive Exam Profile** | **Focused Compact** | `space.3`–`space.4` dense metric rows, clear tabular numerals, uncluttered progress/weak-topic strips—**zero** panic red alerts or flashing countdowns. | `Proposed` / `Assumption` |
| **Long-Form Reading (Notes / Summaries / Ask AI)** | **Relaxed Editorial** | `60–75ch` measure, `1.55–1.75` line height, `space.8` topic breaks. | `Proposed` |
| **Exam Simulation (`MVP-053`)** | **Distraction-Free Focused** | Hide non-essential sidebars/gamification; calm sticky header with timer (`tabular-nums`), section switch, mark-for-review, and manual/auto-submit clarity. | `Proposed` |

---

## 6. Motion, Focus & Print/PDF Parity Rules

### 6.1 Calm Motion & Reduced-Motion Support (`Proposed`)

- **Motion Personality:** Subtle, crisp, functional feedback (`120ms–200ms` ease-out for hovers/toggles/menus; `200ms–260ms` for drawers/modals/flashcard flips). **Zero** bouncing mascots, looping shimmer distractions, pulsing streak warnings, or confetti blasts.
- **Reduced Motion (`WCAG 2.3.3`):** Respect `prefers-reduced-motion: reduce` globally—replace slide/flip/scale animations with instant state swaps or subtle `<= 80ms` opacity fades.

### 6.2 Keyboard Focus Visibility (`Approved` req `MVP-038` / `Proposed` style)

- Visible `:focus-visible` ring on **every** interactive control across Light, Dark, and High-Contrast modes (`2px`–`3px` solid outline, `2px` offset, verified `>= 3.0:1` against adjacent backgrounds).
- Never strip browser outlines (`outline: none`) without providing a higher-visibility replacement ring.

### 6.3 Print & PDF Revision Pack Token Parity (`Proposed` — Aligns with `MVP-037`, `OQ-06` / `MVP-UNR-13`)

- Exported PDFs **always** map to crisp **Light-print equivalents** (`#FFFFFF` paper background, `#171717` / `#000000` ink, `#4D4D4D` secondary ink, monochrome/high-contrast diagrams, `#AD320B` or `#171717` underlined links)—**never** exporting Dark-mode light text invisibly onto white paper.
- Preserve Devanagari conjuncts (*matras*) and LaTeX math symbols identically (`LR-005`, `LR-006`) with embedded open-source fonts (`SPK-01`).

---

## 7. Carried-Forward Open Questions, Deferred Items & Task 2.2 Acceptance Criteria

### 7.1 Open Questions Preserved Intact (Zero Invented Answers)

| ID | Open Question / Item | Relationship to Task 2.2 | Target Resolution | Tag |
| :--- | :--- | :--- | :--- | :--- |
| **`TU-OQ-07`** | **Notes vs. Summaries UX Distinction** | Information architecture & component labeling beyond typography/spacing rules. | Later **Phase 2** UX tasks | `Open Question` |
| **`TU-OQ-09`** | **Hindi Output Terminology Style** (everyday academic + English terms vs. formal Hindi toggle) | Copy tone, inline English term spacing inside Hindi lines, language toggle UX. | Later **Phase 2** / V1–V2 | `Open Question` |
| **`OQ-10` / `MVP-UNR-08`** | **Full Day-One Hindi UI Chrome Localization** | Button/tab width flexibility prepared via generous line-height & non-clipped sizing; decision itself remains open. | **Phase 2** Frontend/UX Plan | `Open Question` |
| **`OQ-10`** *(Font pairing part)* | **Final Open-Source Latin + Devanagari Font Selection** | Proposed candidates (`Inter`/`Noto Sans` + `Noto Sans Devanagari` + `JetBrains Mono`) ready to test in Phases 3 & 11. | Approve baseline in Task 2.2 → Verify **Phases 3 & 11** | `Proposed` / `Open Question` |
| **`MVP-UNR-14`** | **Light, Dark & High-Contrast Palette Token Variants** | Concrete hex tokens & verified contrast matrix defined in Section 4 — ready to lock as Task 2.2 baseline upon approval. | Resolve baseline upon Task 2.2 Approval | `Proposed` *(pending approval)* |
| **`OQ-06` / `MVP-UNR-13`** | **PDF Export Engine & 9-Format Visual Diagram Combo** | Print-safe Light token parity defined in Sec. 6.3; engine choice remains open (`SPK-01`). | **Phase 2 / 6** | `Open Question` |
| **`TU-OQ-06` / `TU-OQ-10`** | **Minor Readability & Segment Behavior Validation** | Adjustable text-size & relaxed School profile remain unvalidated hypotheses. | Research / Legal Review | `Open Question` |

### 7.2 Explicitly Deferred from Task 2.2

| Item | Target Task / Phase | Tag |
| :--- | :--- | :--- |
| Executable CSS custom properties, Tailwind v4/v3 theme config, JSON design-token exports, font package installation & exact pins | **Phase 3** (`Project Foundation & Frontend`) | `Deferred` |
| Component library specs, screen wireframes, layouts, interactive prototypes, SVG logo/icon assets | Later **Phase 2** (**Tasks 2.3–2.11**) / **Phase 3** | `Deferred` |
| Rendered browser contrast audits (`@axe-core/playwright`), live `200%`/`400%` zoom testing, OS `forced-colors` checks, and Devanagari+LaTeX PDF export rendering tests | **Phases 3–12** | `Deferred` |

### 7.3 Task 2.2 Acceptance Criteria (Pass/Fail Review Checklist)

| Check ID | Acceptance Criterion | Status |
| :--- | :--- | :---: |
| **`DS-AC-01`** | Proposes open-source Latin + Devanagari + monospace + math typography pairing, full type scale (`display`–`code`), generous Devanagari/LaTeX line heights, anti-clipping/tracking guardrails, and adjustable text-size tiers (`MVP-038`). | **Pass** |
| **`DS-AC-02`** | Defines `4px`/`8px` spacing scale, component padding tiers, max 2-level card-nesting limit, column grid/container widths, border radius scale, and border-first elevation rules across Light/Dark/High-Contrast modes. | **Pass** |
| **`DS-AC-03`** | Preserves exact approved core palette hexes (`#F3EDDA`, `#171717`, `#F25623`, `#4D4D4D`), defines named semantic token tables across **Light**, **Dark**, **Light HC**, and **Dark HC** modes (incl. darkened Light accent **`#AD320B`**, Dark accent text/focus **`#FF7E52`**, and lightened Dark secondary neutral **`#C8C1AE`**), and **mathematically verifies** every key contrast pair against WCAG 2.1 AA/AAA. | **Pass** |
| **`DS-AC-04`** | Reaffirms mandatory non-color cues (`WCAG 1.4.1`), strict `verified_pyq` / `ai_generated` / `student_created` styling separation, and Private Individual AI vs. Shared Group AI context mapping. | **Pass** |
| **`DS-AC-05`** | Defines mobile-first responsive breakpoints (`bp.xs`–`bp.2xl`), `320px` reflow expectation, `44×44px` minimum touch targets, profile/workflow density rules, calm reduced-motion rules, focus-ring visibility, and Light-safe print/PDF parity. | **Pass** |
| **`DS-AC-06`** | Preserves all unresolved open questions (`TU-OQ-07`, `TU-OQ-09`, `OQ-10`, `MVP-UNR-08`, `OQ-06`/`MVP-UNR-13`, `TU-OQ-06`/`10`) verbatim without silently locking unverified answers. | **Pass** |
| **`DS-AC-07`** | Contains **zero** CSS/Tailwind/JSON/SVG/React/wireframe code; modifies **zero** earlier specs or tracking documents; executes **zero** Git write actions. | **Pass** |
| **`DS-AC-08`** | **User Review & Approval:** Formally reviewed and approved by Aditya Kumar Singh before updating tracking docs and starting Task 2.3. | **Pass (Approved 2026-12-22)** |
