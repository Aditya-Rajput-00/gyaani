# Target Users and Problems: Gyaani (ज्ञानी)

**Tagline:** *Learn Smarter. Remember Better.*  
**Approved Product Vision:** Help students understand learning materials, prepare more effectively, and remember what they learn through AI-powered learning resources and personalized revision.

---

## 1. Document Purpose and Status Taxonomy

This document captures the confirmed target user segments, core learning problems, and end-to-end solution decisions from Gyaani's product-planning discussions. It serves as the reference baseline for user research, UX design, syllabus/personalization modeling, and phased validation.

> [!NOTE]
> **Research & Validation Status:** No user interviews, surveys, market sizing studies, or empirical usability tests have been completed yet. All behavioral claims, segment priorities, and pedagogical preferences beyond the confirmed decisions below are documented explicitly as **Assumptions** or **Open Questions**.

### Classification Taxonomy

- **Confirmed Decision:** Explicitly agreed product direction from product-planning discussions.
- **Assumption:** Unvalidated hypothesis about student behavior, segment workflows, or operational feasibility requiring empirical testing.
- **Open Question:** Unresolved product, UX, or architectural decision pending research or design validation.

---

## 2. Confirmed Product-Planning Decisions (Reference Matrix)

All 14 areas below reflect **Confirmed Decisions** from product planning:

| # | Area | Confirmed Decision |
| :--- | :--- | :--- |
| **1** | **Target Users** | School students (Classes 6–12), UG/PG college students, and competitive exam aspirants across government, engineering, medical, management, and other entrance examinations. |
| **2** | **Core Learning Problems** | Understanding, revision, memory retention, and exam preparation. |
| **3** | **Study Inputs** | PDF (`.pdf`), PowerPoint (`.pptx`), Word (`.docx`), pasted text/notes, and YouTube links when accessible transcripts are available. *(Audio/video file uploads and legacy `.ppt`/`.doc` formats are outside initial scope; scanned/image-only PDFs without extractable text may be unsupported.)* |
| **4** | **Learning Outputs** | Summaries, notes, definitions, formulas, quizzes, flashcards, and personalized recommendations. |
| **5** | **Personalization** | Difficulty-based, performance-based, and goal-based personalization. |
| **6** | **Syllabus Handling** | Manual entry, AI-assisted detection, and exam/board/university selection. |
| **7** | **Progress Tracking** | Study time, completed topics, quiz scores, accuracy, weak topics, improvement history, and Preparation Score (deterministic from recorded performance; hidden behind an insufficient-data state until minimum data exists). |
| **8** | **Revision** | Manual selection, AI recommendations, and spaced repetition. |
| **9** | **Wrong-Answer Feedback** | Correct answer, explanation, relevant material reference, weak-concept identification, and additional practice. |
| **10** | **Languages** | English and Hindi, with independent input and output language selection (while preserving technical terminology and mathematical notation). |
| **11** | **Accounts** | Google authentication and email/password authentication with saved learning history. |
| **12** | **Pricing** | Free access for students with transparent fair-use limits (no subscriptions or paywalls). |
| **13** | **Privacy** | Private uploads, consent-based AI training (no training without explicit opt-in consent), deletion controls, secure authentication, access control, and encryption. |
| **14** | **Differentiation** | Accurate, personalized, end-to-end learning journey (from raw material ingestion to comprehension, active practice, targeted remediation, and retention). |

---

## 3. Target User Segments

**Confirmed Target Audience:** Gyaani is designed to serve three broad student categories:

### 3.1 School Students (Classes 6–12)

- **Confirmed Scope:** Students enrolled in middle and senior secondary school (Classes 6 through 12).
- **Working Assumptions (Unvalidated):**
  - Study primarily from textbook chapters, teacher slides/handouts, handwritten-to-typed notes, and recorded explanation videos.
  - Often benefit from clear foundational explanations, structured definitions, formula sheets, and step-by-step feedback on mistakes.
  - May require bilingual support (e.g., studying English-medium textbooks while revising in Hindi, or studying in Hindi medium while retaining standard technical terms).
  - Likely rely on board/class-aligned syllabus organization and printable revision material.

### 3.2 Undergraduate & Postgraduate (UG/PG) College Students

- **Confirmed Scope:** Students pursuing undergraduate (UG) and postgraduate (PG) degree programs across academic disciplines.
- **Working Assumptions (Unvalidated):**
  - Manage high volumes of heterogeneous course materials: dense lecture slide decks (`.pptx`), textbook/paper PDFs, `.docx` handouts, personal seminar notes, and long lecture videos.
  - Need rapid synthesis across multi-lecture modules ahead of internal assessments, midterms, and semester finals.
  - Require strict preservation of domain-specific terminology, code/scientific notation, and mathematical formulas.
  - Value grounded Q&A and short-answer practice aligned strictly with course-provided readings rather than generic web summaries.

### 3.3 Competitive Exam Aspirants

- **Confirmed Scope:** Aspirants preparing for **government**, **engineering**, **medical**, **management**, and **other entrance examinations**.
- **Working Assumptions (Unvalidated):**
  - Study across broad, multi-subject syllabi over extended preparation cycles (months to years), making memory decay and long-term spaced repetition critical.
  - Prioritize speed, accuracy, difficulty progression, weak-topic remediation, and repeated practice on high-weightage or error-prone concepts.
  - Often maintain large collections of personal notes, reference PDFs, and video-lecture playlists that are difficult to organize and revisit systematically.
  - Require transparent progress tracking without misleading claims or fabricated exam-rank guarantees.

---

## 4. Core Learning Problems

**Confirmed Problem Pillars:** Across target segments, Gyaani focuses on solving four interconnected learning problems:

### 4.1 Understanding
- **Problem:** Raw study materials (long textbooks, dense slide decks, lengthy YouTube lectures, unstructured notes) are hard to digest quickly, especially when concepts are technical or written in a student's non-dominant language.
- **Confirmed Response:** Convert supported inputs into structured summaries, notes, clear definitions, and preserved formulas in the student's chosen output language (English or Hindi), supported by grounded Q&A when doubts arise.

### 4.2 Revision
- **Problem:** Students spend excessive time manually condensing materials before revision can start, and struggle to decide *what* to revise when multiple topics compete for limited study time.
- **Confirmed Response:** Combine **manual selection** (student-chosen topics), **AI recommendations** (prioritized from performance, coverage, history, and due intervals), and **spaced repetition**, supported by structured notes and downloadable revision materials.

### 4.3 Memory Retention
- **Problem:** Passive re-reading creates an illusion of familiarity, causing students to forget previously studied concepts weeks later when exams arrive.
- **Confirmed Response:** Pair active recall tools (multi-format quizzes and flashcards) with **spaced repetition** schedules and **wrong-answer remediation** so fragile concepts are revisited before they decay.

### 4.4 Exam Preparation
- **Problem:** Students lack a unified, objective view of their readiness across a syllabus—struggling to track study effort, diagnose weak concepts from mistakes, calibrate difficulty, and turn weak areas into targeted extra practice.
- **Confirmed Response:** Provide syllabus-aware organization, **difficulty-based / performance-based / goal-based personalization**, detailed **wrong-answer feedback**, and deterministic **progress tracking** (study time, completed topics, quiz scores, accuracy, weak topics, improvement history, and Preparation Score).

### Segment-to-Problem Hypothesis Matrix *(Unvalidated — Pending Research)*

| Core Problem | School (Classes 6–12) *(Hypothesis)* | UG/PG College *(Hypothesis)* | Competitive Exam Aspirants *(Hypothesis)* |
| :--- | :--- | :--- | :--- |
| **Understanding** | Simplifying textbook concepts; cross-language (`EN`/`HI`) clarity | Synthesizing dense lecture slides & technical readings | Clarifying conceptual fundamentals across large syllabi |
| **Revision** | Chapter-wise summaries & formula sheets before tests | Fast turnaround from lecture decks to exam-week notes | Systematic cycling across many subjects and old notes |
| **Memory Retention** | Retaining definitions, dates, reactions, and core formulas | Retaining module-level frameworks across a semester | Fighting long-term forgetting over multi-month prep |
| **Exam Preparation** | Structured practice across Easy/Medium/Hard questions | Self-testing against specific professor/course material | High-volume accuracy tracking, weak-concept drills, & pacing |

---

## 5. Confirmed Solution Architecture (User-Facing Decisions)

This section documents how the confirmed product decisions fit together into a coherent, end-to-end learning loop without locking unfinalized technical implementation choices.

### 5.1 Inputs & Outputs Flow

- **Study Inputs (Confirmed):** `.pdf` (extractable text), `.pptx`, `.docx`, pasted text/personal notes, and YouTube links (subject to accessible transcripts or another legitimate, technically supported method). Audio/video file uploads and legacy `.ppt`/`.doc` files are excluded from initial release; scanned/image-only PDFs without extractable text may be unsupported initially.
- **Learning Outputs (Confirmed):** Topic-wise summaries, structured notes, important definitions, key formulas, practice quizzes, flashcards, and personalized revision recommendations (alongside grounded Ask AI and downloadable PDF revision packs).

### 5.2 Personalization Model (Confirmed Dimensions)

Gyaani personalizes the study experience across three explicit axes:

1. **Difficulty-Based:** Practice adapts across difficulty levels (`Easy`, `Medium`, `Hard`) so students can build baseline confidence before attempting harder application or analysis questions.
2. **Performance-Based:** Recorded quiz scores, accuracy trends, flashcard recall ratings, and wrong-answer patterns drive weak-topic detection, wrong-concept tagging, and revision priority.
3. **Goal-Based:** Daily study goals and target exam/syllabus focus guide recommended next actions and study reminders.

### 5.3 Syllabus Handling (Confirmed Modes)

Gyaani supports three complementary ways to structure what a student needs to cover:

1. **Manual Entry:** Students can type, paste, or organize their own syllabus topics and chapter structure.
2. **AI-Assisted Detection:** Gyaani analyzes uploaded documents/notes/transcripts to automatically infer logical topics and map them into structured units.
3. **Exam / Board / University Selection:** Students can select an applicable exam, school board, or university framework to organize study materials and progress against recognized syllabus structures. *(Scope, maintenance model, and phased rollout of curated catalogs are flagged in Sections 6–9.)*

### 5.4 Wrong-Answer Feedback & Remediation Loop (Confirmed)

Whenever a student answers a practice question incorrectly (or partially correctly), Gyaani is designed to turn the mistake into a structured five-part remediation loop:

1. **Correct Answer:** Clearly display the verified correct response (or expected answer/rubric for short answers).
2. **Explanation:** Explain *why* the correct answer is right and clarify common misconceptions.
3. **Relevant Material:** Link or surface the grounded excerpt/topic/section from the student's uploaded material where the concept is covered.
4. **Weak-Concept Identification:** Flag the underlying concept or sub-topic so errors accumulate meaningfully toward weak-topic diagnostics.
5. **Additional Practice:** Offer targeted follow-up practice (e.g., similar questions, flashcards, or a focused mini-drill) on that weak concept.

### 5.5 Progress Tracking, Revision & Preparation Score (Confirmed)

- **Tracked Metrics:** Study time, completed topics, quiz scores, accuracy, weak topics, improvement history, and Preparation Score.
- **Revision Modes:** Students stay in control via **manual selection** (picking any topic/material), **AI recommendations** (prioritized next steps), and **spaced repetition** (timed recall queues).
- **Preparation Score Guardrails:** Computed deterministically from recorded assessment performance (never invented by AI), hidden behind a neutral insufficient-data state until a sufficient minimum amount of assessment data exists, and paired with explicit disclosures that readiness indicators do not guarantee examination success.

### 5.6 Languages, Accounts, Pricing, Privacy & Differentiation (Confirmed)

- **Languages:** Full support for **English** and **Hindi** outputs with independent input/output language selection (e.g., English input -> Hindi output and vice versa), preserving technical terms and mathematical formulas.
- **Accounts:** Google authentication and email/password authentication with persistent saved learning history.
- **Pricing:** Free for students with no subscriptions or paywalls, governed by transparent fair-use limits to keep operations sustainable.
- **Privacy:** Private student uploads by default, explicit opt-in consent required before any model training (never training on private uploads without consent), granular deletion controls (original files, generated materials, extracted text/indexes, and account), secure authentication, strict access control, and encryption in transit and at rest (with provider data-retention terms evaluated separately before provider selection).
- **Differentiation:** Unlike generic AI chatbots (which lack grounded study structure and spaced recall), static PDF summarizers (which stop at passive notes), or coaching-focused test banks (which ignore a student's own class notes and paywall features), Gyaani delivers an **accurate, personalized, end-to-end learning journey** tailored to the student's own materials.

---

## 6. Risk Analysis: Supporting Many Student Categories and Exam Patterns

While serving Classes 6–12, UG/PG students, and multiple competitive exam categories aligns with Gyaani's inclusive vision, supporting this breadth simultaneously introduces substantial product, technical, and operational risks:

| Risk ID | Risk Area | Description & Impact | Mitigation Direction |
| :--- | :--- | :--- | :--- |
| **SEG-RSK-01** | **UX & Onboarding Fragmentation** | A Class 7 student, a B.Tech student, and a UPSC/NEET aspirant have very different mental models, vocabulary, and workflows. Designing one interface for all patterns at once can create cluttered flows or generic UX that fits nobody well. | Keep the core study workspace universal and material-centric (Upload -> Kit -> Practice -> Revise), while treating exam/board/university selectors as lightweight, modular overlays rather than separate products. |
| **SEG-RSK-02** | **Syllabus & Catalog Maintenance Burden** | Maintaining accurate, up-to-date syllabi across Indian and international school boards (Classes 6–12), thousands of UG/PG university curricula, and diverse competitive exams (engineering, medical, management, government) requires continuous curation; stale syllabi erode student trust. | Prioritize **AI-assisted detection** and **manual syllabus entry** as universally reliable baselines; roll out curated exam/board/university templates incrementally via validated demand and structured metadata rather than attempting exhaustive coverage on Day 1. |
| **SEG-RSK-03** | **Divergent Exam & Question Patterns** | Entrance exams (e.g., assertion-reason, numerical/multi-correct, comprehension passages, caselets) differ sharply from school board short/long answers and university conceptual essays. Treating all exams identically can produce mismatched practice questions. | Ground initial MVP quiz formats in universal building blocks (MCQ, True/False, Short Answer across Easy/Medium/Hard) while explicitly validating exam-specific pattern extensions before promising exam-authentic simulation. |
| **SEG-RSK-04** | **Subject & Terminology Diversity (EN/HI)** | Bilingual expectations vary significantly: engineering/medical students often expect English technical terms inside Hindi explanations, whereas some school or humanities exams use formal Hindi terminology. | Preserve canonical technical terms and formulas consistently (`LR-004`, `LR-005`) and test Hindi output acceptability separately across school, STEM, and humanities cohorts. |
| **SEG-RSK-05** | **Evaluation & Grounding Complexity** | Measuring "accuracy" across dozens of exam styles and grade levels increases QA test-suite complexity, making hallucination or difficulty-calibration drift harder to detect. | Build modular evaluation benchmarks per core subject type (STEM formula-heavy, conceptual/text-heavy, fact/definition-heavy) rather than per individual exam name. |
| **SEG-RSK-06** | **Free-Tier Cost Amplification** | High-volume competitive exam aspirants and multi-course UG students generate significantly more AI requests (summaries, Q&A, extra practice on wrong answers) than casual learners, straining free hosting/inference budgets. | Enforce transparent, user-fair quotas across uploads, generation runs, and Ask AI / extra-practice drills while tracking per-segment usage telemetry during beta. |

---

## 7. Phased Validation Strategy (Preserving Approved Vision)

To validate assumptions rigorously **without narrowing or altering Gyaani's approved product vision**, Gyaani will apply a **phased validation strategy**. The vision remains serving school (Classes 6–12), UG/PG, and competitive exam students broadly; validation simply sequences *when and how* we gather evidence from each group and workflow.

### Phase V1: Qualitative Discovery Across Core Cohorts (Pre-Build / Early Prototype)
- **Objective:** Validate problem severity, study material formats, language workflows (`EN`/`HI`), and syllabus expectations before locking UX details.
- **Approach:** Conduct structured interviews and artifact walkthroughs with small, balanced cohorts representing the three confirmed groups:
  1. School students (Classes 9–12 as an initial school anchor, plus Classes 6–8).
  2. UG/PG college students (STEM and non-STEM courses).
  3. Competitive exam aspirants (sampling across at least 2–3 distinct tracks, e.g., engineering/medical + government/management).
- **Key Outputs:** Confirmed top input formats in real study routines, acceptable Hindi terminology style, and clarity expectations for the Preparation Score and wrong-answer feedback.

### Phase V2: Core End-to-End Loop Usability Testing (Interactive Prototype / Internal Alpha)
- **Objective:** Verify that the material-grounded end-to-end journey (*Upload -> Summaries/Notes/Formulas -> Quiz/Flashcards -> Wrong-Answer Feedback -> Spaced Revision*) is intuitive regardless of student category.
- **Approach:** Task-based usability testing using students' *own* real PDFs, PPTX slides, DOCX notes, and YouTube links across English and Hindi outputs.
- **Key Outputs:** Defect list for extraction/formatting edge cases (e.g., scanned PDFs, math formulas, Devanagari rendering), comprehension scores for wrong-answer remediation, and friction points in manual vs. AI-detected syllabus mapping.

### Phase V3: Cohort-Stratified Closed Beta (Advanced MVP Telemetry & Feedback)
- **Objective:** Measure actual retention, accuracy perception, and personalization utility across segments once the Advanced MVP is live in closed beta.
- **Approach:** Tag opt-in beta cohorts by self-selected student category (School / UG-PG / Competitive Exam) and track:
  - Input type distribution and failure rates (e.g., scanned PDFs, unavailable YouTube transcripts).
  - Completion of wrong-answer additional practice and spaced-repetition reviews.
  - Engagement with manual syllabus entry vs. AI-detected topics vs. exam/board/university selection.
  - Per-user AI generation consumption to calibrate transparent fair-use limits.
- **Key Outputs:** Evidence-backed calibration of Preparation Score thresholds, spaced-repetition intervals, and fair-use quotas.

### Phase V4: Targeted Expansion of Exam/Board/University Depth (Post-Validation)
- **Objective:** Deepen curated syllabus catalogs and specialized exam-pattern support based on validated demand rather than guesswork.
- **Approach:** Prioritize curated board/university/exam syllabus templates and exam-style question templates for the segments demonstrating highest active usage, retention, and clear unmet need in V3—while keeping the core platform accessible to all students.

---

## 8. Assumptions Register

All items below are **unvalidated assumptions** that must be tested through the Phased Validation Strategy (Section 7):

| ID | Assumption | Impacted Area | How to Validate |
| :--- | :--- | :--- | :--- |
| **ASM-01** | Students across Classes 6–12, UG/PG, and competitive exams already possess digital study materials (`.pdf`, `.pptx`, `.docx`, text notes, or YouTube links) rather than exclusively paper textbooks or handwritten notebooks. | Input Scope | V1 interviews + V3 upload/error telemetry (especially scanned PDF rejection rates). |
| **ASM-02** | A single, material-centric study workspace can serve all three student categories effectively without requiring separate segment-specific apps. | UX Architecture | V2 cross-cohort usability testing. |
| **ASM-03** | Students understand and accept that YouTube processing depends on accessible transcripts and that image-only/scanned PDFs may not be supported initially. | Onboarding & Expectations | V2 prototype testing of upload limits and error copy. |
| **ASM-04** | Providing wrong-answer feedback with relevant source material and immediate additional practice measurably improves concept mastery and perceived trust. | Pedagogy & Retention | V2 task tests + V3 follow-up drill accuracy improvement metrics. |
| **ASM-05** | Independent English/Hindi input-output selection (while keeping technical terms/formulas intact) meets the practical academic needs of bilingual students. | Language Support | V1/V2 bilingual output reviews with Hindi-preferring and English-medium students. |
| **ASM-06** | Students will value deterministic Preparation Scores more when the score is withheld until sufficient quiz data exists rather than shown prematurely. | Analytics & Trust | V2 comprehension testing of the insufficient-data state. |
| **ASM-07** | AI-assisted topic detection combined with manual syllabus entry satisfies most initial syllabus-organization needs even while curated exam/board/university catalogs are rolled out incrementally. | Syllabus Handling | V2/V3 usage comparison across the three syllabus modes. |
| **ASM-08** | Transparent fair-use limits will be acceptable to students as long as core features remain 100% free with no paywalls. | Pricing & Retention | V1 expectation checks + V3 quota-hit feedback analysis. |

---

## 9. Open Questions and Unresolved Decisions

| ID | Open Question | Related Decision(s) | Why It Matters |
| :--- | :--- | :--- | :--- |
| **TU-OQ-01** | **Exam/Board/University Selection Scope in Initial Release:** Which specific school boards, university structures, or competitive exams (if any) will have pre-populated syllabus templates at initial launch versus relying primarily on manual entry and AI-assisted detection? | Syllabus Handling (#6), Multi-Segment Risk | Prevents building an unmaintainable catalog while honoring the confirmed 3-mode syllabus model. |
| **TU-OQ-02** | **Study Time Measurement Definition:** How should "study time" be measured accurately and ethically (e.g., active quiz/flashcard interaction time vs. open-tab duration with idle timeouts) so analytics are meaningful and not inflated? | Progress Tracking (#7) | Ensures study-time analytics reflect real learning effort. |
| **TU-OQ-03** | **Minimum Assessment Threshold for Preparation Score:** What minimum number of completed questions, quizzes, or covered topics is required before displaying a numeric Preparation Score instead of the neutral insufficient-data state? | Progress Tracking (#7) | Avoids misleading readiness scores on tiny sample sizes (aligns with `PRD.md` `OQ-07`). |
| **TU-OQ-04** | **Wrong-Answer Additional Practice Mechanics & Quotas:** Should "additional practice" triggered after a wrong answer pull from pre-generated reserve questions/flashcards or generate new targeted drills on demand, and how does this count toward fair-use limits? | Wrong-Answer Feedback (#9), Pricing/Fair Use (#12) | Balances immediate pedagogical remediation against AI inference cost controls. |
| **TU-OQ-05** | **Competitive Exam Question-Pattern Depth:** Beyond universal MCQ, True/False, and Short Answer formats, when (if at all) should specialized exam patterns (e.g., assertion-reason, numerical-value, multi-select, comprehension passages) be introduced? | Target Users (#1), Differentiation (#14) | Clarifies initial MVP boundaries vs. post-validation exam-specific enhancements. |
| **TU-OQ-06** | **School Segment Guardrails (Minors / Classes 6–12):** What age-appropriate UX, privacy notice readability, or guardian/consent considerations apply for younger school students (e.g., Classes 6–8)? | Target Users (#1), Privacy (#13) | Ensures privacy disclosures and consent flows are appropriate and compliant for younger learners. |
| **TU-OQ-07** | **Notes vs. Summaries Distinction in UX:** How should "notes" and "summaries" be differentiated cleanly in the UI so students understand when to use each without redundant AI output? | Learning Outputs (#4) | Keeps the study workspace minimal, clear, and token-efficient. |
| **TU-OQ-08** | **Goal-Based Personalization Granularity:** Which goal types should be supported initially (e.g., daily time/question targets, target exam/test date, target syllabus completion) and how should missed daily goals adjust recommendations without causing student burnout? | Personalization (#5), Revision (#8) | Ensures supportive, non-punitive pacing aligned with Gyaani's warm, distraction-free brand. |
| **TU-OQ-09** | **Hindi Terminology Style Across Segments:** For Hindi output, should Gyaani default to everyday academic Hindi with English technical terms in parentheses/inline, or offer a formal-Hindi toggle for Hindi-medium board/competitive exams? | Languages (#10) | Directly affects comprehension and exam alignment for Hindi-medium learners. |
| **TU-OQ-10** | **Validation Cohort Recruitment & Success Thresholds:** How will V1–V3 student participants be recruited across Classes 6–12, UG/PG, and competitive exams, and what qualitative/quantitative signals will gate expansion into Phase V4? | Phased Validation Strategy | Operationalizes research without blocking incremental engineering progress. |
