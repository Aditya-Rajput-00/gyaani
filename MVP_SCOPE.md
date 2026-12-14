# MVP Scope Specification: Gyaani (ज्ञानी)

**Tagline:** *Learn Smarter. Remember Better.*  
**Approved Product Vision:** Help students understand learning materials, prepare more effectively, and remember what they learn through AI-powered learning resources and personalized revision.  
**Roadmap Context:** Phase 1 — Product Planning & Architecture, **Task 1.3: Finalize Gyaani MVP Scope** (14-Phase Project Roadmap)  
**Version:** `0.1.4` (Finalized Scope Review — Pending Approval)  
**Last Updated:** 2026-12-15  
**Primary Sources:** [PRD.md](file:///d:/Project/gyaani/PRD.md) (`v0.2.0`), [TARGET_USERS_AND_PROBLEMS.md](file:///d:/Project/gyaani/TARGET_USERS_AND_PROBLEMS.md), and Task 1.3 Launch Scope Directives.

---

## 1. Product Scope and Launch Philosophy

### 1.1 Launch Philosophy: Production-Ready Day-One Gate

Gyaani will follow a **complete, production-ready day-one launch philosophy**:

- **Public Launch Gate:** All agreed day-one features, collaboration workflows, personalization memory controls, privacy safeguards, and security controls must be **fully implemented, integrated, tested, secured, and verified** before public launch.
- **Incremental Development vs. Public Release:** Internal engineering and design work may proceed in dependency-ordered development stages across the 14-phase project roadmap, but **incomplete features will not be shipped publicly** and day-one capabilities will **not** be silently deferred to post-launch.
- **Zero-Cost Student Access:** Gyaani remains **100% free for students** with no subscriptions or paid feature walls, protected by transparent fair-use limits.
- **Source Code Strategy:** Partially open-source (selected UI components, basic document utilities, and developer docs potentially public; core AI orchestration, personalization/memory logic, business logic, internal datasets, and secrets strictly proprietary/private).

### 1.2 Scope Reconciliation Note

This document consolidates the baseline requirements from `PRD.md` and `TARGET_USERS_AND_PROBLEMS.md` together with the expanded day-one launch requirements defined in **Task 1.3**. Where Task 1.3 elevates capabilities that earlier drafts treated as deferred or out of scope (such as OCR, handwriting recognition, shared workspaces/real-time collaboration, gamification, mock exams/simulation, or offline viewing), those items are preserved here as **mandatory day-one launch requirements**, and the underlying cross-document contradictions and unspecified implementation details are explicitly documented in **Section 9** for formal alignment without modifying existing project files during Task 1.3.

---

## 2. Target Users and Learning Problems

### 2.1 Confirmed Target User Categories

Per `TARGET_USERS_AND_PROBLEMS.md`, Gyaani serves three broad student segments:

1. **School Students (Classes 6–12):** Middle and senior secondary students studying textbook chapters, notes, formulas, and board/school exam material.
2. **Undergraduate & Postgraduate (UG/PG) College Students:** Degree students managing dense lecture decks, technical PDFs, handouts, seminar readings, and semester assessments.
3. **Competitive Exam Aspirants:** Learners preparing across **government, engineering, medical, management, and other entrance examinations**, requiring sustained revision, accuracy tracking, and exam simulation.

*(Research Status: No market statistics, user interviews, or empirical validation results exist yet. Segment-specific behavioral needs remain unvalidated hypotheses subject to Gyaani's phased validation strategy.)*

### 2.2 Core Learning Problems Addressed

1. **Understanding:** Converting dense, lengthy, or cross-language source materials into clear explanations, notes, definitions, visual aids, and grounded doubt resolution.
2. **Revision:** Eliminating manual note-condensing overhead and guiding students on what to revise via manual selection, AI recommendations, and adaptive planning.
3. **Memory Retention:** Combating forgetting curves through active recall (quizzes, flashcards), spaced repetition, and wrong-answer remediation.
4. **Exam Preparation:** Providing deterministic readiness tracking, weak-concept diagnosis, syllabus coverage visibility, timed study structure, question banks, and mock exam simulation without claiming guaranteed exam outcomes.

---

## 3. Complete Day-One Feature Requirements

All requirements in **Section 3** (`MVP-001` through `MVP-053`) are **mandatory for public Day-One Launch**. Proposed technical choices (frameworks, libraries, vendors) remain distinct from these product requirements.

### 3.1 AI Learning Assistant and Five Teaching Modes

| ID | Requirement | Source Alignment / Notes |
| :--- | :--- | :--- |
| **MVP-001** | Gyaani shall provide an interactive **AI Learning Assistant** capable of generating structured learning materials (topic-wise summaries, notes, definitions, key formulas, flashcards, and quizzes) grounded in user-provided sources. | Extends `PRD.md` `FR-010`–`FR-026`, `AIR-001`. |
| **MVP-002** | The AI Learning Assistant shall support **five finalized teaching modes** selectable by the student: (1) **Explain Mode**, (2) **Deep Learning Mode**, (3) **Socratic Mode**, (4) **Exam Mode**, and (5) **Quick Revision Mode**. | Task 1.3 Day-One Requirement (modes finalized; AI routing/implementation in `MVP-UNR-02`). |
| **MVP-003** | All teaching modes shall preserve source grounding, disclose when source material lacks sufficient information to answer, and maintain mathematical/technical notation integrity. | Aligned with `PRD.md` `AIR-001`–`AIR-004`. |

### 3.2 Document Uploads, OCR, Handwriting Recognition, and YouTube Transcript Processing

| ID | Requirement | Source Alignment / Notes |
| :--- | :--- | :--- |
| **MVP-004** | Users shall be able to upload **multiple supported documents together**—including **PDF (`.pdf`)**, **PowerPoint (`.pptx`)**, and **Word (`.docx`)** files—or input **pasted text and personal notes** within fair-use limits. | Preserves `PRD.md` `FR-001`–`FR-004`. *(Legacy binary `.ppt`/`.doc` status remains unresolved; see `MVP-UNR-04`.)* |
| **MVP-005** | Gyaani shall provide **Optical Character Recognition (OCR)** on Day One to extract text from scanned or image-based PDFs and supported document/note images within fair-use limits. | Task 1.3 Day-One Requirement *(replaces earlier scanned-PDF deferral in `PRD.md` `OQ-05`; see Section 9.2)*. |
| **MVP-006** | Gyaani shall provide **handwriting recognition** on Day One to extract text from uploaded handwritten notes (via image/PDF inputs) within fair-use limits, surfacing low-confidence extraction warnings when legibility is poor. | Task 1.3 Day-One Requirement *(see `MVP-UNR-03` for supported image formats and OCR/HWR stack)*. |
| **MVP-007** | Users shall be able to submit **one YouTube video link per chat** for transcript extraction when **accessible transcripts or another legitimate, technically supported method** are available, and **combine an accessible YouTube transcript with multiple uploaded documents in the same study workspace**. Gyaani must **not promise transcript availability for every video** and must display a clear message when transcripts are unavailable. | Preserves `PRD.md` `FR-005`, `RSK-02`. |
| **MVP-008** | Audio and video file uploads (e.g., `.mp3`, `.mp4`, `.wav`) shall remain rejected on Day One with a clear message aligned with post-launch exclusions (Section 5). | Preserves `PRD.md` `FR-006` and Task 1.3 exclusions. |

### 3.3 Source References and Editable AI-Generated Content with Version History

| ID | Requirement | Source Alignment / Notes |
| :--- | :--- | :--- |
| **MVP-009** | AI-generated outputs (summaries, notes, definitions, formulas, explanations, and Doubt Solver answers) shall include **verifiable source references** (topic, page, slide, section, or transcript timestamp/excerpt) mapped to extracted source chunks. | Preserves `PRD.md` `FR-025`, `AIR-002`. |
| **MVP-010** | Students (and authorized collaborators) shall be able to **edit AI-generated content** directly (summaries, notes, definitions, formulas, and flashcards) to refine wording, add annotations, or correct OCR/AI errors. | Task 1.3 Day-One Requirement. |
| **MVP-011** | Editable AI-generated content shall maintain **version history**, enabling users to inspect prior revisions (with timestamps and editor attribution in shared workspaces) and restore an earlier version. | Task 1.3 Day-One Requirement. |

### 3.4 Personal and Shared Workspaces, Organization, and Search

| ID | Requirement | Source Alignment / Notes |
| :--- | :--- | :--- |
| **MVP-012** | Every authenticated student shall have a private **Personal Workspace** for organizing their own uploaded materials, syllabus items, revision kits, notes, analytics, and study plans. | Baseline from `PRD.md` `PDR-001`. |
| **MVP-013** | Authenticated users shall be able to create and join **Shared Workspaces** for collaborative studying across selected materials, notes, and study kits. | Task 1.3 Day-One Requirement *(expands beyond `PRD.md` Section 22; see Section 9.2)*. |
| **MVP-050** | Users shall be able to create and manage **multiple workspaces organized by subject, semester, course, or exam**, structure content inside **nested folders and subfolders**, and perform **rename, move, and delete operations subject to workspace permissions**. | Task 1.3 Final Corrections. |
| **MVP-051** | Gyaani shall provide **global search across personal and shared workspaces, documents, notes, summaries, flashcards, and AI conversations**, with **filters for workspace, subject, content type, and date**, and **strict permission enforcement** so users only see results they are authorized to access. | Task 1.3 Final Corrections. |

### 3.5 Collaboration, Permissions, Real-Time Editing, Chat, and Comments

| ID | Requirement | Source Alignment / Notes |
| :--- | :--- | :--- |
| **MVP-014** | Shared workspaces shall enforce role-based access control using three finalized roles: **Owner** (full control, invite/remove members, manage permissions, and delete the workspace), **Editor** (edit authorized shared study materials), and **Viewer** (read and study shared materials without editing). **Comments are separate permissions/features, not a workspace role.** | Task 1.3 Day-One Requirement *(invite mechanisms, member limits, and moderation implementation in `MVP-UNR-05`)*. |
| **MVP-015** | Shared workspaces shall support **real-time collaborative editing** of shared notes and editable study materials with conflict-safe synchronization and active presence indicators. | Task 1.3 Day-One Requirement *(sync protocol unresolved: `MVP-UNR-06`)*. |
| **MVP-016** | Shared workspaces shall include **workspace chat** and **threaded comments, replies, `@mentions`, and appropriate notifications** on study materials (governed by separate comment permissions rather than a separate role). | Task 1.3 Day-One Requirement *(replaces `PRD.md` Section 22 peer-chat exclusion; see Section 9.2)*. |

### 3.6 Individual and Group AI Modes

| ID | Requirement | Source Alignment / Notes |
| :--- | :--- | :--- |
| **MVP-017** | Gyaani shall support **Individual AI Mode** inside personal workspaces (and private solo sessions within shared materials), tailored to the individual student's preferences, history, and analytics. | Aligns with `PRD.md` core AI workflows. |
| **MVP-018** | Gyaani shall support **Group AI Mode** inside shared workspaces so multiple members can query shared study materials, generate shared study artifacts, or collaborate in AI-assisted group sessions without leaking any member's private personalization data (see Section 4). | Task 1.3 Day-One Requirement. |

### 3.7 Personalization and Automatic Preference Memory

| ID | Requirement | Source Alignment / Notes |
| :--- | :--- | :--- |
| **MVP-019** | Gyaani shall deliver **difficulty-based** (`Easy`, `Medium`, `Hard`), **performance-based** (accuracy, weak topics, recall ratings), and **goal-based** (daily targets, exam/syllabus goals) personalization. | Preserves `TARGET_USERS_AND_PROBLEMS.md` Section 5.2. |
| **MVP-020** | Gyaani shall implement **automatic preference memory** across workspaces and conversations, governed by the full user control and privacy isolation rules in **Section 4**. | Task 1.3 Day-One Requirement. |

### 3.8 Syllabus Management and Multilingual Support

| ID | Requirement | Source Alignment / Notes |
| :--- | :--- | :--- |
| **MVP-021** | Gyaani shall support all three confirmed **syllabus management** modes: (1) **manual entry**, (2) **AI-assisted topic/syllabus detection** from uploaded content, and (3) **exam, school board, or university selection**. | Preserves `TARGET_USERS_AND_PROBLEMS.md` Section 5.3. *(Catalog scope in `MVP-UNR-07`.)* |
| **MVP-022** | Gyaani shall support **English and Hindi** with **independent input and output language selection** (`EN->EN`, `HI->HI`, `EN->HI`, `HI->EN`), preserving canonical technical terminology, mathematical notation, and Devanagari rendering. | Preserves `PRD.md` `LR-001`–`LR-006`. *(Day-One languages finalized as English and Hindi; full Hindi UI localization tracked in `MVP-UNR-08`.)* |

### 3.9 Personalized Revision and Spaced Repetition

| ID | Requirement | Source Alignment / Notes |
| :--- | :--- | :--- |
| **MVP-023** | Revision shall support **manual selection** (user picks any topic/material), **AI recommendations** (ranked from quiz performance, topic coverage, revision history, and due intervals), and **spaced repetition** for flashcards and weak topics. | Preserves `PRD.md` `FR-021`–`FR-023`, `APR-005`–`APR-006`, and `TARGET_USERS_AND_PROBLEMS.md`. |

### 3.10 Dashboard, Analytics, Goals, and Adaptive Study Planner

| ID | Requirement | Source Alignment / Notes |
| :--- | :--- | :--- |
| **MVP-024** | The **Learning Analytics Dashboard & Progress History** shall track study time, completed topics, quiz/mock scores, accuracy trends, weak topics, improvement history, and **Preparation Score**. | Preserves `PRD.md` `APR-007` and `TARGET_USERS_AND_PROBLEMS.md` #7. |
| **MVP-025** | **Preparation Score** shall be computed **deterministically** from recorded assessment results—never invented by AI—remain hidden behind a **neutral insufficient-data state** until sufficient minimum assessment data exists, and display an explicit **no exam guarantee disclaimer**. | Preserves `PRD.md` `AIR-007`, `APR-001`–`APR-003`. *(Threshold & formula in `MVP-UNR-09`.)* |
| **MVP-026** | Users shall be able to configure **multiple simultaneous learning goals** and use an **adaptive study planner** supporting **Flexible**, **Balanced**, and **Intensive** planning styles. Each learning goal shall support a **target date and milestones**, **study schedule and progress tracking**, and **revision recommendations and performance insights**. | Extends `PRD.md` `FR-029` + Task 1.3 Day-One Requirement. |
| **MVP-043** | The adaptive study planner shall **detect conflicting schedules and workload conflicts** and propose schedule adjustments based on actual progress, missed sessions, and availability; **students must explicitly approve or edit AI-proposed schedule changes** before they are applied. | Task 1.3 Day-One Requirement. |

### 3.11 Notifications, Reminders, and Google Calendar Integration

| ID | Requirement | Source Alignment / Notes |
| :--- | :--- | :--- |
| **MVP-027** | Gyaani shall provide **notifications and revision reminders** for due spaced-repetition items, study goals, planner sessions, and shared workspace activity, supporting **optional in-app and email notifications**. | Extends `PRD.md` `FR-030` + Task 1.3 Day-One Requirement. |
| **MVP-045** | Notification controls shall include **read/unread management**, **configurable notification preferences**, **workspace and conversation muting**, and **daily, weekly, and custom recurring reminder schedules with pause and disable controls**. | Task 1.3 Day-One Requirement. |
| **MVP-028** | Gyaani shall provide **Google Calendar integration** supporting **two-way synchronization**, **event creation, updates, and removal** across **study sessions, revision schedules, exam dates, and deadlines**, with **student-controlled event selection** and **explicit OAuth consent**. | Task 1.3 Day-One Requirement *(conflict-resolution & OAuth verification implementation handled in engineering design)*. |

### 3.12 Offline Access to Saved Learning Materials

| ID | Requirement | Source Alignment / Notes |
| :--- | :--- | :--- |
| **MVP-029** | Previously saved study materials and flashcards shall remain **accessible offline after connectivity loss and supported browser reload scenarios**, with clear indicators showing offline status. *(Excluding PWA installation in Section 5 does not prohibit service workers or browser caching if required for offline operation.)* | Task 1.3 Day-One Requirement *(caching architecture in `MVP-UNR-11`)*. |
| **MVP-047** | Supported offline progress changes (such as flashcard review ratings and offline study-timer logs) shall **synchronize safely after reconnection**. **Offline AI generation and live collaboration are explicitly excluded** when offline. | Task 1.3 Day-One Requirement *(reconciliation architecture in `MVP-UNR-11`)*. |

### 3.13 Study Timer and Gamification

| ID | Requirement | Source Alignment / Notes |
| :--- | :--- | :--- |
| **MVP-030** | Gyaani shall include a built-in **study timer** supporting a **default Pomodoro preset (25 minutes study + 5 minutes break)**, **custom study and break durations**, **pause, resume, and stop** controls, **subject/topic-wise time tracking**, and separate tracking of **completed and interrupted sessions**. | Task 1.3 Day-One Requirement. |
| **MVP-044** | The study timer shall provide **daily and weekly reports**, a **focus history** view, and **appropriate manual time corrections** (with auditability for analytics integrity). | Task 1.3 Day-One Requirement. |
| **MVP-031** | Gyaani shall include **gamification** mechanics comprising **learning streaks, XP, achievement badges, daily/weekly challenges, and milestones**, styled to respect Gyaani's minimal, retro-modern aesthetic without coaching-institute hype. | Task 1.3 Day-One Requirement *(alignment note vs. `PRD.md` `NG-05` in Section 9.2)*. |
| **MVP-046** | Gamification shall include **optional individual and group leaderboards with the ability for students to hide public rankings**, and XP/challenge progression shall **reward meaningful learning rather than repetitive guessing**. | Task 1.3 Day-One Requirement *(anti-guessing scoring heuristics in `MVP-UNR-09`)*. |

### 3.14 Exam Practice, Mock Exams, Question Bank, and Exam Simulation

| ID | Requirement | Source Alignment / Notes |
| :--- | :--- | :--- |
| **MVP-032** | Gyaani shall provide **practice quizzes** supporting Multiple Choice (MCQ), True/False, and Short Answer formats across Easy, Medium, and Hard difficulties, with deterministic auto-grading for MCQ/True-False and rubric-backed AI-assisted grading for Short Answer. | Preserves `PRD.md` `FR-014`–`FR-018`, `AIR-005`–`AIR-006`. |
| **MVP-033** | Every wrong or submitted answer shall deliver Gyaani's **5-part wrong-answer feedback**: (1) correct answer, (2) explanation, (3) relevant source material reference, (4) weak-concept identification, and (5) targeted additional practice. | Preserves `PRD.md` `FR-019` and `TARGET_USERS_AND_PROBLEMS.md` Section 5.4. |
| **MVP-034** | Gyaani shall provide a searchable/filterable **Question Bank**, **full-length mock exams**, **timed exams**, and **previous-year papers** supporting **exam-specific formats and marking rules** (including **negative marking where applicable**). Actual question formats depend on the selected exam's verified pattern; representative supported formats include: **School** (MCQ, short/long answers, case-based questions, diagrams), **College** (MCQ, descriptive, numerical, practical, coding where applicable), **JEE/NEET** (exam-specific MCQ and numerical formats), **UPSC** (Prelims MCQ and Mains descriptive/essay), **GATE** (MCQ, MSQ, NAT), and **CAT** (Quantitative Aptitude, Verbal Ability, Logical Reasoning and Data Interpretation). Question Bank filters shall include **exam, board/university, subject, chapter, topic/subtopic, difficulty, question format, and year**. | Task 1.3 Day-One Requirement *(PYQ/pattern sourcing in `MVP-UNR-07`)*. |
| **MVP-052** | Question Bank and practice sets shall clearly distinguish **verified previous-year questions (PYQs), AI-generated questions, and student-created questions**, and **must never label AI-generated questions as official previous-year questions**. Exam generation shall **use verified official exam patterns or supplied sample papers**, and **ask for confirmation when an exam pattern is uncertain or outdated**. | Task 1.3 Final Corrections. |
| **MVP-048** | Exam Practice shall support **question bookmarking**, **custom question sets**, **retrying incorrect questions**, **answer review after submission**, and **saved test history with performance comparison**. | Task 1.3 Day-One Requirement. |
| **MVP-053** | Full **Exam Simulation** shall support **sections, question navigation, mark-for-review, timing, section submission, manual and automatic submission where applicable (e.g., timer expiration), and post-exam performance analysis**. | Task 1.3 Final Corrections. |

### 3.15 AI Doubt Solver and Visual Learning

| ID | Requirement | Source Alignment / Notes |
| :--- | :--- | :--- |
| **MVP-035** | Gyaani shall provide an **AI Doubt Solver** accepting **typed questions, uploaded images, handwritten questions, equations, and diagrams**, delivering **step-by-step solutions, underlying concepts, calculations, simpler explanations, and similar practice**. | Preserves `PRD.md` `FR-024`–`FR-026` + Task 1.3 Day-One Requirement. |
| **MVP-049** | AI Doubt Solver responses shall include **verifiable source references** (when grounded in workspace/uploaded materials) and explicit **uncertainty handling** when source context, OCR/handwriting legibility, or question data is insufficient to answer reliably. | Preserves `PRD.md` `AIR-001`–`AIR-003`, `AIR-008`. |
| **MVP-036** | Gyaani shall provide **visual learning** support across nine finalized formats: **flowcharts, concept maps, mind maps, educational diagrams, timelines, process illustrations, step-by-step visual explanations, charts/graphs, and labeled diagrams**. | Task 1.3 Day-One Requirement *(rendering/generation implementation unresolved in `MVP-UNR-13`)*. |

### 3.16 PDF Exports, Accessibility, Themes, and Customizable Dashboards

| ID | Requirement | Source Alignment / Notes |
| :--- | :--- | :--- |
| **MVP-037** | Users shall be able to export and download formatted **PDF revision packs** (summaries, notes, definitions, key formulas, and selected study items) with clean English/Hindi (Devanagari) and mathematical notation rendering. | Preserves `PRD.md` `FR-027`, `LR-006`. |
| **MVP-038** | The application shall meet **WCAG 2.1 Level AA** accessibility standards and explicitly provide **adjustable text size**, **high-contrast mode**, **accessible forms, buttons, and error messages**, **full keyboard navigation with clear focus indicators**, **screen-reader compatibility**, and **appropriate captions/transcripts for supported video sources**. | Preserves & expands `PRD.md` `NFR-005`. |
| **MVP-039** | The UI shall implement Gyaani's official brand palette—Warm Ivory (`#F3EDDA`), Black (`#171717`), Orange (`#F25623`), Dark Gray (`#4D4D4D`)—with a minimal, retro-modern direction, alongside explicit **Light Mode and Dark Mode** themes (supporting **manual selection or following device settings**, with **persisted theme preference** across sessions) and **customizable dashboards** allowing students to **rearrange, show, and hide dashboard widgets**. | Preserves `PRD.md` `NFR-006` + Task 1.3 Day-One Requirement *(theme token implementation details in `MVP-UNR-14`)*. |
| **MVP-042** | Dashboards shall support dedicated **School, College, and Competitive Exam dashboard profiles** with the **ability to switch profiles** dynamically without losing underlying study data. | Task 1.3 Day-One Requirement. |

### 3.17 Authentication, Privacy, Security, and Account Deletion

| ID | Requirement | Source Alignment / Notes |
| :--- | :--- | :--- |
| **MVP-040** | Users shall be able to register, sign in, reset passwords, and manage sessions via **Google authentication** and **email/password authentication**, with persistent saved learning history. | Preserves `PRD.md` `AAR-001`–`AAR-005`. *(Supabase Auth remains only a candidate implementation.)* |
| **MVP-041** | Users shall have granular privacy, retention, and deletion controls covering original files, extracted text, generated materials (plus version history), embeddings/indexes, preference memory, and **full account deletion** (detailed in Section 7). **Deleting an individual generated material must respect ownership, sharing permissions, and user-selected original-file retention, and must not automatically delete a separately retained original uploaded document, source material used by other generated materials, or unrelated workspace content.** | Preserves `PRD.md` `PDR-001`–`PDR-010` + Task 1.3 Final Corrections. |

---

### 3.18 Development Sequence vs. Production Launch Gate

Development across the 14-phase roadmap may follow incremental internal build stages, **provided none are launched publicly until Stage E passes the unified Day-One Launch Gate**:

| Internal Build Stage | Capability Focus | Release Status |
| :--- | :--- | :--- |
| **Build Stage A: Core Platform & Ingestion** | Auth (`MVP-040`), Personal/Shared Workspaces, Organization & Global Search (`MVP-012`–`MVP-014`, `MVP-050`–`MVP-051`), Multi-Document/OCR/Handwriting/YouTube ingestion (`MVP-004`–`MVP-008`), Privacy & Deletion foundation (`MVP-041`). | Internal Only |
| **Build Stage B: AI Generation, Modes & Versioning** | AI Assistant + 5 Teaching Modes (`MVP-001`–`MVP-003`), Bilingual EN/HI & Syllabus (`MVP-021`–`MVP-022`), Source References, Editable Content & Version History (`MVP-009`–`MVP-011`), Visual Learning & PDF Export (`MVP-036`–`MVP-037`). | Internal Only |
| **Build Stage C: Collaboration, Memory & Doubt Solving** | Real-Time Editing, Chat & Threaded Comments (`MVP-015`–`MVP-016`), Individual & Group AI Modes (`MVP-017`–`MVP-018`), Preference Memory & Privacy Isolation (`MVP-019`–`MVP-020`, Sec. 4), Multimodal Grounded AI Doubt Solver (`MVP-035`, `MVP-049`). | Internal Only |
| **Build Stage D: Practice, Simulation, Planner & Offline** | Quizzes, 5-Part Wrong-Answer Loop, Question Bank, Verified PYQs, Student/AI Separation, Mock Exams & Exam Simulation (`MVP-032`–`MVP-034`, `MVP-048`, `MVP-052`–`MVP-053`), Spaced Repetition, Analytics, Preparation Score & Adaptive Planner (`MVP-023`–`MVP-026`, `MVP-043`), Notifications/Two-Way Google Calendar (`MVP-027`–`MVP-028`, `MVP-045`), Offline Saved Access & Sync (`MVP-029`, `MVP-047`), Pomodoro/Custom Study Timer & Gamification (`MVP-030`–`MVP-031`, `MVP-044`, `MVP-046`), Accessibility, Themes, Profiles & Customizable Dashboard (`MVP-038`–`MVP-039`, `MVP-042`). | Internal Only |
| **Build Stage E: Integrated Hardening & Launch Gate** | End-to-end QA, security/penetration & privacy audit, cross-workspace isolation verification, WCAG 2.1 AA audit, load/fair-use testing, and production readiness sign-off. | **Public Day-One Launch Gate** |

---

## 4. Personalization and Memory Controls

Gyaani's **Automatic Preference Memory** (`MVP-020`) is governed by strict transparency, user agency, and privacy-isolation rules:

| ID | Requirement | Verification Criteria |
| :--- | :--- | :--- |
| **MEM-001** | **Cross-Workspace & Cross-Conversation Persistence:** Gyaani shall automatically remember a student's learning preferences (such as preferred output language, preferred teaching mode, difficulty baseline, explanation detail preference, and study-goal pacing) across conversations and workspaces when memory is enabled. | Preferences learned or set in one session apply seamlessly in new conversations and personal contexts. |
| **MEM-002** | **Review Controls:** Students shall have a dedicated **Personalization & Memory Settings** panel listing all stored preference attributes and inferred learning memories in plain, inspectable language. | User can view every active preference/memory item stored for their account. |
| **MEM-003** | **Edit, Reset & Disable Controls:** Students shall be able to **edit** any saved preference/memory entry, **reset** all learned preferences back to neutral defaults, or **disable** automatic preference memory completely (with an option to continue using Gyaani statelessly per session). | Editing updates future AI behavior; resetting purges learned memory records; disabling halts new memory capture immediately. |
| **MEM-004** | **Strict Workspace Privacy Isolation:** Private personalization data—including automatic preference memory, individual Preparation Scores, quiz accuracy, weak-topic diagnostics, wrong-answer history, personal study planner data, and private notes—must **never** be exposed, surfaced, or leaked to other members of a shared workspace or during **Group AI Mode** sessions. *(Optional individual and group leaderboards in `MVP-046` display only opt-in ranking metrics when the user chooses not to hide public rankings, and never expose workspace-private memory or weak-topic profiles.)* | Group AI responses and shared workspace UIs use only shared workspace materials and explicit group-level settings; cross-user inspection or prompt-extraction attacks cannot read another member's private memory or performance metrics. |
| **MEM-005** | **Consent-Bound AI Training Exclusion:** Stored preference memory and personalization profiles are private user data and must **never** be used to train models without explicit opt-in consent. | Enforced alongside `PDR-006` in privacy policy and data pipelines. |

---

## 5. Explicit Post-Launch Exclusions

The following capabilities are explicitly **excluded from Day-One Launch** and deferred to post-launch consideration:

1. **Audio Features, Voice Interaction, and Text-to-Speech (TTS):**
   - No audio file uploads (`.mp3`, `.wav`, `.m4a`, etc.) or video file uploads (`.mp4`, `.mov`, etc.).
   - No voice-to-text microphone input, live conversational voice tutoring, or text-to-speech audio playback.
2. **Downloadable Mobile Apps and Progressive Web App (PWA) Installation:**
   - No native iOS or Android mobile applications.
   - No installable PWA packaging or app-store distribution (initial release is a responsive web application only; **excluding PWA installation does not prohibit service workers or browser caching if required for Day-One offline access under `MVP-029` and `MVP-047`**).
3. **Additional Retained Exclusions from Existing Project Documents:**
   - No paid subscriptions, premium tiers, credit packs, or paywalled features.
   - No predictive exam-score or rank guarantees.
   - No promise that every YouTube video can be processed (transcript availability/legitimate access required).
   - No requirement for local execution of large AI models on student hardware.

---

## 6. Technical Constraints, Assumptions, and Dependencies

### 6.1 Hardware & Infrastructure Constraints

- **Development Environment Constraint (Confirmed):** Local development, builds, and automated tests must run reliably on **Windows 11, 8 GB RAM, and a 512 GB SSD**. Architecture must **not** assume large LLMs, heavy OCR neural models, or massive container stacks run locally on developer laptops.
- **Cost & Hosting Constraint (Confirmed):** Prioritize free and open-source technologies, but **do not assume** hosted AI inference, OCR/handwriting compute, real-time WebSocket infrastructure, object storage, or managed databases will remain unlimited or free at scale. Fair-use limits must protect unit economics from Day One.
- **Modular Repository Constraint (Confirmed):** Codebase architecture must keep public-eligible modules (selected UI components, basic document utilities, developer docs) cleanly separated from proprietary modules (AI orchestration, personalization/memory algorithms, business logic, secrets).

### 6.2 Proposed (Unfinalized) Technical Stack

Per `PRD.md`, the following technologies remain **proposed candidate implementations**, not locked final decisions:

- **Frontend:** React + Vite (responsive web).
- **Backend:** Python + FastAPI.
- **Database:** PostgreSQL for production; local development database option remains open.
- **AI/ML:** PyTorch and Hugging Face (plus hosted/API inference evaluation).
- **Document Processing:** `PyMuPDF`, `python-docx`, `python-pptx` (additional OCR/HWR and PDF-export engines unresolved).
- **Authentication:** Supabase Auth is a candidate only, not a final decision.
- **Version Control:** Git and GitHub.

### 6.3 Key Assumptions & External Dependencies

- **External AI / OCR / HWR Dependencies:** Reliable access to LLM inference, embeddings, OCR, and handwriting recognition services (or lightweight cloud endpoints) meeting cost and privacy-retention criteria.
- **YouTube Transcript Dependency:** Continued technical/legal availability of accessible transcripts for supported YouTube links.
- **Google APIs Dependency:** Google OAuth 2.0 (for login) and Google Calendar API (for calendar integration, subject to Google verification/quota policies).
- **Browser Storage Dependency (Offline Saved Access Without PWA Installation):** Reliance on browser caching/storage (such as IndexedDB and, if required for reload persistence, non-installable service workers) to keep previously saved study materials accessible across connectivity loss and supported browser reloads without shipping an installable PWA.

---

## 7. Privacy, Security, and Data Protection Requirements

All Day-One capabilities—including personal/shared workspaces, preference memory, OCR uploads, and Google Calendar sync—must enforce the privacy and security baseline from `PRD.md` (`PDR-001`–`PDR-010`, `AAR-005`, `NFR-004`) plus collaboration/memory protections:

1. **Data Categories Governed:** Original files (including uploaded document/handwriting images), extracted text (including OCR/HWR and YouTube transcripts), generated materials & version history, embeddings/search indexes, personalization/preference memory, workspace chat/comments, processing metadata, operational logs, and backups.
2. **Default Privacy & Access Control:**
   - Personal materials, analytics, and preference memory are strictly private to the owning user.
   - Shared workspaces enforce strict server-side membership and role/permission verification on every read, edit, comment, chat, and Group AI request.
   - Private personalization memory and individual assessment performance are never exposed in shared workspaces or Group AI prompts (`MEM-004`).
3. **Encryption & Transport Security:**
   - HTTPS/TLS required for all client-server, real-time sync, and third-party API communications.
   - Encryption at rest for stored files, database records, preference memory, and OAuth/Calendar refresh tokens.
   - Zero API keys, credentials, or secrets in codebases, client bundles, or logs.
4. **Retention & Granular Deletion Controls:**
   - Students choose whether original uploaded files (documents/images) are retained after extraction or purged immediately post-processing.
   - Students can independently delete: (a) retained original files, (b) individual generated materials (removing that generated artifact, its version history, and its material-specific embeddings/indexes), (c) saved personalization memory entries, and (d) their entire account.
   - **Deletion Isolation Guardrail:** Deleting an individual generated material **must not automatically delete** a separately retained original uploaded document, source material/extracted text used by other generated materials, or unrelated workspace content, and must strictly respect ownership, sharing permissions, and user-selected original-file retention.
   - Clear distinction between **immediate active deletion** (database records, active storage, search/vector indexes, preference memory) and **delayed expiration** in infrastructure backups and operational logs (which must avoid storing raw document payloads; exact retention windows remain unresolved in `MVP-UNR-15`).
5. **Consent-Based AI Training & Provider Retention Transparency:**
   - Private student uploads, handwritten notes, chats, quiz data, and preference memory must **never** be used to train or fine-tune models without explicit opt-in consent.
   - Third-party AI, OCR, and handwriting providers must have their **data-retention policies** evaluated separately from **no-training policies** prior to selection. Zero-data-retention must **not** be promised unless contractually supported by the selected provider.
6. **Least-Privilege Integrations & Security Hardening:**
   - Request minimal Google Calendar OAuth scopes with explicit revocability.
   - Enforce magic-byte/MIME validation, upload size caps, XSS sanitization on editable content/comments/chat, CSRF/CORS protections, rate limiting, and prompt-injection hardening across Individual AI, Group AI, and short-answer grading.

---

## 8. Launch Acceptance Criteria

Public launch is **blocked** until all acceptance criteria below pass integrated verification:

1. **100% Day-One Feature Completeness:** Every requirement in Section 3 (`MVP-001`–`MVP-053`) passes end-to-end staging verification, including:
   - All 5 teaching modes (**Explain, Deep Learning, Socratic, Exam, Quick Revision**), multi-document upload, 1 YouTube link per chat with accessible-transcript + multi-document workspace combination (without promising universal transcript availability), OCR, handwriting recognition, editable content with version history, and verifiable source references.
   - Multiple personal and shared workspaces (organized by subject/semester/course/exam) with nested folders/subfolders, permission-checked rename/move/delete, global search (across workspaces, docs, notes, summaries, flashcards, AI chats with workspace/subject/content-type/date filters and strict permission enforcement), **Owner/Editor/Viewer** roles, separate threaded comments/replies/`@mentions`/notifications, real-time editing, workspace chat, and Individual/Group AI modes.
   - Syllabus management, English/Hindi independent input-output selection, spaced repetition, and all 9 visual learning formats.
   - Dashboard **School/College/Competitive Exam profiles** with profile switching and widget rearrange/show/hide; adaptive study planner with multiple goals (each supporting target date, milestones, schedule/progress tracking, revision recommendations, and performance insights), **Flexible/Balanced/Intensive** styles, schedule/workload conflict detection, and student approval/editing of AI-proposed changes.
   - Study timer (default 25-min study + 5-min break Pomodoro, custom durations, pause/resume/stop, subject/topic tracking, separate completed vs. interrupted tracking, daily/weekly reports, focus history, appropriate manual corrections), notifications (read/unread, preferences, workspace/conversation muting, optional in-app/email, daily/weekly/custom recurring reminders + pause/disable), and two-way Google Calendar sync (study sessions, revision schedules, exam dates, deadlines; create/update/remove; user selection; explicit OAuth consent).
   - Gamification (streaks, XP, badges, daily/weekly challenges, milestones, optional individual and group leaderboards with ability to hide public rankings, anti-guessing meaningful-learning rewards).
   - Offline access to previously saved materials and flashcards across connectivity loss and supported browser reloads (service workers/browser caching permitted without PWA installation), safe post-reconnect progress sync, and strict enforcement of no offline AI generation or live collaboration.
   - Exam Practice & Simulation (full-length mock exams, timed exams, verified previous-year papers, representative pattern-dependent formats across School/College/JEE-NEET/UPSC/GATE/CAT, Question Bank filters across exam/board-or-university/subject/chapter/topic-or-subtopic/difficulty/format/year, verified PYQs vs. AI-generated vs. student-created separation with zero mislabeling, verified official patterns or supplied sample papers with confirmation prompt when uncertain/outdated, negative marking, bookmarking, custom sets, retrying incorrect questions, post-submission answer review, saved test history & performance comparison, and full simulation with sections, navigation, mark-for-review, timing, section submission, manual/auto-submission, and performance analysis) and multimodal AI Doubt Solver (typed, image, handwritten, equation, diagram inputs; step-by-step solutions, concepts, calculations, simpler explanations, similar practice, source refs, uncertainty handling).
2. **Memory Controls & Cross-Member Isolation Verified:** Automatic preference memory persists across workspaces/conversations, can be reviewed, edited, reset, or disabled (`MEM-001`–`MEM-003`), and passes the defined security and adversarial test suite with **no unauthorized access or disclosure** of private preferences, scores, or memory to other shared workspace members (`MEM-004`).
3. **Bilingual & Notation Integrity Verified:** `EN->EN`, `HI->HI`, `EN->HI`, and `HI->EN` workflows render accurately across UI, editable notes, visual learning elements, and downloaded PDFs while preserving formulas and technical terminology.
4. **Deterministic Scoring & Threshold Guardrails Verified:** Preparation Score remains hidden behind the neutral insufficient-data state until minimum assessment data exists, computes deterministically from recorded performance only, and displays the no-exam-guarantee disclaimer.
5. **Post-Launch Exclusions Enforced:** Audio/video uploads, voice interaction, TTS, native mobile builds, and PWA installation packaging are absent from the launch build and rejected cleanly where applicable.
6. **Privacy, Deletion & Security Audit Passed:** Immediate deletion of active data (independently deleted original files, individual generated materials without deleting separately retained originals/shared sources/unrelated content, memory, and full account) is verified under ownership and permission rules; backup/log expiration and third-party AI/OCR provider retention terms match user-facing disclosures accurately; OWASP security checks and zero-secret repository scans pass.
7. **Accessibility, Themes & Brand Verification Passed:** WCAG 2.1 Level AA compliance—including adjustable text size, high-contrast mode, accessible forms/buttons/errors, keyboard navigation with clear focus indicators, screen-reader compatibility, and captions/transcripts for supported video sources—plus Light Mode and Dark Mode (manual selection or following device settings, with persisted theme preference), official palette tokens (`#F3EDDA`, `#171717`, `#F25623`, `#4D4D4D`), and retro-modern typography/whitespace guidelines pass across supported browsers and themes.
8. **Fair-Use & Cost Safeguards Verified:** Fair-use limits are enforced before expensive AI/OCR/HWR operations, and Windows 11 (8 GB RAM, 512 GB SSD) developer reproducibility is verified.

---

## 9. Risks and Unresolved Technical Decisions

### 9.1 Key Launch Risks

| ID | Risk | Impact / Likelihood | Mitigation Direction |
| :--- | :--- | :--- | :--- |
| **MVP-RSK-01** | **Day-One Scope & Cost Amplification:** Expanding day-one scope to include OCR, handwriting recognition, real-time collaboration, Group AI, visual learning, and mock exam simulation dramatically increases free-tier compute, inference, and storage burn. | High / High | Enforce strict fair-use quotas across OCR, HWR, AI generation, and Group AI; optimize caching/chunking; finalize cost model prior to architecture sign-off. |
| **MVP-RSK-02** | **Browser Offline Persistence Constraints:** Providing reliable offline access across connectivity loss and browser reloads (via browser caching/IndexedDB/non-installable service workers without full PWA installation) can face browser storage-eviction limits and sync conflicts. | Medium / High | Design explicit cache scoping per authenticated account with storage-quota monitoring, reload recovery, and safe reconnect reconciliation. |
| **MVP-RSK-03** | **Real-Time Collaboration & Preference Isolation:** Real-time co-editing, workspace chat, and Group AI risk exposing private user context or introducing race conditions in version history. | High / High | Strictly separate user-private memory/analytics schemas from shared workspace contexts; enforce server-side context filtering on all Group AI calls. |
| **MVP-RSK-04** | **Handwriting Recognition & Math OCR Accuracy:** Student handwriting and handwritten mathematical formulas frequently yield noisy recognition, risking downstream AI hallucinations. | High / High | Surface confidence indicators, route outputs through editable content with version history (`MVP-010`), and avoid fabricating answers from garbled text. |
| **MVP-RSK-05** | **8 GB RAM Development Bottleneck:** Running frontend, FastAPI, Postgres, Redis/WebSocket broker, OCR/HWR workers, and AI pipelines locally on Windows 11 (8 GB RAM) can cause severe memory exhaustion. | High / Medium | Offload heavy AI/OCR/HWR inference to remote/API endpoints during dev, avoid local large models, and keep local services lightweight. |
| **MVP-RSK-06** | **Schedule Delay Under All-In Launch Gate:** Waiting for all expanded features to reach production readiness delays initial student feedback if scope boundaries remain ambiguous. | High / High | Resolve all items in Section 9.3 upfront during Phase 1 architecture planning and run phased validation prototypes early. |

### 9.2 Cross-Document Contradictions Requiring Alignment

Because `PRD.md` (`v0.2.0`) and `TARGET_USERS_AND_PROBLEMS.md` were left unmodified per Task 1.3 rules, the following **explicit contradictions** exist between earlier documents and Task 1.3's Day-One Launch directives and must be reconciled in a follow-up doc-sync pass:

| Topic | Earlier Position (`PRD.md` / `TARGET_USERS_AND_PROBLEMS.md`) | Task 1.3 Day-One Scope Position | Reconciliation Needed |
| :--- | :--- | :--- | :--- |
| **OCR & Handwriting Recognition** | `PRD.md` (`FR-001`, `AIR-008`, `OQ-05`, Sec. 22) left scanned PDF OCR open/unsupported initially and excluded handwritten note OCR from MVP. | Day-One required feature (`MVP-005`, `MVP-006`). | Update `PRD.md` to elevate OCR & handwriting recognition into MVP requirements once technical provider/limits are chosen. |
| **Shared Workspaces, Real-Time Collaboration & Peer Chat** | `PRD.md` Sec. 22 explicitly excluded social features, peer chat, and public study groups from Advanced MVP. | Day-One required features (`MVP-013`–`MVP-018`). | Align `PRD.md` scope and privacy sections to include private/invited shared workspaces, RBAC, chat, comments, and Group AI. |
| **Gamification** | `PRD.md` `NG-05` rejected gamified hype, countdown panic banners, and leaderboards. | Day-One requires streaks, XP, badges, daily/weekly challenges, milestones, and optional hideable leaderboards rewarding meaningful learning (`MVP-031`, `MVP-046`). | Update `PRD.md` `NG-05` to distinguish calm, opt-in/hideable habit gamification from prohibited coaching-institute hype. |
| **Mock Exams, Question Bank, PYQs & Exam Simulation** | `TARGET_USERS_AND_PROBLEMS.md` `TU-OQ-05` left specialized exam patterns open; `PRD.md` covered configurable quizzes only. | Day-One requires verified PYQs, student-created & AI separation, official/sample exam patterns, negative marking, bookmarking, custom sets, retry-incorrect, and full exam simulation (`MVP-034`, `MVP-048`, `MVP-052`, `MVP-053`). | Sync `PRD.md` quiz/exam scope with `MVP_SCOPE.md` and document PYQ/pattern sourcing pipeline (`MVP-UNR-07`). |
| **Offline Access vs. PWA / Offline AI** | `PRD.md` Sec. 22 excluded offline-first local AI execution. | Day-One requires offline access to saved materials/flashcards across connectivity loss and reloads (browser caching/service workers allowed without PWA installability; offline AI/live collab excluded) (`MVP-029`, `MVP-047`, Sec. 5). | Clarify distinction in `PRD.md`: offline viewing + safe progress sync are Day-One; offline AI inference, live collaboration, and PWA installability remain excluded. |
| **Additional Expanded Features** | `PRD.md` listed 15 Advanced MVP features (without Google Calendar, 5 teaching modes, editable AI content + version history, visual learning, study timer, or themes/customizable dashboards). | All included as Day-One requirements in Task 1.3. | Sync `PRD.md` feature list and `FR` tables with `MVP_SCOPE.md` before Phase 2 architecture freeze. |

### 9.3 Unresolved Technical & Operational Decisions

Finalized product decisions (such as the five teaching modes, Owner/Editor/Viewer roles with separate comment permissions, two-way Google Calendar sync, the nine visual learning formats, dashboard profiles/widget controls, planner styles/approval, timer/notification controls, gamification mechanics, offline behavior, PYQ provenance separation, and multimodal Doubt Solver capabilities) have been removed from this list. The remaining items are **genuine unresolved technical, architectural, and operational decisions**:

| ID | Unresolved Decision | Category | Impacted Requirements |
| :--- | :--- | :--- | :--- |
| **MVP-UNR-02** | **AI Inference, Embedding & Memory Architecture:** Final provider(s) for the five teaching modes, generation, multimodal Doubt Solver, short-answer grading, Group AI, and preference memory—including separate evaluation of **data retention vs. model training** terms and free/cost limits. | Architecture / Privacy | `MVP-001`–`MVP-003`, `MVP-017`–`MVP-020`, `MVP-035`, `MVP-049` |
| **MVP-UNR-03** | **OCR & Handwriting Recognition Stack:** Provider/engine selection (cloud OCR/vision API vs. lightweight open-source), supported image formats, math/diagram recognition fidelity, and fair-use page/image caps on 8 GB RAM dev machines. | Ingestion / Cost | `MVP-005`, `MVP-006`, `MVP-035` |
| **MVP-UNR-04** | **Legacy `.ppt` / `.doc` & Text File Extensions:** Whether legacy binary `.ppt`/`.doc` remain excluded on Day One and exact supported text-file extensions (`.txt`, `.md`). | Ingestion | `MVP-004` |
| **MVP-UNR-05** | **Workspace Sharing Limits, Search Indexing & Moderation Tooling:** Invite/link token mechanics, maximum members per shared workspace, search indexing architecture, and technical moderation/reporting implementation for workspace chat and comments. | Collaboration / Security | `MVP-013`–`MVP-016`, `MVP-050`–`MVP-051` |
| **MVP-UNR-06** | **Real-Time Sync & Version History Architecture:** Choice of sync mechanism (WebSockets, CRDT/OT library, or polling fallback), conflict resolution, and version-snapshot storage model. | Technical Architecture | `MVP-011`, `MVP-015`, `MVP-016` |
| **MVP-UNR-07** | **PYQ, Exam Pattern & Syllabus Catalog Sourcing Pipeline:** Initial list of covered exams/boards/universities, verification workflow for official previous-year papers and exam patterns, and dataset storage/maintenance architecture. | Data / Operations | `MVP-021`, `MVP-034`, `MVP-052` |
| **MVP-UNR-08** | **Full UI Localization (English / Hindi):** Determine whether full application navigation and UI chrome localization into Hindi is implemented for Day One alongside the finalized English and Hindi study features, or whether UI chrome remains English initially. | Frontend / Localization | `MVP-022` |
| **MVP-UNR-09** | **Analytics Algorithms, Spaced Repetition & Anti-Guessing Scoring:** Exact deterministic Preparation Score formula, minimum assessment threshold for leaving the insufficient-data state, active study-time idle rules, SM-2 vs. FSRS choice, anti-guessing XP algorithm, and material-deletion analytics behavior. | Analytics / Algorithms | `MVP-023`–`MVP-025`, `MVP-044`, `MVP-046` |
| **MVP-UNR-11** | **Offline Caching & Reconnect Reconciliation Architecture:** Exact browser caching/storage stack (e.g., IndexedDB + optional non-installable service worker with per-account isolation and logout cache clearing) and conflict-safe progress synchronization protocol across browser reloads. | Frontend / Security | `MVP-029`, `MVP-047` |
| **MVP-UNR-13** | **Visual Learning Rendering & PDF Export Engine:** Technical libraries/pipelines for generating and rendering the nine finalized visual learning formats and compiling Devanagari, math notation, and visuals cleanly into PDF exports. | Frontend / Export | `MVP-036`, `MVP-037` |
| **MVP-UNR-14** | **Light, Dark & High-Contrast Palette Token Variants:** Exact CSS color-token mappings for **Light Mode**, **Dark Mode**, and **High-Contrast Mode** while preserving official brand tokens (`#F3EDDA`, `#171717`, `#F25623`, `#4D4D4D`) and WCAG 2.1 AA contrast. | Design / Frontend | `MVP-038`, `MVP-039` |
| **MVP-UNR-15** | **Auth, Database, Calendar Sync Mechanics, Fair-Use Quotas & Retention Durations:** Final auth implementation (Supabase Auth vs. alternative), local vs. prod DB setup, Google Calendar sync conflict/webhook architecture, exact fair-use numeric quotas, and exact retention durations for metadata, logs, and backups. | Infra / Privacy / Ops | `MVP-028`, `MVP-040`, `MVP-041`, Sec. 6–7 |
