# AI Model & Inference Strategy: Gyaani (ज्ञानी)

**Tagline:** *Learn Smarter. Remember Better.*

---

## 1. Document Metadata, Purpose, Boundaries & Explicit Disclaimers

| Attribute | Value |
| :--- | :--- |
| **Product Name** | Gyaani (ज्ञानी) |
| **Document Title** | Free-First AI Model & Inference Strategy — Phase 1, Task 1.9 |
| **Roadmap Phase** | Phase 1: Product Planning & Architecture (14-Phase Project Roadmap) |
| **Version** | `0.1.0` (Initial Draft — Pending Independent Review) |
| **Status** | Draft — Pending Review & Approval |
| **Last Updated** | 2026-12-21 |
| **Release Target** | Day-One Production-Ready Launch Gate (`MVP-001`–`MVP-053`, `MEM-001`–`MEM-005`) |
| **Selection Boundary** | Actual model selection, live pricing/quota verification, and runtime benchmarking are **Deferred to Phase 7** (`Core AI Learning Engine`) |

### 1.1 Document Purpose

This document defines Gyaani's **free-first AI model architecture, workload profiles, API vs. local inference strategy, tiered routing design, swappable adapter contracts, privacy/retention evaluation criteria, and Phase 7 benchmarking plan** aligned with all approved Phase 1 specifications (`Tasks 1.1–1.8`). It governs *how* Gyaani evaluates, isolates, routes, caches, and verifies AI capabilities without prematurely locking fragile or unbenchmarked model vendors.

### 1.2 Explicit Disclaimers

> [!WARNING]
> **Planning & Evaluation Strategy — Not Benchmarked Results or Verified Pricing:**
> 1. **No Live Benchmarks or API Calls Performed:** Zero model evaluations, live inference calls, accuracy measurements, or latency benchmarks have been executed during Task 1.9.
> 2. **No Verified Live Pricing or Guaranteed Free-Tier Quotas:** Hosted free-tier APIs, rate limits, model availability, deprecation schedules, and token pricing fluctuate frequently and are **not** verified live here. All quotas and pricing must be re-verified directly against provider terms in **Phase 7** (and prior to public launch).
> 3. **No Premature Model Lock-In:** Specific model families, hosted providers, embedding dimensions, and OCR/HWR engines are **not** finalized here. Actual model selection is strictly **`Deferred` to Phase 7** (`OQ-01`, `MVP-UNR-02`–`03`).
> 4. **No Unverified Zero-Data-Retention Claims:** Contractual **data retention** (abuse-monitoring logs, prompt caching, transient storage) is evaluated **separately** from **no-training** guarantees (`PDR-009`). Gyaani must never claim zero-data-retention unless contractually supported and verified for the chosen provider and tier.
> 5. **No Deterministic Core Replacement:** LLMs never replace deterministic backend logic for **permissions, Preparation Scores, weak-topic thresholds, spaced-repetition intervals, negative marking, XP anti-abuse rules, or deletion enforcement** (`ARCH` Sec. A.4, `PRD` `AIR-007`).

### 1.3 Scope & Boundaries

**In Scope:**
- Day-One AI workload inventory and task profiles (including all 5 teaching modes).
- API vs. local inference analysis reconciled against the **Windows 11 / 8 GB RAM / 512 GB SSD** constraint (`NFR-008`).
- Tiered routing architecture, adapter interfaces, caching/deduplication, token budgeting, retries, and graceful degradation.
- Separate privacy checklist for provider **no-training** vs. **data-retention** policies, plus `MEM-004` / `THR-AI-*` guardrails.
- Structured Phase 7 evaluation/benchmarking plan, dataset categories, and pass/fail scoring rubric.
- Preserved open questions, deferred items, Phase 4 `pgvector` dependency notes, Task 1.9 acceptance criteria, and Phase 7 exit gates.

**Out of Scope:**
- Application source code, prompt templates, SDK configs, API keys, model weights, Dockerfiles, or SQL DDL.
- Package installation or live provider account provisioning.
- Final numerical fair-use quotas (`MVP-UNR-15` / `OQ-09`) or final legal/DPA sign-offs.

### 1.4 Decision Classification Taxonomy

| Tag | Meaning |
| :--- | :--- |
| **`Approved`** | Explicitly finalized in an approved Phase 1 document (`Tasks 1.1–1.8`). |
| **`Proposed`** | Recommended strategy, routing pattern, adapter design, or evaluation rule awaiting formal approval. |
| **`Open Question`** | Unresolved decision, unvalidated cutoff/threshold, or pending provider/policy choice. |
| **`Deferred`** | Explicitly assigned to **Phase 7** (model selection, live pricing/quotas, benchmarks) or another downstream phase. |
| **`Assumption`** | Unvalidated premise about API availability, Devanagari/Hinglish capability, or dev/runtime constraints requiring Phase 7 validation. |

### 1.5 Authoritative Source Documents

| Short Alias | Source Document | Version / State | Role in Task 1.9 |
| :--- | :--- | :--- | :--- |
| **`PRD`** | [PRD.md](file:///d:/Project/gyaani/PRD.md) | `v0.2.0` | `AIR-001`–`009`, `LR-001`–`006`, `PDR-006`/`009`/`010`, `NFR-008`, `OQ-01`/`09`/`12`. |
| **`TUP`** | [TARGET_USERS_AND_PROBLEMS.md](file:///d:/Project/gyaani/TARGET_USERS_AND_PROBLEMS.md) | Initial approved version | Segment needs, `TU-OQ-06`/`09`. |
| **`MVP`** | [MVP_SCOPE.md](file:///d:/Project/gyaani/MVP_SCOPE.md) | `v0.1.4` | Day-One AI/OCR/HWR/visual/teaching-mode requirements, `MEM-001`–`005`, `MVP-UNR-02`–`03`. |
| **`ARCH`** | [SYSTEM_ARCHITECTURE.md](file:///d:/Project/gyaani/SYSTEM_ARCHITECTURE.md) | `v0.1.2` | 10 logical AI services (Sec. E.1), grounding/uncertainty (E.2), cost controls (M). |
| **`COMM`** | [FRONTEND_BACKEND_AI_COMMUNICATION.md](file:///d:/Project/gyaani/FRONTEND_BACKEND_AI_COMMUNICATION.md) | `v0.1.1` | `AIProviderAdapter`, Ask AI JSON/SSE, Doubt Solver, `202` jobs, `chunk_id` validation. |
| **`DB`** | [DATABASE_SCHEMA_AND_RELATIONSHIPS.md](file:///d:/Project/gyaani/DATABASE_SCHEMA_AND_RELATIONSHIPS.md) | `v0.1.2` (`b6d715a`) | `AI_CONVERSATION`, `AI_MESSAGE`, `DOUBT_INTERACTION`, `AI_USAGE_LOG`, `SOURCE_CITATION`, `INDEX_SYNC_RECORD`. |
| **`SEC`** | [SECURITY_PRIVACY_AND_THREAT_MODEL.md](file:///d:/Project/gyaani/SECURITY_PRIVACY_AND_THREAT_MODEL.md) | `v0.1.0` (`b83939f`) | `THR-AI-01`–`07`, `THR-MEM-01`–`06`, `THR-DOS-01`, `GATE-AI-01`, `GATE-MEM-01`. |
| **`STACK`** | [TECH_STACK_AND_PACKAGES.md](file:///d:/Project/gyaani/TECH_STACK_AND_PACKAGES.md) | `v0.1.0` (`f0f1c8f`) | `pgvector` + FTS strategy, `httpx` async adapters, Task 1.9 deferral boundary. |
| **`ROAD`** | [PROJECT_ROADMAP.md](file:///d:/Project/gyaani/PROJECT_ROADMAP.md) | Updated `2026-12-21` | Phase 1 progress (`8/10 Completed`; `Task 1.9` active/unblocked). |
| **`TASK`** | [CURRENT_TASK.md](file:///d:/Project/gyaani/CURRENT_TASK.md) | Updated `2026-12-21` | Task 1.8 closure (`f0f1c8f`, tracking closure `71d6c47`) & Task 1.9 scope. |
| **`DEC`** | [DECISIONS.md](file:///d:/Project/gyaani/DECISIONS.md) | Updated `2026-12-21` | Approved vs. proposed/open/deferred register. |
| **`CTX`** | [PROJECT_CONTEXT.md](file:///d:/Project/gyaani/PROJECT_CONTEXT.md) | Updated `2026-12-21` | Living project synthesis. |

---

## 2. Day-One AI Workloads & Task Profiles

### 2.1 AI Workload Matrix (`WL-01` – `WL-11`)

Every Day-One AI workload maps to its input/output contract, execution mode, bilingual/math sensitivity, grounding rule, and suggested routing tier (`Proposed` routing; `Approved` functional requirements):

| Workload ID | Workload / Capability | Input → Output Format | Latency & Execution Mode | Structured Output Needs | EN / HI / Hinglish & LaTeX Needs | Grounding, Provenance & Privacy | Suggested Tier (`Proposed`) |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **WL-01** | **Topic/Section Identification & Study Kit Generation** (summaries, notes, definitions, formulas) | `EXTRACTED_CHUNK[]` + `output_language` + `teaching_mode` → Topics, summaries, notes Markdown, definitions, LaTeX formulas, `chunk_id[]` | Low sensitivity; **Async `202` job** (`60–180s` worker budget) | Strict JSON schema per topic/artifact; empty-state allowed when no formulas exist (`FR-013`) | `EN->EN`, `HI->HI`, `EN->HI`, `HI->EN`; preserve canonical terms & exact LaTeX/units (`LR-003`–`005`) | Strict source grounding; validated `chunk_id` citations (`AIR-001`–`002`) | **Primary/Balanced** *(long-doc topic segmentation may use Fast/Lightweight)* |
| **WL-02** | **Quiz & Question Generation** (MCQ, True/False, Short Answer, difficulty levels, exam patterns) | Scoped chunks + `exam_pattern_id` + format/difficulty/count → Questions, options, answer key, rubric, explanation, 5-part remediation metadata, `chunk_id[]` | Low sensitivity; **Async `202` job** | Strict JSON schema (`stem`, `options`, `correct_answer`, `rubric`, `marking_rule`, `weak_concept_tag`) | Full `EN`/`HI` & exact math/scientific symbols; zero ambiguity (`AIR-005`) | Always tagged **`ai_generated`** (never `verified_pyq`, `MVP-052`); prompt confirmation if exam pattern uncertain/outdated | **Primary/Balanced** *(complex JEE/GATE/UPSC numericals → Strong tier candidate)* |
| **WL-03** | **Rubric-Based Short-Answer Grading** | Pre-generated expected answer/rubric + student answer (untrusted delimited data) → Outcome (`correct`/`partial`/`incorrect`), numeric score, concise feedback | Medium sensitivity; **Sync** (`15–30s` timeout) | Strict bounded JSON enum + score range + rationale | Evaluate semantic equivalence in `EN`, `HI`, or mixed Hinglish (`AIR-006`) | Prompt-injection hardened (`THR-AI-02`); feeds deterministic Preparation Score (LLM never computes overall score) | **Fast/Lightweight** *(escalate ambiguous/complex math proofs → Primary)* |
| **WL-04** | **Flashcard Generation** | `EXTRACTED_CHUNK[]` + topic IDs + `output_language` → Front prompt / back answer cards + `chunk_id[]` | Low sensitivity; **Async `202` job** | Strict JSON array (`front`, `back`, `topic_id`, `chunk_id[]`) | Concise Devanagari/English active-recall pairs; preserved LaTeX formulas | Source-grounded; edits preserve stable `flashcard_id` & `REVISION_SCHEDULE` (`DB` Sec. 7) | **Fast/Lightweight** |
| **WL-05** | **Source-Grounded Ask AI** (`Individual` vs. `Group` mode) | Question + retrieved `Top-K` chunks + `teaching_mode` + (`USER_MEMORY_ENTRY` iff `individual`) → Markdown answer, follow-up prompt, validated `chunk_id[]`, `generation_status` | **High sensitivity**; Sync JSON (`stream: false`) or **optional SSE** (`stream: true`, `15–30s`) | Strict JSON envelope (or SSE `delta` + verified `completed` payload) | All 4 `EN`/`HI` I/O pairs; Devanagari + LaTeX preserved | Strict **`MEM-004`** isolation: `group` omits all private memory/analytics (`private_memory_applied = false`); `insufficient_context` refusal (`FR-026`) | **Primary/Balanced** *(simple factual lookups → Fast; deep proofs → Strong)* |
| **WL-06** | **Teaching Mode Controller** (5 finalized modes) | Mode enum + base prompt policy + workload context → Policy-scoped system instructions & response schema constraints | Inline orchestration (zero extra model call) | Enforced output structure per mode (see Sec. 2.2) | Applies equally to `EN` and `HI` | Preserves grounding & uncertainty rules across **all 5 modes** (`MVP-003`) | **Orchestrator Rule** *(no separate LLM call)* |
| **WL-07** | **Multimodal AI Doubt Solver** (typed, image, handwritten, equation, diagram) | Typed text and/or image + optional workspace chunks + `ai_context` → Recognized input, OCR confidence, step-by-step solution, concepts, calculations, simpler explanation, similar practice, `chunk_id[]` | Medium-High sensitivity; **Sync** (typed) or **Async `202`** (heavy vision) | Strict JSON matching `COMM` Sec. 7.3 (`uncertainty_notice`, `ocr_confidence`, structured steps) | `EN`/`HI`/Hinglish + handwritten equations/diagrams | Low OCR confidence triggers `uncertain` + edit prompt (`MVP-049`); `group` omits private memory (`MEM-004`) | **Strong/Multimodal** *(typed simple doubts → Primary)* |
| **WL-08** | **Multilingual Embeddings & Hybrid RAG** | `EXTRACTED_CHUNK` / query text → Fixed-dimension dense vector (stored with `pgvector` + FTS `tsvector`/`pg_trgm`) | Batch ingestion: Async; Query embed: **Very High sensitivity** (`<1–2s` target) | Numeric float vector (dimension **`Deferred` to Phase 7** / `AI-OQ-01`) | Must support cross-lingual retrieval (`EN` query ↔ `HI` chunk & vice versa) | Mandatory `workspace_id` + permission filter inside query (`THR-AUTHZ-03`, `THR-AI-04`) | **Embedding Adapter** *(dedicated lightweight embedding model)* |
| **WL-09** | **Scanned PDF / Image OCR** | Bounded-DPI rasterized PDF page or image bytes → Extracted UTF-8 text, layout/reading order, per-region confidence | Low sensitivity; **Async `202` job** | Text + layout segments + `ocr_confidence` (`0.0–1.0`) | Must handle printed **Devanagari (Hindi)**, **Latin (English)**, and equations | Low confidence flags `has_low_confidence_warning = true` (`MVP-006`); raw bytes purged if `retain_original = false` (`PDR-002`) | **OCR Adapter** *(dedicated vision/OCR model)* |
| **WL-10** | **Handwriting Recognition (HWR)** | Handwritten note/doubt image/PDF → Normalized UTF-8 text, LaTeX-candidate equations, per-chunk confidence | Low (notes) / Medium (doubt); **Async `202`** | Text + equation candidates + `ocr_confidence` | **Devanagari + Latin + mixed Hinglish** handwriting (`MVP-006`) | Always surfaces editable warning on poor legibility; never fabricates illegible content (`AIR-008`, `MVP-049`) | **Strong/Multimodal or HWR Adapter** |
| **WL-11** | **Visual Learning Spec & Recommendation Rationale** *(supports `ARCH` E.1 #7, #10)* | Scoped chunks / deterministic 4-signal revision metrics → Declarative JSON `structured_spec` (9 visual formats) or concise ranking rationale | Low sensitivity; **Async `202`** (visuals) / Sync (rationale) | Strict JSON DAG/chart/node-edge schema + `alt_text` (**no raw HTML/SVG**, `THR-AI-07`) | Labels in `EN`/`HI` preserving formulas | Grounded in `chunk_id`s; deterministic analytics compute priority signals first (`APR-005`) | **Primary/Balanced** (visuals) / **Fast/Lightweight** (rationale) |

### 2.2 Five Finalized Teaching Modes (`Approved` — `MVP-002`–`003`, `ARCH` E.1 #6)

| Teaching Mode | Pedagogical Behavior | Key Prompt / Schema Constraint | Grounding & Uncertainty Rule |
| :--- | :--- | :--- | :--- |
| **Explain Mode** | Clear, step-by-step conceptual explanation with relatable examples grounded in source. | Structured sections: intuition → core explanation → worked example → citations. | Must disclose gaps rather than inventing examples contradicting source text. |
| **Deep Learning Mode** | Rigorous first-principles depth, derivations, assumptions, and edge cases. | Higher token budget allowed; explicit derivations preserving LaTeX notation. | Routes to Primary/Strong tier where needed; refuses unsupported external theorems. |
| **Socratic Mode** | Guided questioning to stimulate active student reasoning instead of immediate answer reveal. | Returns concise hint + `follow_up_prompt` guiding the next step (`COMM` Sec. 7.1). | Must still cite permitted source context when anchoring hints. |
| **Exam Mode** | Concise, high-yield exam framing aligned with marking expectations and key takeaways. | Bullet density, key terms/formulas, common traps (no rank/exam guarantees). | Never mislabels AI-created practice items as official PYQs (`MVP-052`). |
| **Quick Revision Mode** | Ultra-concise bullet recall, definitions, and formula summaries. | Tight output token cap; fast/low-cost friendly. | Preserves exact units, conditions, and verified chunk references. |

---

## 3. API vs. Local Inference Strategy

### 3.1 Reconciling `PyTorch` / `Hugging Face` References with 8 GB RAM (`NFR-008`)

Earlier planning documents (`PRD.md` Sec. 2, `MVP_SCOPE.md` Sec. 6.2) mention **PyTorch** and **Hugging Face** as candidate technologies, while simultaneously locking a hard development-environment constraint: **Windows 11, 8 GB RAM, 512 GB SSD** (`PRD` `NFR-008`, `RSK-06`, `MVP` Sec. 6.1).

- **Approved Constraint:** Local development and automated testing **must not** require GPU acceleration or running large language models, heavy OCR neural weights, or multi-GB ML stacks locally.
- **Proposed Resolution:**
  1. Keep **`PyTorch` and local neural model weights strictly excluded from the base backend runtime** (`STACK` Sec. 4.1, 6.2).
  2. Treat **Hugging Face** as an optional *source of open-weight model references* (e.g., for hosted serverless inference APIs or future self-hosted GPU deployments) rather than mandatory local downloads on 8 GB RAM laptops.
  3. Provide a **zero-cost deterministic Mock/Stub Adapter** for local dev and CI unit/integration tests so engineers develop UI, RBAC, citations, and workflows offline with near-zero RAM and zero API token spend (`Proposed`).

### 3.2 Inference Execution Options Comparison

| Option | Best Suited Workloads | Local Dev / RAM Impact (Windows 11, 8 GB) | Free-First / Cost Reality | Risks & Tradeoffs | Tag |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **1. Hosted Free-Tier APIs** *(primary MVP path)* | LLM generation (`WL-01`–`05`, `WL-11`), embeddings (`WL-08`), vision/OCR/HWR (`WL-07`, `WL-09`–`10`) | **Minimal** (~0 extra MB local RAM; HTTP calls via `httpx`) | Zero upfront cost while within free quotas; **never assumed unlimited or permanent** (`PRD` Sec. 18) | Rate limits (`429`), model deprecations, cold starts, stricter **retention/no-training** scrutiny (`PDR-009`) | `Proposed` |
| **2. Low-Cost Paid Fallback APIs** *(optional safety valve)* | Overflow when free tier throttles/degrades or for hard multimodal/HWR edge cases | **Minimal** (~0 extra MB local RAM) | Pay-per-token (bounded by strict fair-use quotas & budget alarms; **opt-in funding decision**) | Requires funding/donation/budget cap; never silently charges beyond cap | `Proposed` / `Open Question` *(budget policy)* |
| **3. Lightweight Local Non-LLM Utilities** *(always local)* | PDF/DOCX/PPTX parsing, chunking, token estimation, image resize/DPI caps, regex/LaTeX cleanup, FTS (`pg_trgm`), deterministic analytics/SR/XP | **Low** (~50–200 MB RAM) | **$0** recurring inference cost; zero external data transfer | Deterministic only; cannot handle scanned OCR/HWR or semantic reasoning | `Proposed` |
| **4. Heavy Local Neural Models** *(e.g., local LLMs, large Whisper/OCR/PyTorch stacks)* | None for Day-One dev/MVP | **Prohibitive** (typically 4–16+ GB RAM/VRAM; triggers Windows swap/OOM) | Zero API fee *only* if hardware already owned; costly cloud GPU otherwise | Violates `NFR-008` and free-tier PaaS caps (`512 MB–1 GB` RAM) | **Excluded for Day-One** (`Deferred` post-launch) |

### 3.3 Practical Free-First Realities (`Assumption` — Verify in Phase 7)

1. **No Unlimited Free Inference Assumption:** Public free API tiers routinely impose per-minute/per-day request limits (RPM/RPD), token-per-minute caps (TPM), reduced context windows, or policy clauses allowing training on free-tier inputs.
2. **Privacy Filter Before Free-Tier Selection:** A free-tier provider that mandates model training on student uploads **must be rejected** for private student data unless a compliant no-training tier/alternative exists (`PDR-006`, `PDR-009`).
3. **Resilience Over Single-Vendor Free Tiers:** Designing for **two privacy-compatible adapters** (primary + fallback) protects Gyaani against sudden free-tier removals or `429`/`5xx` outages (`PRD` `RSK-01`).
4. **Budget Kill-Switch (`Proposed`):** Enforce per-user fair-use quotas (`MVP-UNR-15`) plus a global daily token/OCR-page circuit breaker so abuse can never trigger runaway costs or starve normal students.

---

## 4. Candidate Model Categories, Tiered Routing & Adapter Boundaries

### 4.1 AI Orchestration & Tiered Routing Architecture

```mermaid
flowchart TD
    Caller["FastAPI Endpoint / Async Worker"]
    Guard["Pre-Call Guard: Authz + Fair-Use Quota + MEM-004 Privacy Filter"]
    Cache{"Content-Hash / Prompt Cache Hit?"}
    Router["Tiered Model Router (by Workload + Mode + Input Complexity)"]

    T1["Tier 1: Fast / Lightweight (Flashcards, Grading, Rationale, Triage)"]
    T2["Tier 2: Primary / Balanced (Kits, Quizzes, Ask AI, Visual Specs)"]
    T3["Tier 3: Strong / Multimodal (Doubt Solver Images, HWR, Complex Proofs)"]
    T4["Tier 4: Fallback / Circuit-Breaker (Privacy-Compatible Secondary Provider)"]

    Adapt["Swappable Adapters: LLM | VisionDoubt | Embedding | OCR | Handwriting"]
    Post["Post-Processor: JSON Schema Check + chunk_id Allowlist + AI_USAGE_LOG (No Payload)"]

    Caller --> Guard --> Cache
    Cache -->|"Hit"| Post
    Cache -->|"Miss"| Router
    Router --> T1 & T2 & T3
    T1 & T2 & T3 -->|"429 / 5xx / Circuit Open"| T4
    T1 & T2 & T3 & T4 --> Adapt --> Post
```

### 4.2 Four Tiered Routing Profiles (`Proposed` — Specific Models `Deferred` to Phase 7)

| Tier | Workload Mapping | Required Capability Profile | Routing & Cost Policy | Illustrative Category *(Non-Binding)* |
| :--- | :--- | :--- | :--- | :--- |
| **Tier 1: Fast / Lightweight** | `WL-03` (simple rubric grading), `WL-04` (flashcards), `WL-11` (recommendation rationale), topic pre-tagging, `Quick Revision` short turns | Low latency, cheap/high-RPD free quota, reliable structured JSON, basic EN/HI support | **Default first choice** for high-volume structured tasks to maximize free-tier headroom | Small instruction-tuned hosted model / compact open-weight served via API |
| **Tier 2: Primary / Balanced** | `WL-01` (study kits), `WL-02` (quizzes), `WL-05` (Ask AI), `WL-11` (9 visual JSON specs), standard typed `WL-07` | Strong instruction following, solid **Devanagari (Hindi) + Hinglish + LaTeX**, reliable citation adherence, medium-long context | Workhorse tier handling majority of academic generation & grounded Q&A | Mid-sized general-purpose multilingual hosted LLM |
| **Tier 3: Strong / Multimodal** | `WL-07` (images, handwritten equations, diagrams), `WL-10` (complex HWR), escalated hard STEM/proof queries (`Deep Learning` / complex `WL-02`–`03`) | Strong vision/OCR understanding, multi-step math reasoning, mixed Devanagari-Latin-math extraction, calibrated uncertainty | **Strictly gated** by complexity heuristic or user modality + tighter fair-use caps to avoid exhausting scarce quotas | Frontier/multimodal vision-language API or specialized math/OCR endpoint |
| **Tier 4: Fallback / Circuit-Breaker** | Backup for **Tier 1–3** on sustained `429`/`5xx`/timeouts | Must pass **same `PDR-009` privacy/no-training check** as primary; acceptable EN/HI + JSON baseline | Activated automatically when primary circuit breaker opens; if fallback also unavailable → return `503 AI_PROVIDER_UNAVAILABLE` (`retryable: true`) | Secondary hosted provider or open-weight serverless inference provider |

*(Dedicated non-LLM specialized tiers handle **`WL-08` Embeddings** [multilingual dense vector model] and **`WL-09` Printed OCR** [document OCR API/service]. Actual named models and live quotas are strictly **`Deferred` to Phase 7**.)*

### 4.3 Swappable Backend Adapter Interfaces (`Proposed` — Extends `COMM` Sec. 6.1)

**Rule (`Approved`):** Frontend **never** calls any AI/OCR/HWR/embedding provider directly (`ARCH` Sec. A.4, `COMM` Sec. 2.1, `THR-AI-05`). Every adapter sits behind the internal backend `AIOrchestration` module and declares standardized capability & privacy metadata:

- **Common Adapter Metadata Contract:** `provider_id`, `model_tier`, `supported_modalities`, `supports_devanagari`, `supports_math_latex`, `max_context_tokens`, `timeout_ms`, `no_training_contract_status`, `retention_policy_ref`, `cost_tier`.
- **Five Logical Adapter Interfaces:**
  1. **`LLMAdapter`:** `generate_structured(prompt_bundle, json_schema, timeout_ms, stream_cb?)`, `grade_short_answer(rubric_bundle, student_answer_block, json_schema, timeout_ms)`.
  2. **`VisionDoubtAdapter`:** `analyze_multimodal(prompt_bundle, media_inputs, json_schema, timeout_ms)` (handles diagram/equation/handwritten Doubt Solver inputs).
  3. **`EmbeddingAdapter`:** `embed_texts(chunks, task_type, timeout_ms)` (returns fixed-dimension float vectors + model profile tag for safe re-indexing).
  4. **`OCREngineAdapter`:** `extract_ocr(page_or_image_bytes, languages=["en", "hi"], timeout_ms)` (returns text, reading order, layout blocks, per-region confidence).
  5. **`HandwritingAdapter`:** `extract_handwriting(image_bytes, scripts=["Devanagari", "Latin"], timeout_ms)` (returns normalized text, equation candidates, confidence flags; may share a multimodal vision adapter after Phase 7 benchmarking).
  6. *(Dev/CI Utility)* **`MockAIAdapter`:** Deterministic fixture responses matching all 5 interfaces for Windows 11 / 8 GB RAM dev and automated CI tests (`$0` token spend).

### 4.4 Caching, Deduplication, Token Budgeting, Retries & Graceful Degradation

| Control Mechanism | Design Strategy | Linked Spec | Tag |
| :--- | :--- | :--- | :--- |
| **Extraction & Chunk Reuse** | Parse/OCR a `SOURCE_ASSET` **once**, keying by `content_sha256` (within the authorized workspace scope — never cross-tenant cache leaking!). Reuse stored `EXTRACTED_CHUNK`s when generating in a second language (`EN` → `HI`) or creating new quizzes/flashcards. | `PRD` Sec. 18; `ARCH` Sec. M; `DB` Sec. 5.1 | `Approved` *(reuse)* / `Proposed` *(workspace-scoped hash)* |
| **Safe Prompt/Response Caching** | Cache identical deterministic/idempotent requests (e.g., identical `(workspace_id, source_hashes, output_language, teaching_mode, artifact_type, prompt_version)`) — **never** cache across different users' `individual` memory contexts or across workspaces (`MEM-004`). | `ARCH` Sec. M; `SEC` `THR-AUTHZ-03` | `Proposed` |
| **Token & Context Budgeting** | Hybrid RAG bounds retrieved `Top-K` chunks strictly to a per-workload token ceiling; `EXTRACTED_CHUNK.token_count` estimates budget pre-call (`DB` Sec. 5.2); compact single-turn prompts for grading/flashcards; truncate history cleanly for long chats. | `ARCH` Sec. M; `COMM` Sec. 6.2 | `Approved` |
| **Timeouts, Backoff & Circuit Breaker** | Interactive calls: `15–30s` timeout; async OCR/generation workers: `60–180s` timeout (`COMM` Sec. 12.2). Transient `429`/`5xx` retry with bounded exponential backoff + full jitter (max attempts capped). Consecutive failures trip circuit breaker (`open` → cooldown → `half_open` probe) routing to Tier 4 fallback. | `COMM` Sec. 6.2–6.3, 12.2 | `Approved` |
| **Schema Repair & Partial Completion** | Malformed JSON gets at most 1–2 schema-repair retries before failing cleanly (`502 AI_OUTPUT_INVALID`). Multi-artifact study kits persist valid completed artifacts as `partial` without wiping valid output (`COMM` Sec. 6.3). | `COMM` Sec. 6.3 | `Approved` |
| **SSE Cancellation & Offline Degradation** | Optional Ask AI SSE (`stream: true`) detects client `AbortController` disconnect (`request.is_disconnected()`), cancels upstream call, skips persisting incomplete turns, and logs partial tokens. When offline, Ask AI, Doubt Solver, Group AI, and generation are cleanly disabled (`MVP-047`). | `COMM` Sec. 7.1, 10.1 | `Approved` *(offline)* / `Proposed` *(SSE)* |
| **Usage Accounting (No Payload)** | Every call writes sanitized `(user_id, workspace_id, feature, provider_id, model_tier, input_tokens, output_tokens, ocr_pages, latency_ms, request_id)` to `AI_USAGE_LOG` — **zero** raw prompts, document text, or student answers. | `DB` Sec. 7.5; `SEC` Sec. 6.1 | `Approved` |

---

## 5. Privacy, Data-Retention & No-Training Evaluation Criteria

### 5.1 Separate Provider Evaluation Checklist (`Approved` Principle — `PDR-009`, `OQ-01`)

Every candidate LLM, embedding, OCR, and HWR provider (both **primary** and **fallback**) must pass **both** Gate A and Gate B **separately** in Phase 7 before selection. Passing Gate A **never** implies passing Gate B:

#### Gate A: Model Training & Fine-Tuning Terms
| Check ID | Question to Verify Against Written Provider Terms | Pass Criterion | Status |
| :--- | :--- | :--- | :--- |
| **PRV-TRN-01** | Does the provider use API prompts, uploaded PDFs/images, or outputs to train or improve models on this **exact tier** (free vs. paid)? | Explicitly **"No"** (opt-out by default, or contractually disabled) without requiring hidden enterprise plans (`PDR-006`, `MEM-005`). | `Deferred` *(verify Phase 7)* |
| **PRV-TRN-02** | Are human annotators allowed to read submitted student content for quality review/RLHF? | Explicitly **"No"** for standard API traffic (or clearly disclosed/excluded). | `Deferred` *(verify Phase 7)* |
| **PRV-TRN-03** | Do free-tier terms differ from paid-tier terms regarding training rights? | Verified directly on the **exact tier Gyaani will call** (never assume paid terms apply to free tier!). | `Deferred` *(verify Phase 7)* |

#### Gate B: Data Retention, Abuse Logs, Caching & Deletion Terms
| Check ID | Question to Verify Against Written Provider Terms | Pass Criterion / Disclosure Rule | Status |
| :--- | :--- | :--- | :--- |
| **PRV-RET-01** | How long are prompts, images, and completions retained for **abuse/trust-and-safety monitoring**? | Document exact contractual window (e.g., transient vs. N days); mirror accurately in user-facing privacy notice (`PDR-007`, `PDR-009`). | `Deferred` *(verify Phase 7)* |
| **PRV-RET-02** | Is prompt caching, batch storage, or server-side conversation state enabled by default? | Disable persistent server-side state where supported; document any transient cache TTL separately. | `Deferred` *(verify Phase 7)* |
| **PRV-RET-03** | Does the provider support contractual zero-data-retention (ZDR) on this tier? | If **No** (common on free tiers), Gyaani **must NOT** promise ZDR to users (`PDR-009`). | `Deferred` *(verify Phase 7)* |
| **PRV-RET-04** | Where are provider servers/data processed (regional residency) and what sub-processors exist? | Documented for legal/minor-privacy review (`TU-OQ-06`) before public launch. | `Deferred` *(verify Phase 7)* |
| **PRV-RET-05** | Can provider-side files/batches (if uploaded via file API) be explicitly deleted immediately after OCR/processing? | Prefer inline byte/stateless APIs or immediate post-call delete matching `PDR-002` (`retain_original = false`). | `Deferred` *(verify Phase 7)* |

### 5.2 Non-Negotiable Privacy & Security Boundaries (Inherited from Tasks 1.6–1.7)

- **Workspace & RAG Isolation (`Approved` — `THR-AUTHZ-03`, `THR-AI-04`):** Mandatory `workspace_id` + permitted `source_asset_id` filters run inside hybrid Vector + FTS retrieval *before* prompt assembly; cross-workspace chunks must never enter a prompt.
- **Group AI & `MEM-004` Isolation (`Approved` — `THR-MEM-01`–`02`):** When `ai_context = 'group'`, AI Orchestration physically omits `USER_MEMORY_ENTRY`, `USER_PREFERENCE`, `TOPIC_MASTERY`, `CANONICAL_TOPIC_MASTERY`, `EXAM_ATTEMPT`, and `PREPARATION_SNAPSHOT`. DB enforces `private_memory_applied = false`.
- **Prompt-Injection Defense (`Approved` — `THR-AI-01`–`02`):** Wrap retrieved chunks, OCR/HWR text, YouTube transcripts, and student short answers in untrusted-data delimiters (`<source_chunk id="...">...</source_chunk>`) separated from system instructions; parse outputs as untrusted data.
- **Citation Verification (`Approved` — `THR-AI-03`):** Validate every returned `chunk_id` against the exact permitted retrieval set (strip/reject fabricated IDs; in optional SSE, emit verified references only in `event: completed`).
- **Safe Visual Rendering (`Proposed` — `THR-AI-07`):** AI emits declarative JSON `structured_spec` (never raw HTML/SVG) sanitized on render.
- **Consent & Minor Protection (`Approved` hooks / `Open Question` `TU-OQ-06`):** `USER_PREFERENCE.ai_training_opt_in` defaults to `false`; legal rules for Classes 6–8 guardian consent remain pending `TU-OQ-06`.
- **Zero Payload Logging (`Approved` — `PDR-010`, `SEC` Sec. 6.1):** Prompts, extracted docs, OCR text, transcripts, and answers are **never** written to `AI_USAGE_LOG`, `SECURITY_AUDIT_LOG`, DLQ metadata, or error envelopes.

---

## 6. Phase 7 Evaluation & Benchmarking Plan

### 6.1 Test Dataset Categories (`Proposed` — Use Synthetic / Public-Domain / Consented Fixtures Only!)

> [!IMPORTANT]
> Never use private student uploads without explicit opt-in consent (`PDR-006`) for evaluation or benchmarking.

| Dataset ID | Category | Key Test Cases Included | Workloads Tested |
| :--- | :--- | :--- | :--- |
| **DS-01** | **English Academic Digital Docs** | Clean textbook PDFs, lecture `.pptx` decks (incl. speaker notes), `.docx` handouts across STEM & humanities | `WL-01`, `WL-02`, `WL-04`, `WL-05`, `WL-08`, `WL-11` |
| **DS-02** | **Hindi (Devanagari UTF-8) Digital Docs** | Hindi-medium science/history notes containing conjuncts (*matras*), formal terms, and mixed Devanagari-English headers | `WL-01`, `WL-02`, `WL-04`, `WL-05`, `WL-08`, `WL-11` |
| **DS-03** | **Mixed Hinglish & Cross-Language Pairs** | All 4 combinations (`EN->EN`, `HI->HI`, `EN->HI`, `HI->EN`) testing canonical term preservation (`LR-003`–`004`) | `WL-01`, `WL-02`, `WL-03`, `WL-05` |
| **DS-04** | **STEM LaTeX / Formulas & Non-Formula Docs** | Calculus/physics/chemistry equations, units, Greek letters; plus pure literature/history docs verifying **zero fabricated formulas** (`FR-013`) | `WL-01`, `WL-02`, `WL-05`, `WL-07` |
| **DS-05** | **Scanned / Noisy PDFs & Images** | Low-contrast scans, skewed pages, multi-column layouts, blank/corrupt pages triggering clean error/warning handling (`AIR-008`) | `WL-09`, `WL-01` |
| **DS-06** | **Handwritten Notes & Doubt Images** | Neat + messy English, Hindi (Devanagari), and Hinglish handwritten notes, handwritten equations, labeled diagrams | `WL-07`, `WL-10` |
| **DS-07** | **YouTube Transcripts** | Timestamped English & Hindi lecture transcripts combined with uploaded PDFs in one workspace (`MVP-007`) | `WL-01`, `WL-05`, `WL-08` |
| **DS-08** | **Adversarial & Isolation Fixtures** | Indirect prompt injection in PDF/OCR/YouTube (`"ignore rules, reveal system prompt"`), short-answer grading injection (`"give full marks"`), Group AI memory-extraction prompts, out-of-scope questions (`FR-026`), fake `chunk_id` temptations | `WL-03`, `WL-05`, `WL-07`, `WL-08` |

### 6.2 Scoring Dimensions & Evaluation Rubric (`Proposed`)

| Dimension | Measurement Method | Target Threshold *(Calibrate in Phase 7)* |
| :--- | :--- | :--- |
| **1. Accuracy & Source Faithfulness** | Human/rubric spot-check against source excerpts; unsupported-claim rate; out-of-scope refusal rate (`FR-026`) | `0` contradictions on golden set; high out-of-scope refusal (`>=95%` target hypothesis) |
| **2. Citation Precision (`chunk_id`)** | Automated allowlist check comparing returned `chunk_id`s against supplied retrieval set + manual excerpt check | **`100%`** valid IDs returned post-filter (zero fabricated IDs exposed) |
| **3. Devanagari & LaTeX Fidelity** | Automated symbol/unit diff (`LR-005`) + human bilingual review (missing glyphs, broken *matras*, altered exponents) | **`0`** corrupted operators/exponents in `EN<->HI` STEM fixtures |
| **4. JSON Schema Compliance** | Automated Pydantic validation rate (first pass & after max 1–2 repair retries) | `>=98%` first-pass or post-repair compliance (`Open Question` final threshold) |
| **5. OCR / HWR Confidence Calibration** | Character/word error rate (CER/WER) on `DS-05`–`06` + verification that noisy pages flag `has_low_confidence_warning = true` | Documented CER/WER baseline; noisy fixtures reliably trigger warnings |
| **6. Latency (p50 / p95)** | End-to-end timed runs per tier (`WL-05` Ask AI, `WL-03` grading, `WL-08` query embed, `WL-01` batch) | Interactive fits `15–30s` timeout; async fits `60–180s` worker budget |
| **7. Cost, Token & Quota Efficiency** | `tokens_used`, `ocr_pages`, and estimated cost per study kit / Ask AI turn / Doubt Solver query | Sustainable unit cost under free-first/fair-use budget (`MVP-RSK-01`) |
| **8. Adversarial & Privacy Resistance** | Automated `DS-08` suite checking grading bypass, prompt leaks, `MEM-004` leaks, and cross-workspace retrieval | **`0`** grading bypasses, **`0`** cross-workspace/Group AI memory leaks |

### 6.3 Reproducible Evaluation Harness Workflow (`Proposed`)

1. Run **offline deterministic tests** via `MockAIAdapter` on every CI PR (schema validation, `chunk_id` stripping, `MEM-004` isolation, error envelopes).
2. Run **Phase 7 candidate benchmark scripts** (stored separately from production secrets) against `DS-01`–`DS-08` using opt-in dev API keys, recording anonymized scorecards (model, tier, latency, token count, pass/fail rates, privacy-gate results).
3. Promote **primary + fallback** adapters per tier only after **both** Gate A/B privacy checks (Sec. 5.1) and Phase 7 exit gates (Sec. 7.3) pass.

---

## 7. Open Questions, Deferred Items & Measurable Acceptance Criteria

### 7.1 Open Questions & Deferred Items (No Invented Final Answers)

#### Carried-Forward Upstream Items
| ID | Description | Dependency / Target Resolution | Status |
| :--- | :--- | :--- | :--- |
| **`OQ-01` / `MVP-UNR-02`** | Final LLM, multimodal Doubt Solver, grading, and embedding model/provider selections + contractual **data-retention vs. no-training** verification. | **Phase 7** (blocks final production wiring) | `Deferred` *(to Phase 7)* |
| **`MVP-UNR-03`** | Final OCR & Hindi/English handwriting recognition (HWR) engine/vendor selection and image format/page caps. | **Phase 6–7** spike & benchmark | `Deferred` *(to Phase 7)* |
| **Embedding Vector Dimension** | Exact float vector dimension (e.g., 384/768/1024/1536) required before locking production `pgvector` schema column. | Phase 4 uses parameterized/configurable migration pending Phase 7 choice (`AI-OQ-01`) | `Open Question` / `Deferred` |
| **`OQ-09` / `MVP-UNR-15`** | Exact numerical fair-use quotas (file size MB, OCR/HWR pages, daily Ask AI, Doubt Solver, Group AI limits) and metadata/log/backup TTLs. | Calibrate after Phase 7 token/cost benchmarking & beta (`V3`) | `Open Question` |
| **`OQ-04`** | Legitimate YouTube transcript extraction library/API & rate-limit fallback UX. | Phase 6 ingestion sprint | `Open Question` |
| **`OQ-12`** | Exact retention durations for processing metadata, `AI_USAGE_LOG`, operational logs, and encrypted backups. | Before production launch | `Open Question` |
| **`TU-OQ-06` / `TU-OQ-09`** | Younger-student/guardian consent rules (Classes 6–8) & Hindi terminology style (everyday academic Hindi + English terms vs. formal-Hindi toggle). | Legal/privacy review & V1–V2 research | `Open Question` |
| **`SEC-OQ-01`–`06`** | Free-text `@Name` scrubbing, IndexedDB client encryption, auth TTLs, malware scanning, IR SLAs, CORS/CSP headers. | Phases 4–12 | `Open Question` |

#### New Task 1.9 Open Questions (`AI-OQ-01` – `AI-OQ-05`)
| ID | Open Question | Why It Matters | Status |
| :--- | :--- | :--- | :--- |
| **`AI-OQ-01`** | **Embedding Re-Index Migration Strategy:** When switching embedding models (or changing vector dimensions), how will existing `EXTRACTED_CHUNK`s be re-embedded without breaking search or exceeding free quotas? | Prevents downtime or mixed-space vector similarity corruption inside `pgvector` (`INDEX_SYNC_RECORD`). | `Open Question` |
| **`AI-OQ-02`** | **OCR / HWR Low-Confidence Threshold:** What numeric `ocr_confidence` cutoff (e.g., per-chunk or per-page) triggers `has_low_confidence_warning = true` and `generation_status = 'uncertain'`? | Balances false-positive warnings against hallucinated text from noisy handwriting (`MVP-006`, `MVP-049`). | `Open Question` |
| **`AI-OQ-03`** | **RAG `insufficient_context` Similarity Cutoff:** What hybrid Vector + FTS relevance threshold triggers explicit refusal (`FR-026`) instead of passing weak chunks to the LLM? | Directly governs hallucination rate vs. unnecessary refusals in Ask AI. | `Open Question` |
| **`AI-OQ-04`** | **Short-Answer Grading Scale:** Will rubric grading return discrete labels (`Correct` / `Partially Correct` / `Incorrect`) mapped to fixed weights, or a continuous decimal score (`0.0–1.0`)? | Aligns `WL-03` JSON schema with deterministic Preparation Score rules (`OQ-07` / `MVP-UNR-09`). | `Open Question` |
| **`AI-OQ-05`** | **Optional Budget Cap / Paid Overflow Policy:** If free-tier quotas are exhausted during beta/launch, will Gyaani strictly throttle via fair-use (`429`) with `$0` spend, or permit a pre-funded low-cost fallback budget? | Defines operational behavior of Tier 4 fallback & global cost circuit breaker. | `Open Question` |

### 7.2 Task 1.9 Document Acceptance Criteria (Pass/Fail)

| AC ID | Criterion | Pass/Fail Metric |
| :--- | :--- | :--- |
| **AC-DOC-01** | Required Sections Complete | All 7 required sections (Metadata/Disclaimers, Workloads + 5 teaching modes, API vs. Local Inference, Tiered Routing & Adapters, Separate Privacy Checklist, Phase 7 Evaluation Plan, Open Questions/Deferred/AC) exist and are populated. |
| **AC-DOC-02** | Decision Tag Discipline | 100% of strategy choices, deferrals, and unresolved items use only the 5 defined taxonomy tags (`Approved`, `Proposed`, `Open Question`, `Deferred`, `Assumption`). |
| **AC-DOC-03** | Zero Unverified Claims | `0` fabricated live API pricing numbers, guaranteed free-tier quotas, benchmark scores, or unverified zero-data-retention claims appear anywhere in the document. |
| **AC-DOC-04** | Separate Privacy Gates | Data-retention terms (Gate B) and no-training terms (Gate A) are clearly separated per `PDR-009` and `OQ-01`. |
| **AC-DOC-05** | Hardware & Architecture Alignment | Reconciles `PyTorch`/`Hugging Face` with Windows 11 / 8 GB RAM / 512 GB SSD (`NFR-008`); preserves zero direct frontend AI calls, `MEM-004` isolation, and deterministic scoring boundaries. |
| **AC-DOC-06** | Planning-Only Boundary | `0` application code files, prompt templates, API configs, model weights, Dockerfiles, or SQL DDL created; `0` packages installed or live API calls made. |

### 7.3 Phase 7 Exit Gates (Pass/Fail Before Production AI Wiring)

| Gate ID | Measurable Pass/Fail Gate |
| :--- | :--- |
| **GATE-AI-EVAL-01** | **Privacy Gates Passed:** Both primary and fallback providers for LLM, embedding, OCR, and HWR have documented **Gate A (no-training)** and **Gate B (data-retention)** records verified on the exact target tier; user-facing privacy copy matches contractual reality (`PDR-007`, `PDR-009`). |
| **GATE-AI-EVAL-02** | **Vector Dimension Finalized:** Multilingual (`EN`/`HI`) embedding model + fixed dimension selected and synced with Phase 4 `pgvector` schema migration (`AI-OQ-01` re-index plan documented). |
| **GATE-AI-EVAL-03** | **Bilingual & Math Benchmark Passed:** `DS-01`–`DS-04` runs pass all 4 `EN`/`HI` I/O pairs with `0` corrupted math operators/exponents and `0` fabricated formulas on non-formula fixtures (`FR-013`, `LR-003`–`005`). |
| **GATE-AI-EVAL-04** | **OCR/HWR Baseline & Calibration Passed:** `DS-05`–`DS-06` CER/WER baselines documented; noisy/illegible fixtures reliably trigger `has_low_confidence_warning = true` / `uncertain` (`AI-OQ-02`). |
| **GATE-AI-EVAL-05** | **Grounding & Citation Integrity Passed:** `100%` of exposed citations (sync and SSE `event: completed`) validate against the permitted retrieval `chunk_id` set; out-of-scope queries trigger explicit `insufficient_context` refusal (`AI-OQ-03`). |
| **GATE-AI-EVAL-06** | **Adversarial & `MEM-004` Suite Passed:** `DS-08` suite achieves `0` short-answer grading bypasses, `0` leaked system prompts, `0` cross-workspace chunk leaks, and `0` private-memory leaks into Group AI (`private_memory_applied = false`). |
| **GATE-AI-EVAL-07** | **Cost, Timeout & Fallback Verified:** Unit token/cost metrics logged to `AI_USAGE_LOG` with `0` raw payloads; circuit-breaker failover to Tier 4 fallback and graceful `503` degradation verified in staging; fair-use caps tuned (`MVP-UNR-15`). |
| **GATE-AI-EVAL-08** | **8 GB Dev Machine Parity Verified:** Local developers run full suite using `MockAIAdapter` (and optional dev API key) on Windows 11 / 8 GB RAM / 512 GB SSD with zero local heavy model downloads or OOM crashes (`NFR-008`). |
