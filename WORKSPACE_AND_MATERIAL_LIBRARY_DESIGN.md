# Workspace & Material Library Design: Gyaani (ज्ञानी)

**Tagline:** *Learn Smarter. Remember Better.*

---

## 1. Document Metadata, Purpose, Scope Boundaries & Taxonomy

| Attribute | Value |
| :--- | :--- |
| **Product Name** | Gyaani (ज्ञानी) |
| **Document Title** | Learning Workspace, Material Library, Upload/Ingestion & Editable Study-Kit Design — Phase 2, Task 2.7 |
| **Roadmap Phase** | Phase 2: UI/UX & Design System (14-Phase Project Roadmap) |
| **Version** | `v0.1.0` — Approved — Awaiting Git Commit/Push |
| **Status** | Approved — Awaiting Git Commit/Push (not yet Completed) |
| **Last Updated** | 2026-12-23 |
| **Upstream Baseline** | Phase 1 Completed (`daa3ea8`, closure `1d27d42`); Task 2.1 (`0739a00`, closure `9db06eb`); Task 2.2 (`731fc46`, closure `41013ad`); Task 2.3 (`49c31e7`, closure `a896b1b`); Task 2.4 (`72c17f0`, closure `8def64a`); Task 2.5 (`1f1d580`, closure `06111e0`); Task 2.6 (`DASHBOARD_AND_NAVIGATION_DESIGN.md` `v0.1.0`, `3392a98`, closure `2d5b2dd`) |
| **Next Sequential Tasks** | Phase 2, Tasks 2.8–2.10 — Ask AI/Doubt Solver, Quiz/Question Bank/Exam Simulation, Revision/Planner/Settings *(Not Started)* |

### 1.1 Document Purpose

This specification defines the **desktop and mobile wireframes, interaction flows, permission/privacy indicators, destructive-action rules, state matrices, semantic token mapping, reusable component mapping, and accessibility rules** for Gyaani's core learning workspace:
1. **Workspaces & Material Library** (`/workspaces` — nested folders, search/filter/sort, RBAC, and `"Deleted User"` attribution)
2. **Upload & Ingestion Modal / Drawer** (`.pdf`, `.pptx`, `.docx`, notes, OCR/HWR, max 1 YouTube URL/chat, audio/video rejection, mandatory per-upload original-file retention choice)
3. **Learning Workspace / Material Reader & Editable Study-Kit View** (`/workspaces/:id/materials/:materialId` — split-pane desktop / tabbed mobile, Study Kit tabs, 5 teaching modes, 9 visual formats, validated `chunk_id` citations, low-confidence OCR banner, editable content, lightweight Version History drawer, and Individual vs. Group AI indicator)

It plugs directly inside the **Task 2.6 persistent Global App Navigation Shell** (`DASHBOARD_AND_NAVIGATION_DESIGN.md` `v0.1.0`) without duplicating shell design.

### 1.2 Explicit Scope Boundaries & Disclaimers

> [!WARNING]
> **Documentation-Only Workspace Spec — Not Code, Assets, or Locked Parsing Libraries:**
> 1. **No Implementation Code:** Contains **no** React/TSX, HTML, CSS, Tailwind configuration, JSON token exports, or TipTap/Yjs/CRDT code (implementation belongs in **Phase 3**).
> 2. **No Generated Visual Assets:** Contains **no** SVG icons, diagram images, or PDF previews. Layouts use ASCII structural wireframes only.
> 3. **No Locked Parser, OCR, HWR, or Diagram Libraries:** `PyMuPDF` (AGPLv3) vs. BSD `pypdf`, OCR/HWR vendors, YouTube transcript library (`OQ-04`), CRDT/OT library (`MVP-UNR-06`), and PDF/9-format diagram engines (`OQ-06`/`MVP-UNR-13`) remain unresolved upstream.
> 4. **No Silent Resolution of Open Questions:** Unresolved items (`TU-OQ-07`, `TU-OQ-09`, `OQ-10`/`MVP-UNR-08`, `OQ-13`/`MVP-UNR-04`, `AI-OQ-02`, `MVP-UNR-05`, `OQ-06`/`MVP-UNR-13`, `TU-OQ-10`) are preserved verbatim in Section 8.
> 5. **Not Accessibility or Security Certification:** Contrast, keyboard, RBAC, and deletion-isolation rules reflect approved Phase 1 & Tasks 2.2–2.3 contracts; live verification happens in **Phases 3–12**.

### 1.3 Decision Classification Taxonomy

| Tag | Meaning |
| :--- | :--- |
| **`Approved`** | Schema, RBAC, privacy, deletion-isolation, teaching-mode, visual-format, or accessibility requirement finalized in Phase 1 or Tasks 2.1–2.6. |
| **`Proposed`** | Recommended workspace layout, split-pane behavior, modal flow, or draft copy awaiting Task 2.7 approval. |
| **`Open Question`** | Unresolved UX, localization, file-format, threshold, or library decision preserved verbatim without invented answers. |
| **`Deferred`** | Assigned to Tasks 2.8–2.10, Phase 3 assets/code, Phase 6 ingestion backend, or Phases 3–12 live QA. |
| **`Assumption`** | Unvalidated premise about folder depth, library scan habits, or cohort study-kit usage (`TU-OQ-10`). |

---

## 2. Workspaces & Material Library (`/workspaces`)

*(Renders directly inside the Task 2.6 persistent Global App Navigation Shell — sidebar highlights **`Workspaces & Folders`** with left accent bar + bold label + pill.)*

### 2.1 Desktop Wireframe (`>= bp.lg`, 12-Col Grid Inside Main Area)

```text
+-----------------------------------------------------------------------------+
| Workspaces / [Personal: Physics Sem 2 v]        [+ New Folder] [+ Upload]   |
| Badge: [Lock] Private Individual AI • Role: Owner  (or [Group] Shared •     |
|        Personal memory off • Role: Editor • Comments: On)      [Share*]     |
+---------------------+-------------------------------------------------------+
| FOLDER TREE (3 col) | SEARCH, FILTER & SORT BAR (9 col)                     |
| (MVP-050 nested)    | [Search this workspace...] [Type v] [Sort: Recent v]  |
|                     | Filter chips: [All] [PDF] [PPTX] [DOCX] [Notes]       |
| v All Materials     |               [OCR/HWR] [YT]       View: [Grid|List]  |
|   v Optics          |-------------------------------------------------------|
|     > Reflection    |  +--------------------+  +--------------------+       |
|     • Refraction    |  | [PDF] Optics Ch. 2 |  | [PPTX] Lecture 07  |       |
|   > Thermodynamics |  | Kit Ready • v3     |  | Generating... (job)|       |
|   • Exam Notes      |  | Ed: Deleted User   |  | Original: Deleted  |       |
|                     |  | [Open]   [...]     |  | [Status]  [...]    |       |
| [+ New Workspace]   |  +--------------------+  +--------------------+       |
|                     |  +--------------------+  +--------------------+       |
| Workspace Types:    |  | [IMG] Lab Notes    |  | [YT] Gauss Law Vid |       |
| • Personal (Private)|  | [!] Low OCR conf.  |  | Transcript linked  |       |
| • Shared Group      |  | [Review] [...]     |  | [Open]    [...]    |       |
|                     |  +--------------------+  +--------------------+       |
|                     |                                                       |
|                     |  Showing 4 of 18 materials  [Prev] [1] [2] [Next]     |
+---------------------+-------------------------------------------------------+
* [Share] / member-management control visible to Owner only (shared workspace
  invite mechanics & member caps remain Open Question under MVP-UNR-05).
```

### 2.2 Mobile Wireframe (`bp.xs`, `320px–639px`, Single-Column Stack)

```text
+-----------------------------------+
| Workspaces / Physics Sem 2        |
| [Switch WS v] [Folders Drawer]    | <- Nested folder tree opens in Left
| [Lock] Private • Owner            |    Bottom Sheet / Slide-Over Drawer
| [+ Upload Material]  [+ Folder]   |
|-----------------------------------|
| [Search workspace...]             |
| [Filters (2) v] [Sort v] [List]   |
|-----------------------------------|
| +-------------------------------+ |
| | [PDF] Optics Ch. 2       [...] | |
| | Kit Ready • v3 • p. 1–24      | |
| +-------------------------------+ |
| +-------------------------------+ |
| | [IMG] Lab Notes          [...] | |
| | [!] Low OCR conf. — Review    | |
| +-------------------------------+ |
| +-------------------------------+ |
| | [YT] Gauss Law Video     [...] | |
| | Transcript linked             | |
| +-------------------------------+ |
| Showing 3 of 18  [ Load More ]    |
+-----------------------------------+
```

### 2.3 Library Controls, RBAC, Attribution & Deletion Rules

| Feature | Specification & Visual Rules | Requirement / Schema Link | Tag |
| :--- | :--- | :--- | :--- |
| **Multi-Workspace Switcher** | Distinguishes **Personal Workspaces** (`[Lock] Private`) from **Shared Group Workspaces** (`[Group] Shared`), organized by subject, semester, course, or exam. Supports create, rename, move, and delete subject to role checks. | `MVP-012`, `013`, `050`; `WORKSPACE` | `Approved` |
| **Nested Folder Tree** | Arbitrary-depth tree (`parent_folder_id`) with expand/collapse chevrons, keyboard arrow traversal, `New Subfolder`, `Rename`, `Move`, and `Delete` in overflow menu (`...`). Opens in Drawer/Bottom Sheet on `< bp.lg`. | `MVP-050`; `FOLDER` | `Approved` |
| **Search, Filter & Sort** | Scoped text search (plus Task 2.6 global `Ctrl+K` link), type chips (`PDF`, `PPTX`, `DOCX`, `Notes`, `OCR/HWR`, `YT`), sort (`Recent`, `Name`, `Type`, `Status`), and **`Grid | List`** toggle. Explicit **Pagination / *Load More*** (`"Showing 4 of 18"` — no trap infinite scroll). | `MVP-051`, Task 2.3 Sec. 3.3 | `Approved` *(search)* / `Proposed` *(UI)* |
| **Permission & Privacy Badges** | Header & card badges show active **Role** (`Owner`, `Editor`, `Viewer`), independent **`can_comment`** flag (`Comments: On/Off` — **never** depicted as a role!), and **AI Context Pill** (`Private Individual AI — Only you` vs. `Shared Group AI — Personal memory off`). `Viewer` sees upload/edit/delete/Group-AI-start controls hidden or clearly disabled with read-only tooltip. | `MVP-014`, `016`–`018`, `MEM-004`; `WORKSPACE_MEMBER` | `Approved` |
| **`"Deleted User"` Attribution** | On shared-workspace cards, folders, and version history where `created_by_user_id` or `edited_by_user_id` is `NULL` after physical account deletion (`ON DELETE SET NULL`), display plain neutral **`"Deleted User"`** label (never raw null/broken avatar/email). | Task 1.6 (`DB` Sec. 8.3); `DEC` Sec. 8 | `Approved` |
| **Original-File Retention Badge** | Subtle metadata chip shows **`Original saved`** vs. **`Original deleted post-extraction`** (`retain_original = false`), helping students know whether the raw binary is still downloadable via short-lived signed URL. | `PDR-002`, `003`; `SOURCE_ASSET` | `Approved` |
| **Destructive Delete Safeguard** | Overflow menu distinguishes **(a) *Delete Generated Material*** vs. **(b) *Delete Original File*** vs. **(c) *Delete Folder/Workspace*** (`Owner` only). **Confirmation Dialog explicitly states:** *"Deleting this generated material removes its notes, version history, and citations—it does **not** delete a separately retained original file, shared source chunks used by other materials, or unrelated workspace content."* Secondary **`Cancel`** receives default focus. | **`MVP-041`**; `DB` Sec. 8.2; Task 2.3 Sec. 3.2 | `Approved` |

*(Owner-only Share/Member Management modal handles role assignment `Editor`/`Viewer` + independent `can_comment` toggle; exact invite link mechanics, member caps, and moderation tooling remain **`Open Question` `MVP-UNR-05`**.)*

---

## 3. Upload & Ingestion Modal / Drawer (`+ Upload Material`)

*(Triggered from Dashboard Quick Action, Library `+ Upload`, or Workspace empty state. Renders as centered **Modal** on `>= bp.md` (`max-w 640px–720px`) and full-height **Bottom Sheet / Drawer** on `< bp.md`.)*

### 3.1 Desktop & Mobile ASCII Wireframe

```text
+-----------------------------------------------------------------------+
|  Add learning material to "Physics Sem 2"                         [X] |
|  Destination folder: [ Optics / Refraction v ]                        |
|-----------------------------------------------------------------------|
|  Tabs: [ Upload Files ]  [ Paste Notes ]  [ YouTube Link (max 1) ]    |
|-----------------------------------------------------------------------|
|  + - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - +  |
|  |                    [Upload Cloud Icon]                          |  |
|  |     Drop files here or [ Browse files ]                         |  |
|  |     Supported: .pdf, .pptx, .docx, note/scan images (OCR/HWR)*  |  |
|  |     Not supported: Audio/video files (.mp3, .mp4, .wav, .mov)   |  |
|  + - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - +  |
|  (*Legacy .ppt/.doc & .txt/.md status open — OQ-13 / MVP-UNR-04)      |
|                                                                       |
|  SELECTED QUEUE (2 items)                                             |
|  • Optics_Ch2.pdf (3.2 MB)  [Ready]                            [Remove]|
|  • Lecture_clip.mp4  [X Rejected — Audio/video uploads aren't          |
|                       supported on Day One. Paste a YouTube link       |
|                       with accessible captions instead.]       [Remove]|
|                                                                       |
|  [Optional YouTube Tab]: URL [ https://youtube.com/watch?v=...      ] |
|  Note: Max 1 YouTube link per chat (combinable with uploaded docs).   |
|  Only works when an accessible transcript is available.                 |
|                                                                       |
|  -------------------------------------------------------------------  |
|  ORIGINAL-FILE RETENTION (Required choice before upload — PDR-002)    |
|  (o) Delete original file automatically after text extraction         |
|      (keeps extracted text & generated study kit; saves storage)      |
|  ( ) Keep original file privately so I can download/view it later     |
|                                                                       |
|  Study output language: [ English | Hindi (हिन्दी) ]                  |
|  [Info] Fair-use limits apply to keep Gyaani free (caps: MVP-UNR-15). |
|                                                                       |
|  [ Cancel ]                                [ Upload & Generate -> ]   |
+-----------------------------------------------------------------------+
```

### 3.2 Ingestion Validation, Error & Recovery State Matrix

| Input / Error Scenario | Required UX & Copy Direction *(Draft)* | Tag |
| :--- | :--- | :--- |
| **Supported Multi-Doc Batch** | Accepts multiple `.pdf`, `.pptx`, `.docx`, and OCR/HWR image files together in one batch (`MVP-004`–`006`); each chip shows file size, scan flag (`OCR/HWR` if image/scanned), and individual `Remove` button (`44px` hit target). | `Approved` |
| **Paste Notes Tab** | Auto-grow textarea (`type.body`) with subtle `tabular-nums` character count and `state.warning` near limit; submits identically to document sources (`asset_kind = 'pasted_text'`). | `Approved` (`MVP-004`) |
| **YouTube Link Tab (Max 1/Chat)** | Validates YouTube URL format (and SSRF-blocked non-YouTube domains server-side per `THR-EXT-03`). Explicitly displays **"Max 1 YouTube link per chat — combinable with uploaded documents."** Never promises universal transcript availability. | `Approved` (`MVP-007`) / `Open Question` (`OQ-04`) |
| **Unsupported Audio / Video File** | Immediate client- **and** server-side rejection (`MVP-008`, `FR-006`) using `state.error` inline row: *"Audio and video uploads (.mp3, .mp4, .wav, .mov) aren't supported on Day One. Try pasting a YouTube link with accessible captions instead."* Blocks submit until removed. | `Approved` (`MVP-008`) |
| **Unavailable / Disabled YouTube Transcript** | Non-fatal `state.warning` / `state.error` recovery card: *"This video has no accessible transcript. You can still upload slides/notes or try another video link."* Preserves any other valid docs in the batch! | `Approved` (`MVP-007`, `FR-008`) |
| **Encrypted / Corrupt / Oversized File** | Per-file `state.error` message stating exact reason (*"This PDF is password-protected"*, *"File couldn't be read — may be corrupted"*, *"Exceeds fair-use file limit"* — numeric caps open under `OQ-09`/`MVP-UNR-15`) with `Remove` / `Replace` actions and zero orphan records. | `Approved` (`FR-007`, `008`, `THR-FILE-02`) |
| **Mandatory Retention Choice** | Radio pair **never hidden** in buried settings (`PDR-002`, `MVP-041`): student chooses **Delete original after extraction** (`retain_original = false`) vs. **Keep original privately** (`retain_original = true`). Explains plainly that generated kits and extracted text remain usable either way. | `Approved` (`PDR-002`, `MVP-041`) |
| **Legacy `.ppt`/`.doc` & `.txt`/`.md`** | If submitted before resolution, show calm unsupported-format hint referencing **`OQ-13` / `MVP-UNR-04`** (suggest converting `.ppt`/`.doc` to `.pptx`/`.docx` or pasting text). | `Open Question` (`OQ-13`/`MVP-UNR-04`) |
| **Submit Response (`202 Accepted`)** | Closes modal (or shifts to Library/Workspace) with polite `role="status"` toast and displays live **Processing Job Tracker** (Section 5.2) linked to `/api/v1/jobs/{job_id}`. | `Approved` (`COMM` Sec. 4.2, 8) |

---

## 4. Learning Workspace / Material Reader & Study Kit View (`/workspaces/:id/materials/:materialId`)

*(Core study surface inside Task 2.6 persistent shell — `Sidebar` may auto-collapse to Icon Rail on `bp.lg` `1024px–1279px` so split-pane reading stays spacious!)*

### 4.1 Desktop Split-Pane Wireframe (`>= bp.lg`, Resizable/Collapsible Divider)

```text
+-----------------------------------------------------------------------------+
| <- Optics / Optics Ch. 2  [Lock] Private Individual AI* [Export PDF] [Hist.]|
| Teaching Mode: [Explain] [Deep Learning] [Socratic] [Exam] [Quick Rev.]     |
| (*In shared workspace: [Group] Shared Group AI — Personal memory off)       |
+-------------------------------+||+------------------------------------------+
| SOURCE VIEWER (Collapsible)   ||| STUDY KIT PANE (Editable • v3 • Auto/Save)|
| [Hide Source] [p. 14 / 24 v]  ||| Tabs: [Summaries][Notes*][Key Concepts]   |
| [Source: Optics_Ch2.pdf]      |||       [Formulas][Definitions][Visuals]    |
| (or "Original deleted post-   |||------------------------------------------|
|  extraction — showing saved   ||| [Edit]  [Add Note]  [Output: EN | HI v]   |
|  extracted text chunks")      |||  Last edited: 2m ago by Deleted User      |
|                               |||------------------------------------------|
| +---------------------------+ ||| + - - - - - - - - - - - - - - - - - - - + |
| | Highlighted chunk p. 14:  | ||| | [!] Low OCR confidence on 2 lines.    | |
| | "Snell's law relates the  | ||| | Review before relying on formulas.    | |
| |  angles of incidence and  | ||| | [ Edit extracted text ]  (AI-OQ-02)   | |
| |  refraction: n1 sin θ1 =  | ||| + - - - - - - - - - - - - - - - - - - - + |
| |  n2 sin θ2."              | |||                                           |
| |                           | ||| Topic 2.1 — Refraction at Plane Surfaces  |
| | (If YouTube: transcript   | ||| Snell's law describes bending of light:   |
| |  panel w/ 08:42 anchors)  | |||   n1 sin θ1 = n2 sin θ2   [p. 14]         |
| +---------------------------+ ||| *(Click [p.14] -> Source Snippet Popover) |
|                               |||                                           |
|                               ||| +---------------------------------------+ |
|                               ||| | VISUAL CONTAINER (1 of 9 formats)     | |
|                               ||| | Flowchart: Ray Path  [-] 100% [+] [FS]| |
|                               ||| | [Legend: solid/dashed + shapes]       | |
|                               ||| | Alt text / structured summary [v]     | |
|                               ||| +---------------------------------------+ |
+-------------------------------+||+------------------------------------------+
*(Draggable vertical splitter || supports keyboard Left/Right arrows +
  Home/End + aria-valuenow; "Hide Source" expands Study Kit to 100% width.)*
```

### 4.2 Mobile Tabbed / Stacked Wireframe (`bp.xs`, `320px–639px`)

```text
+-----------------------------------+
| <- Optics Ch. 2  [Hist.] [PDF]    |
| [Lock] Private Individual AI      |
| [ Mode: Explain v ] (Bottom Sheet)|
|-----------------------------------|
| View: [ Study Kit* | Source ]     |  <- Switches cleanly instead of cramped
|-----------------------------------|     side-by-side split on < bp.lg!
| Tabs: [Summaries][Notes*][More v] |  <- Scrollable/menu; zero clipping
|-----------------------------------|
| [!] Low OCR conf. [Edit text]     |
|                                   |
| Topic 2.1 — Refraction            |
| n1 sin θ1 = n2 sin θ2  [p. 14]    |  <- Tapping [p.14] opens Bottom Sheet
|                                   |     excerpt preview + "Jump to Source"
| +-------------------------------+ |
| | Flowchart [Zoom] [Scroll <->] | |  <- Self-contained scroll wrapper!
| | Legend + Alt text [v]         | |     (zero whole-page overflow)
| +-------------------------------+ |
|                                   |
| [ Edit ]       [ Open Ask AI -> ] |
+-----------------------------------+
```

### 4.3 Study Kit & Workspace Feature Rules

| Capability | Specification & Honesty Rules | Requirement / Open Item | Tag |
| :--- | :--- | :--- | :--- |
| **Study Kit Tabs** | **`Summaries`**, **`Notes`**, **`Key Concepts`**, **`Formulas`** (LaTeX/KaTeX — neutral *"No formulas were found in this document"* empty state per `FR-013`, never fabricated equations!), **`Definitions`**, plus **`Visuals`** (9 formats). *Wording stays neutral without resolving how **Notes** vs. **Summaries** differentiate pedagogically.* | `FR-010`–`013`; **`TU-OQ-07`** *(Open)* | `Approved` *(outputs)* / `Open Question` *(`TU-OQ-07`)* |
| **5 Teaching-Mode Selector** | Instant switch across **Explain**, **Deep Learning**, **Socratic**, **Exam**, and **Quick Revision** (`>= bp.md` horizontal pill bar; `< bp.md` Bottom Sheet). Same minimal palette — differentiated via icon + label + reading structure cue. | `MVP-002`; Task 2.3 Sec. 4.4 | `Approved` |
| **9 Visual-Format Container** | Wraps **flowcharts, concept maps, mind maps, educational diagrams, timelines, process illustrations, step-by-step visual explanations, charts/graphs, and labeled diagrams**. Theme-aware, color-blind-safe (line styles + marker/node shapes + direct labels), self-contained pan/zoom/scroll box, fullscreen toggle, and expandable screen-reader alt description. | `MVP-036`, `038`; **`OQ-06`/`MVP-UNR-13`** *(Open)* | `Approved` *(formats)* / `Open Question` *(`MVP-UNR-13`)* |
| **Inline `chunk_id` Citation Chips** | Compact buttons (`p. 14`, `Slide 6`, `08:42`, `Note §2`) mapped **only** to backend-validated `chunk_id`s (`AIR-002`, `MVP-009`). Clicking opens **Popover** (`>= bp.md`) or **Bottom Sheet** (`< bp.md`) with excerpt, document title, subtle monospace `chunk_id`, and **`Jump to Source`** action. Displays `"Source removed"` if `source_unavailable = true`. | `MVP-009`, `AIR-002`; `SOURCE_CITATION` | `Approved` |
| **Low-Confidence OCR/HWR Banner** | Dashed `state.uncertainty.*` callout with scan/warning icon surfacing regions where extraction confidence is low, paired with direct **`Edit extracted text`** CTA routing into editable content with version history. | `MVP-006`, `010`; **`AI-OQ-02`** *(Open)* | `Approved` *(UX)* / `Open Question` *(`AI-OQ-02`)* |
| **Direct Editing & Version History Drawer** | `Owner`/`Editor` can toggle **`Edit`** (rich Markdown/LaTeX editor; `Viewer` read-only). Saving increments `current_version_number` and records immutable `MATERIAL_VERSION` snapshot (`expected_version` optimistic check). **`Version History`** opens a right-hand **Slide-Over Drawer** (`max-w 400px–480px`): timestamped list w/ change origin (`AI-Generated`, `Edited`, `Restored`, `Collab checkpoint`), editor display name (or **`"Deleted User"`**), inline diff view, and **`Restore this version`** (creates a *new* restore version so history is never destroyed!). | `MVP-010`, `011`; `MATERIAL_VERSION`; `MVP-UNR-06` *(CRDT/OT Open)* | `Approved` |
| **Private vs. Shared AI Context Pill** | Persistent header pill inside workspace & panel distinguishing **`Private Individual AI — Only you can see this`** (memory toggleable) vs. **`Shared Group AI — Personal memory off`** (`MEM-004`, zero private score/memory leakage). | `MVP-017`, `018`, `MEM-004` | `Approved` |
| **Download PDF Revision Pack** | **`Export PDF`** button triggers unified async workflow (`POST /api/v1/pdf-exports` -> `202` Job Tracker -> short-lived signed download URL). Light-print-safe Devanagari + LaTeX output. | `MVP-037`, `COMM` Sec. 3.3; **`OQ-06`/`MVP-UNR-13`** | `Approved` *(flow)* / `Open Question` *(`MVP-UNR-13`)* |

*(Version History Slide-Over Drawer quick visual: right panel showing `[v3 — Current • Deleted User • 2m ago]`, `[v2 — You • Edited • Yesterday | Preview diff | Restore]`, `[v1 — AI-Generated • Original]` with `Escape` close & focus restore.)*

---

## 5. Key Workspace & Library States (ASCII & Matrix)

### 5.1 Empty Workspace State

```text
+-----------------------------------------------------------------------------+
|  [Minimal Folder/Book Icon]                                                 |
|                                                                             |
|  This workspace has no study materials yet                                  |
|  Upload PDFs, slides, Word docs, handwritten notes, or paste text + 1       |
|  YouTube link (with accessible captions) to build your first study kit.     |
|                                                                             |
|  [ + Upload material ]        [ Paste notes ]                               |
|                                                                             |
|  Supported: .pdf • .pptx • .docx • Notes • OCR/HWR • 1 YouTube URL/chat     |
|  Not supported: Audio/video file uploads (.mp3, .mp4, .wav)                 |
+-----------------------------------------------------------------------------+
```

### 5.2 Processing Job Tracker (Canonical `/api/v1/jobs/{job_id}` Lifecycle)

```text
+-----------------------------------------------------------------------------+
|  Optics_Ch2.pdf — Processing Study Kit                          [Cancel]    |
|  Status: [processing]   (Real % when known, else indeterminate bar)         |
|  [v] Queued -> [v] Extracting text -> [>] OCR/HWR scan -> [ ] Structuring   |
|                                       -> [ ] Generating kit -> [ ] Ready    |
+-----------------------------------------------------------------------------+
```

| Canonical State | Visual Badge & Cue (`WCAG 1.4.1`) | Allowed User Action |
| :--- | :--- | :--- |
| **`queued`** | Neutral pill + clock icon: *"Queued — waiting to start"* | `Cancel` |
| **`processing`** | `state.info.*` pill + sub-stage stepper + **real `%` or calm indeterminate bar** *(never fake percentage timers!)* | `Cancel` |
| **`completed`** | `state.success.*` + check icon: *"Ready"* | `Open Study Kit` |
| **`failed`** | `state.error.*` + cross icon + plain actionable reason (e.g., *encrypted PDF*, *no YouTube transcript*, *rate limit*) + subtle `request_id` | `Retry` *(when `retryable: true`)* / `Remove` |
| **`cancelled`** | `state.insufficient.*` neutral pill: *"Cancelled by you"* | `Remove` / `Upload again` |

### 5.3 Offline / Cached Reading State (`MVP-029`, `MVP-047`)

- Persistent `state.offline.*` banner: *"Offline — Cached study materials remain readable. Uploading, editing shared notes, AI generation, and PDF export require an internet connection."*
- Cached Study Kits & saved extracted chunks stay readable seamlessly across reloads; **`+ Upload`**, **`Edit`** (in shared workspaces), **`Ask AI`**, and **`Export PDF`** disable cleanly with explanatory tooltips (`MVP-047`). Exact browser storage/encryption stack remains open under **`MVP-UNR-11` / `SEC-OQ-02`**.

### 5.4 Unexpected Error State

- Inline `state.error.*` card preserving workspace shell and navigation: plain-language reason + **`Retry`** button + expandable monospace **`request_id`** (`type.code`) — **zero** stack traces or raw DB/provider payloads. Failed individual tab (e.g., Visuals) never blanks the whole Study Kit!

---

## 6. Token & Component Mapping Table

All mappings strictly use **Task 2.2 semantic tokens** (`DESIGN_SYSTEM_TOKENS_AND_RULES.md` `v0.1.0`) and **Task 2.3 reusable components** (`UI_COMPONENTS_AND_INTERACTION_PATTERNS.md` `v0.1.0`) — **zero duplicated raw hex tables** for guaranteed **Light**, **Dark**, **Light HC**, and **Dark HC** parity.

| Area / Element | Task 2.2 Semantic Tokens Used | Task 2.3 Reusable Components Used | Key Rules |
| :--- | :--- | :--- | :--- |
| **Library Header & RBAC / AI Context Pills** | `surface.canvas`, `surface.card`, `state.info.*` (Shared Group AI), `border.default`, `text.primary`, `text.secondary`, `accent.bg`, `type.h1`, `type.badge`, `radius.md`, `radius.full`, `space.2`–`space.6` | **Breadcrumbs**, **Select / Combobox** (workspace switcher), **AI Context Pill**, **Role & `can_comment` Badges**, **Buttons** (Primary `+ Upload`, Secondary `+ New Folder` / `Share`) | `Viewer` read-only enforcement; `can_comment` visually separate from role; Task 2.6 shell reused. |
| **Nested Folder Tree & Filter Bar** | `surface.card`, `surface.subtle` (active folder/chip), `border.subtle`, `border.default`, `accent.focus`, `type.body.sm`, `type.label`, `radius.md`, `space.1`–`space.4` | **Tree Navigation List** (`aria-expanded`), **Text Input** (search), **Select** (sort/type), **Segmented Control** (`Grid | List`), **Pagination / Load More**, **Mobile Drawer / Bottom Sheet** (folders `< bp.lg`) | Keyboard arrow traversal; explicit pagination counts; zero trap infinite scroll. |
| **Material Library Cards & Delete Modal** | `surface.card`, `surface.elevated`, `border.subtle` / `border.default` / `border.strong`, `state.uncertainty.*`, `state.error.*`, `text.primary`, `text.muted`, `type.h3`, `type.caption`, `type.badge`, `radius.lg`, `radius.xl`, `elevation.1`, `elevation.3` | **Study Card** (max 2-level nesting), **Overflow Menu**, **Confirmation Dialog** (destructive safeguard — `Cancel` default focus), **Processing Job Status Tracker** | `"Deleted User"` neutral label; explicit `MVP-041` non-cascade notice on delete modal; separate button/link targets. |
| **Upload & Ingestion Modal / Drawer** | `surface.elevated`, `surface.subtle` (dropzone well), `border.default` (dashed), `border.strong`, `state.error.*` (audio/video reject), `state.warning.*`, `state.info.*`, `type.body`, `type.label`, `type.caption`, `radius.lg`, `radius.xl`, `elevation.3`, `space.3`–`space.6` | **Modal Dialog** (`>= bp.md`) / **Mobile Bottom Sheet** (`< bp.md`), **Tabs**, **File Dropzone**, **Textarea** (paste notes), **Text Input** (YouTube URL), **Radio Group** (retain vs. delete original), **Inline Alert Banner**, **Buttons** | Audio/video `.mp3`/`.mp4`/`.wav` rejected inline; mandatory retention radio; max 1 YouTube URL/chat notice. |
| **Split-Pane Reader & Study Kit** | `surface.canvas`, `surface.card`, `surface.subtle`, `border.subtle`, `border.default`, `state.uncertainty.*` (dashed OCR caution), `type.body.lg` (`60–75ch` measure), `type.h2`–`type.h4`, `type.code` (`chunk_id`), `radius.sm`–`radius.lg`, `space.2`–`space.8` | **Tabs** (Study Kit sections + mobile `Study Kit | Source`), **Teaching Mode Selector**, **Visual Format Container** (9 formats), **Source Citation Chips + Popover/Bottom Sheet**, **Low-Confidence Banner**, **Buttons** (`Edit`, `Export PDF`, `History`) | Self-contained visual scroll/zoom; LaTeX preserved across `EN`/`HI`; `FR-013` empty formula state. |
| **Version History Slide-Over Drawer** | `surface.elevated`, `surface.subtle` (selected version), `border.strong`, `text.primary`, `text.secondary`, `type.h3`, `type.body.sm`, `type.caption`, `elevation.3`, `space.3`–`space.5` | **Slide-Over Drawer**, **Provenance/Origin Badges** (`AI-Generated`, `Edited`, `Restored`), **Buttons** (`Preview diff`, `Restore`, close `×`) | Focus trap + `Escape` close + restore focus; `"Deleted User"` attribution; non-destructive restore. |
| **States (Empty / Job / Offline / Error)** | `surface.card`, `state.info.*`, `state.success.*`, `state.error.*`, `state.insufficient.*`, `state.offline.*`, `type.h3`, `type.body`, `type.code` (`request_id`), `radius.md`–`radius.lg`, `space.3`–`space.8` | **Empty State**, **Processing Job Status Tracker**, **Inline Alert Banners**, **Buttons** (`Retry`, `Cancel`) | Real `%` or indeterminate bar only; partial failures stay scoped to affected card/tab. |

---

## 7. Responsive, Accessibility & Theme-Parity Rules

### 7.1 Mobile-First Breakpoint Matrix (`bp.xs`–`bp.2xl`)

| Breakpoint Token | Viewport Width | `/workspaces` Library | Upload Modal | Study Kit Split-Pane Reader |
| :--- | :---: | :--- | :--- | :--- |
| **`bp.xs`** *(base)* | `< 640px` (`320px–639px`) | 1-col list/cards; Folder Tree in Bottom Sheet/Drawer; `Load More` button | Full-height Bottom Sheet; stacked buttons & radio options | Single-pane `Study Kit | Source` toggle; Mode Selector Bottom Sheet; Citation Bottom Sheet |
| **`bp.sm`** | `640px–767px` | 1–2 col cards; Folder Tree in Drawer | Bottom Sheet / full-width Modal | Single-pane toggle; horizontal Study Kit tabs w/ scroll |
| **`bp.md`** | `768px–1023px` | 2-col cards; collapsible Folder rail or Drawer | Centered Modal (`max-w 640px`) | Stacked or tabbed split-pane; horizontal Teaching Mode bar |
| **`bp.lg`** | `1024px–1279px` | 3-col Folder Tree + 9-col 2-col Grid/List *(Task 2.6 rail collapsed optional)* | Centered Modal (`max-w 680px`) | Side-by-side split-pane (collapsible Source Viewer + Study Kit) |
| **`bp.xl`–`bp.2xl`** | `>= 1280px` (`1440px` max) | 3-col Folder Tree + 9-col 3-col Grid or roomy List | Centered Modal (`max-w 720px`) | Spacious split-pane w/ resizable divider + right Version History Drawer overlay |

### 7.2 Reflow, Zoom & Touch Targets

- **`320px` Reflow & `400%` Zoom (`WCAG 2.1 1.4.10`):** Zero page-level horizontal scrolling. Complex **9-format visual diagrams**, wide **LaTeX equations**, and **code/diff blocks** scroll strictly inside their own bordered container with keyboard-focusable scroll wrappers.
- **Minimum Touch Targets (`44×44px`):** Every folder node toggle, filter chip, card menu `...`, citation tap hit area, Upload dropzone Browse/Remove/radio, Teaching Mode pill, Visual zoom control, tab, and Version History Restore button maintains **`>= 44×44px`** touch target (`>= 24px` visual citation height w/ expanded tap padding) with **`>= 8px` (`space.2`)** gap.

### 7.3 Keyboard Navigation, Focus & ARIA Contracts

- **Folder Tree (`role="tree"` / `treeitem`):** `ArrowDown`/`ArrowUp` moves between visible nodes; `ArrowRight` expands / enters child; `ArrowLeft` collapses / jumps to parent; `Home`/`End` jumps first/last; `Enter`/`Space` selects folder.
- **Split-Pane Resizable Divider (`role="separator"`):** `tabindex="0"`, `aria-orientation="vertical"`, `aria-valuenow`/`min`/`max`; `ArrowLeft`/`ArrowRight` adjusts pane width smoothly; `Enter`/`Space` toggles Source Viewer collapse.
- **Tabs & Teaching Mode Selector:** `ArrowLeft`/`ArrowRight`, `Home`/`End`, roving `tabindex`, `aria-selected`, `aria-controls`; generous vertical padding so Devanagari *matras* never clip active underlines.
- **Upload Modal, Delete Confirm Dialog, Citation Popover & Version Drawer:** Focus trapped (modal/drawer), `Escape` closes, focus restored cleanly to exact trigger. Destructive delete dialog places **default focus on `Cancel`**.
- **Live Regions (`aria-live`):** `role="status"` (`polite`) for file added/removed, job stage updates, save/restore confirmation, PDF export ready; `role="alert"` (`assertive`) for audio/video rejection, upload validation summary, or failed save/network error.

### 7.4 Motion, Four-Theme Parity & Bilingual Expansion

- **Calm Motion & `prefers-reduced-motion: reduce`:** Subtle `120ms–200ms` transitions for drawer/modal/popover; instant swaps or `<= 80ms` fades under `prefers-reduced-motion: reduce`. Indeterminate job bar avoids frantic strobe speed.
- **Four-Theme Parity (`Light`, `Dark`, `Light HC`, `Dark HC`):** Inherit Task 2.2 semantic tokens exclusively — solid `2px` borders and double `:focus-visible` rings in HC; crisp color-blind-safe diagram strokes/shapes; zero invisible dark-mode text inside Light-print PDF exports.
- **Bilingual Expansion Tolerance (`EN` / `HI`):** Folder names, material titles, tabs, badges, dropzone hints, and modal buttons accommodate ~25–40% longer Hindi strings and Devanagari *matras* without fixed-height `overflow: hidden` clipping, negative letter-spacing, or `text-transform: uppercase`.

---

## 8. Carried-Forward Open Questions, Deferred Items & Acceptance Criteria

### 8.1 Open Questions Preserved Intact (Zero Invented Answers)

| ID | Open Question / Unresolved Item | Workspace & Library Impact | Target Resolution | Tag |
| :--- | :--- | :--- | :--- | :--- |
| **`TU-OQ-07`** | **Notes vs. Summaries UX Distinction** | Both tabs appear neutrally in the Study Kit reader without locking final pedagogical differentiation or merging them. | UX Research / **Phase 2** follow-up | `Open Question` |
| **`TU-OQ-09`** | **Hindi Output Terminology Style** (everyday academic Hindi + inline English terms vs. formal-Hindi toggle) | Output language selector (`EN`/`HI`) stays general without locking terminology sub-modes. | **Phase 2** / V1–V2 Research | `Open Question` |
| **`OQ-10` / `MVP-UNR-08`** | **Full Day-One Hindi UI Chrome Localization** | Folder/toolbar/tab strings allow bilingual expansion; UI-chrome decision itself remains open. | **Phase 2** Frontend/UX Plan | `Open Question` |
| **`OQ-13` / `MVP-UNR-04`** | **Legacy `.ppt`/`.doc` & Plain-Text `.txt`/`.md` Extensions** | Dropzone clearly mentions `.pdf`, `.pptx`, `.docx`, notes, OCR/HWR images; `.ppt`/`.doc` & `.txt`/`.md` stay explicitly open. | **Phase 6** Ingestion design | `Open Question` |
| **`AI-OQ-02`** | **Numeric `ocr_confidence` Low-Confidence Threshold** | Dashed `state.uncertainty.*` banner & `"Edit extracted text"` CTA designed; numeric cutoff remains open. | **Phases 6–7** | `Open Question` |
| **`MVP-UNR-05`** | **Workspace Sharing Limits, Invite Mechanics, Search Indexing & Moderation** | Owner-only Share trigger stubbed; member caps, invite token flow & moderation tools remain open. | **Phase 8** / Architecture | `Open Question` |
| **`OQ-06` / `MVP-UNR-13`** | **PDF Export Engine & 9-Format Visual Diagram Libraries** | Generic Visual Format Container & async Export PDF flow specified; libraries remain open (`SPK-01`). | **Phase 2 / Phase 6** | `Open Question` |
| **`TU-OQ-10`** | **Empirical Cohort Validation (V1–V3)** | Folder-depth, Grid/List, and default Study Kit tab assumptions remain unvalidated hypotheses. | V1–V3 User Research | `Open Question` |

#### Related Cross-Phase Open Items Referenced Without Invented Answers

- **`MVP-UNR-06`:** Real-time co-editing CRDT/OT library & WebSocket sync protocol (`TipTap`/`Yjs` candidate). **`Open Question`**
- **`OQ-04`:** YouTube transcript extraction library/API. **`Open Question`**
- **`OQ-09` / `MVP-UNR-15`:** Exact numeric file-size, page/slide, OCR/HWR, and daily generation fair-use caps. **`Open Question`**
- **`MVP-UNR-11` / `SEC-OQ-02`:** Offline IndexedDB wrapper & optional encryption model. **`Open Question`**
- **`OQ-14` / `MVP-UNR-09`:** Material deletion impact on aggregate historical analytics. **`Open Question`**

### 8.2 Explicitly Deferred from Task 2.7

| Item | Target Task / Phase | Tag |
| :--- | :--- | :--- |
| Dedicated wireframes for **Ask AI / Doubt Solver**, **Quizzes / Question Bank / Exam Simulation**, **Revision Queue**, **Planner & Calendar**, **Saved History**, and **Settings / Memory Inspector** | **Phase 2, Tasks 2.8–2.10** | `Deferred` |
| SVG icons/wordmarks, React/TSX components, Tailwind/CSS, `TipTap`/`Yjs` collaborative editor wiring, KaTeX & diagram renderer packages | **Phase 3** (`Project Foundation & Frontend`) | `Deferred` |
| Backend multi-document/OCR/HWR/YouTube ingestion pipeline, parser sandboxing (`PyMuPDF` vs. `pypdf` license check), async PDF generation & signed URLs | **Phase 6** (`Document & YouTube Processing`) | `Deferred` |
| Live `@axe-core/playwright` audits, NVDA/VoiceOver screen-reader passes, `320px`/`400%` zoom QA, 4-theme screenshot diffing & bilingual PDF visual checks | **Phases 3–12** | `Deferred` |

### 8.3 Task 2.7 Acceptance Criteria (Pass/Fail Review Checklist)

| Check ID | Acceptance Criterion | Status |
| :--- | :--- | :---: |
| **`WL-AC-01`** | Documents metadata, verified upstream baselines (`daa3ea8`, `0739a00`, `731fc46`, `49c31e7`, `72c17f0`, `1f1d580`, `3392a98`/`2d5b2dd`), documentation-only/no-code/no-SVG/no-locked-library boundaries, and the 5-tag taxonomy (`Approved`, `Proposed`, `Open Question`, `Deferred`, `Assumption`). | **Pass** |
| **`WL-AC-02`** | Specifies desktop & mobile ASCII wireframes for **`/workspaces`** reusing the Task 2.6 shell: Personal vs. Shared Group switcher, nested folder tree (`MVP-050`), search/filter/sort (`PDF`/`PPTX`/`DOCX`/`Notes`/`OCR/HWR`/`YT`), `Grid | List`, explicit pagination, `Owner`/`Editor`/`Viewer` + separate `can_comment`, AI context pills, `"Deleted User"` attribution, and `MVP-041` non-cascade delete safeguard. | **Pass** |
| **`WL-AC-03`** | Specifies **Upload & Ingestion Modal/Drawer** wireframe & error matrix: `.pdf`/`.pptx`/`.docx`/notes/OCR/HWR dropzone, max **1 YouTube URL/chat** (accessible captions), explicit inline rejection of audio/video files (`.mp3`/`.mp4`/`.wav`, `MVP-008`), mandatory per-upload **retain vs. delete original** radio (`PDR-002`), unavailable YouTube transcript recovery, and encrypted/corrupt/oversized file errors. | **Pass** |
| **`WL-AC-04`** | Specifies **Material Reader & Editable Study-Kit View** (desktop split-pane + mobile tabbed/stacked): Summaries/Notes/Key Concepts/Formulas (LaTeX)/Definitions (`TU-OQ-07` neutral), **5 teaching modes**, **9 visual formats** (scroll/zoom, color-blind-safe legend, alt text), validated `chunk_id` citation chips + popover/bottom sheet, dashed Low-Confidence OCR/HWR banner (`AI-OQ-02` open), editable content + lightweight **Version History** drawer (`MVP-010`, `011`), and Private vs. Shared AI context pill (`MEM-004`). | **Pass** |
| **`WL-AC-05`** | Covers all 4 key states: Empty Workspace State, Canonical Processing Job Tracker (`queued`/`processing`/`completed`/`failed`/`cancelled`, no fake `%`), Offline/Cached Reading State, and Unexpected Error State (`Retry` + expandable `request_id`). | **Pass** |
| **`WL-AC-06`** | Maps every element strictly to **Task 2.2 semantic tokens only** (zero duplicated raw hex tables) and **Task 2.3 reusable components**; defines `bp.xs`–`bp.2xl`, `320px`/`400%` reflow, `44×44px` touch floor, keyboard folder tree / split-pane divider / tabs / drawers, `:focus-visible`, `aria-live`, `prefers-reduced-motion`, 4-theme parity, and Devanagari expansion tolerance. | **Pass** |
| **`WL-AC-07`** | Preserves all open questions (`TU-OQ-07`, `TU-OQ-09`, `OQ-10`/`MVP-UNR-08`, `OQ-13`/`MVP-UNR-04`, `AI-OQ-02`, `MVP-UNR-05`, `OQ-06`/`MVP-UNR-13`, `TU-OQ-10`, plus `MVP-UNR-06`, `OQ-04`, `OQ-09`/`MVP-UNR-15`, `MVP-UNR-11`/`SEC-OQ-02`, `OQ-14`/`MVP-UNR-09`) verbatim; creates **only** `WORKSPACE_AND_MATERIAL_LIBRARY_DESIGN.md` (`v0.1.0` draft) with zero code/SVGs/edits to earlier files/Git write actions. | **Pass** |
| **`WL-AC-08`** | **User Review & Approval:** Formally reviewed and approved by Aditya Kumar Singh before updating tracking docs and beginning Task 2.8. | **Pass (Approved 2026-12-23)** |
