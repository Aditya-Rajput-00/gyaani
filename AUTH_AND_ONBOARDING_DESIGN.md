# Authentication & Onboarding Design: Gyaani (ज्ञानी)

**Tagline:** *Learn Smarter. Remember Better.*

---

## 1. Document Metadata, Purpose, Scope Boundaries & Taxonomy

| Attribute | Value |
| :--- | :--- |
| **Product Name** | Gyaani (ज्ञानी) |
| **Document Title** | Authentication & First-Run Onboarding Wireframes, Flows & Mapping — Phase 2, Task 2.5 |
| **Roadmap Phase** | Phase 2: UI/UX & Design System (14-Phase Project Roadmap) |
| **Version** | `v0.1.0` — Approved — Awaiting Git Commit/Push |
| **Status** | Approved — Awaiting Git Commit/Push (not yet Completed) |
| **Last Updated** | 2026-12-23 |
| **Upstream Baseline** | Phase 1 Completed (`daa3ea8`, closure `1d27d42`); Task 2.1 Completed (`0739a00`, closure `9db06eb`); Task 2.2 Completed (`731fc46`, closure `41013ad`); Task 2.3 Completed (`49c31e7`, closure `a896b1b`); Task 2.4 Completed (`LANDING_PAGE_DESIGN.md` `v0.1.0`, `72c17f0`, closure `8def64a`) |
| **Next Sequential Task** | Phase 2, Task 2.6 — Dashboard & Navigation Shell *(Not Started)* |

### 1.1 Document Purpose

This document specifies the **shared auth shell, end-to-end authentication & onboarding flow, desktop and mobile ASCII wireframes, interactive state matrices, draft copy, security-UX guardrails, semantic token mapping, reusable component mapping, and accessibility rules** for Gyaani's account entry and first-run setup screens:
1. **Sign Up** (`/signup`)
2. **Log In** (`/login`)
3. **Email Verification** (`/verify-email`)
4. **Forgot Password & Reset Password** (`/forgot-password`, `/reset-password`)
5. **First-Run Onboarding / Profile Setup** (`/onboarding` — skippable, compact 3-step stepper)

It aligns strictly with `BRAND_GUIDELINES_AND_VISUAL_DIRECTION.md` (`v0.1.0`), `DESIGN_SYSTEM_TOKENS_AND_RULES.md` (`v0.1.0`), `UI_COMPONENTS_AND_INTERACTION_PATTERNS.md` (`v0.1.0`), `LANDING_PAGE_DESIGN.md` (`v0.1.0`), `SECURITY_PRIVACY_AND_THREAT_MODEL.md` (`v0.1.0`), `FRONTEND_BACKEND_AI_COMMUNICATION.md` (`v0.1.1`), `PRD.md` (`v0.2.0`), and `MVP_SCOPE.md` (`v0.1.4`).

### 1.2 Explicit Scope Boundaries & Disclaimers

> [!WARNING]
> **Documentation-Only UX Spec — Not Code, Vector Assets, or Auth Vendor Selection:**
> 1. **No Implementation Code:** Contains **no** React/TSX, HTML, CSS, Tailwind configuration, JSON token exports, or executable form/auth code (implementation belongs in **Phases 3 & 5**).
> 2. **No Generated Visual Assets:** Contains **no** SVG logo files, Google "G" artwork binaries, favicons, or raster illustrations. Layouts use ASCII wireframes and conceptual placeholders only.
> 3. **Auth Provider Neutrality (`OQ-02`):** UX flows remain **strictly provider-neutral** between direct FastAPI OAuth/JWT (`Authlib`/`PyJWT`/`argon2-cffi`) and Supabase Auth (candidate). No auth vendor is locked by this document.
> 4. **No Silent Resolution of Open Questions:** Unresolved items (`OQ-02`, `SEC-OQ-03`, `TU-OQ-06`, `OQ-10`/`MVP-UNR-08`, `TU-OQ-09`, `TU-OQ-10`, plus cross-phase items) are preserved intact in Section 6 without invented policies, password complexity minimums, token TTLs, or age cutoffs.
> 5. **Not Security or Accessibility Certification:** Security UX rules reflect approved design contracts (`THR-AUTH-01`–`08`, `GATE-AUTH-01`); live penetration testing, `@axe-core/playwright` audits, and screen-reader verification occur in **Phases 3–12**.

### 1.3 Decision Classification Taxonomy

| Tag | Meaning |
| :--- | :--- |
| **`Approved`** | Security, privacy, auth, branding, or accessibility requirement finalized in Phase 1 or Tasks 2.1–2.4. |
| **`Proposed`** | Recommended screen layout, stepper structure, draft microcopy, or UX pattern awaiting Task 2.5 approval. |
| **`Open Question`** | Unresolved vendor, policy, localization, legal, or research decision preserved verbatim without invented answers. |
| **`Deferred`** | Assigned to later Phase 2 wireframe tasks (e.g., Dashboard in Task 2.6), Phase 3 assets/frontend, Phase 5 backend/auth wiring, or Phases 3–12 live QA. |
| **`Assumption`** | Unvalidated premise about student onboarding friction or segment preferences requiring user research (`TU-OQ-10`). |

---

## 2. Shared Auth Shell, Provider Neutrality & Security UX Guardrails

### 2.1 Shared Auth Shell Layout (Desktop & Mobile)

Every auth screen (`/signup`, `/login`, `/verify-email`, `/forgot-password`, `/reset-password`) uses one calm, distraction-free shell with **zero marketing banners, zero countdowns, and zero coaching hype**:

```text
DESKTOP (>= bp.lg): Option A — Centered Editorial Card (Primary)
+-----------------------------------------------------------------------+
|  <- Back to Home                 [Theme v] [Text A v] [EN/HI* v]      |
+-----------------------------------------------------------------------+
|                                                                       |
|                +-------------------------------------+                |
|                |         Gyaani  |  ज्ञानी            |                |
|                |   Learn Smarter. Remember Better.   |                |
|                |-------------------------------------|                |
|                |                                     |                |
|                |      [ Active Auth Form Card ]      |                |
|                |        (max-w 440px - 480px)        |                |
|                |                                     |                |
|                +-------------------------------------+                |
|                                                                       |
|       Free for students • Private by default • Privacy • Terms        |
+-----------------------------------------------------------------------+

*(Alternative balanced editorial split >= bp.xl if desired later: calm
  left value strip w/ tagline + 3 honest trust bullets, right form card.
  Centered single-card layout is recommended as default for minimal
  cognitive load and clean 1-to-1 parity across mobile/tablet/zoom.)*

MOBILE (bp.xs, 320px-639px)
+-----------------------------------+
| <- Home         [Theme] [A] [EN*] |
|-----------------------------------|
|       Gyaani  |  ज्ञानी            |
|                                   |
| +-------------------------------+ |
| |   [ Active Auth Form Card ]   | |
| |   (full width, space.4 pad)   | |
| +-------------------------------+ |
|                                   |
|   Privacy • Terms • Free-access   |
+-----------------------------------+
* Language toggle stub preserves OQ-10 / MVP-UNR-08 open.
```

- **Header Utilities (`Proposed`):** Quiet **`← Back to Home`** link returning to `/` (`LANDING_PAGE_DESIGN.md`), **Theme Switcher** (`Light` / `Dark` / `Light HC` / `Dark HC` / `Follow Device`), **Text-Size Control** (`0.90×`–`1.30×`, `MVP-038`), and **Language Toggle Stub** (`OQ-10`/`MVP-UNR-08` open).
- **Wordmark Lockup (`Approved` direction / `Proposed` placement):** Bilingual horizontal **`Gyaani | ज्ञानी`** (or compact stacked lockup) respecting Task 2.1 clear-space (`1×` cap-height/*shirorekha*); single-script **`Gyaani`** fallback below `360px` width if Devanagari clarity tightens.
- **Persistent Footer Links (`Proposed`):** Plain links to `Privacy Policy`, `Terms`, and `Fair-Use Policy` (legal copy finalization `Deferred`).

### 2.2 Provider-Neutral Authentication Architecture (`OQ-02` Open)

UI copy, buttons, and error banners remain **100% vendor-neutral** so switching between direct FastAPI OAuth/JWT and Supabase Auth requires **zero** screen redesign:

| Method | Approved Protocol Contract (`COMM` Sec. 5.1–5.2 / `THR-AUTH-01`–`08`) | UX Handling Notes | Tag |
| :--- | :--- | :--- | :--- |
| **Google OAuth 2.0 / OIDC** | Initiates via `GET /api/v1/auth/oauth/google/start` (PKCE `S256`, anti-CSRF `state` cookie, OIDC `nonce`, strictly allowlisted `redirect_uri`) → callback `POST /api/v1/auth/oauth/google/callback`. | Button labeled **`Continue with Google`** (`Secondary` full-width `min-h 48px` with neutral icon slot — no third-party script trackers loaded before click). Handles *user cancelled consent* and `403 AUTH_OAUTH_STATE_MISMATCH` cleanly with a calm retry banner. | `Approved` *(protocol)* / `Open Question` *(`OQ-02` vendor)* |
| **Email & Password** | `POST /api/v1/auth/register`, `POST /api/v1/auth/login`, email verification, single-use time-limited password reset, and `POST /api/v1/auth/refresh` / `/logout` / `/logout-all`. | Standard accessible HTTPS forms; client **never** stores auth tokens in `localStorage`/`sessionStorage` (short-lived access token in JS memory only; refresh credential in `HttpOnly`, `Secure`, `SameSite` cookie — exact `SameSite` profile open under `SEC-OQ-06`). | `Approved` *(protocol)* / `Open Question` *(`OQ-02`, `SEC-OQ-03`, `SEC-OQ-06`)* |

### 2.3 Security & Privacy UX Guardrails (Mandatory)

| Rule | UX Requirement | Traceability | Tag |
| :--- | :--- | :--- | :--- |
| **Generic Non-Enumerating Errors** | Never reveal whether an email address is registered during **Log In**, **Forgot Password**, or duplicate-account edge flows. Use calm, uniform copy (e.g., *"We couldn't sign you in with that email and password."* / *"If an account exists for that email, we've sent reset instructions."*). | `THR-AUTH-07`, `PRD` `AAR-002`–`003` | `Approved` |
| **Inline Validation & Timing** | Validate on blur and on submit—never flash red errors mid-keystroke. Link every error to its field via `aria-describedby` and `aria-invalid="true"`. | Task 2.3 Sec. 2.3 | `Approved` |
| **Password Visibility Toggle** | Every password field includes a `44×44px` trailing Icon-Only **Show/Hide** toggle (`aria-pressed`, eye/eye-off icon, polite SR announcement) that preserves cursor position and input text. | Task 2.3 Sec. 2.2 | `Approved` |
| **Rate-Limit & Cooldown Feedback** | On `429 FAIR_USE_RATE_LIMIT_EXCEEDED` (or resend cooldown), display a calm `state.warning` banner with `tabular-nums` remaining wait (`retry_after_seconds`) and disable only the throttled trigger cleanly—no alarmist red flash. | `COMM` Sec. 4.3, `THR-DOS-01` | `Approved` *(handling)* / `Open Question` *(`OQ-09`/`MVP-UNR-15` caps)* |
| **Correlation ID on Unexpected Errors** | For `5xx`/network failures, display a plain-language retry banner plus a subtle expandable monospace `request_id` (`type.code`) for support debugging—**zero** stack traces, internal SQL messages, or upstream provider payloads. | `COMM` Sec. 4.3, `GATE-LOG-01` | `Approved` |
| **Zero Pre-Checked Consent** | Terms/Privacy acknowledgment on Sign Up, **`ai_training_opt_in`**, and **`leaderboard_opt_in`** MUST default to **unchecked / `false`**. No dark-pattern nudges or bundled mandatory AI-training consent. | `PRD` `PDR-006`, `MVP` `MEM-005`, `GATE-MEM-01` | `Approved` |
| **No Fake Urgency or Paywalls** | Zero *"Free spots running out!"*, zero *"Trial expires in 7 days"*, zero credit-card prompts, zero upsells. | `PRD` `PG-05`, `NG-01`, `NG-05` | `Approved` |
| **Offline Honesty** | If the browser is offline during auth actions, show a calm `state.offline` banner explaining sign-in/registration requires an internet connection (`MVP-047`). | `MVP-047`, Task 2.3 Sec. 5.1 | `Approved` |

### 2.4 End-to-End Auth & First-Run Onboarding Flow

```text
Landing (/)
  |
  +---> [Get Started] ---> /signup
  |         |-- Google OAuth (PKCE/state/nonce) --> New user? --(Yes)--> /onboarding
  |         |                                        (No) -------------> /dashboard (Task 2.6)
  |         |-- Email/Password Submit ------------> /verify-email* (pending inbox check)
  |         |                                        |-- Link verified -> /onboarding
  |         |                                        '-- Hard vs soft gate: SEC-OQ-03 (Open)
  |
  '---> [Log In] -------> /login
            |-- Google OAuth / Email+Password ----> Onboarding done? --(No)--> /onboarding
            |                                        (Yes) ------------------> /dashboard (Task 2.6)
            |-- [Forgot password?] ---------------> /forgot-password
            |                                        '-- Neutral confirm -> Inbox link -> /reset-password
            |                                                                '-- Updated -> /login
            '-- Session expired (401) ------------> /login (Session-Expired Banner + safe redirect back)

/onboarding (3-step optional stepper)
  |-- Step 1: Study Profile & Language (Segment + Output Lang + Density)
  |-- Step 2: Reading Comfort & Display (Theme + Text-Size Preview)
  |-- Step 3: Privacy & Memory Controls (AI-Training OFF + Memory + Group AI note)
  '-- [Skip / Set up later] available on every step ---> /dashboard (Task 2.6, safe defaults)
```

*(Note: Returning authenticated users attempting to visit `/login` or `/signup` redirect cleanly to `/dashboard`; redirect targets strictly validate same-origin allowlisted relative paths to prevent open redirects per `THR-AUTH-03`.)*

---

## 3. Screen-by-Screen Desktop & Mobile Wireframes, States & Copy Spec

### (a) Sign Up (`/signup`)

#### Desktop & Mobile ASCII Wireframe (Inside Shared Auth Shell)

```text
+---------------------------------------------+
|  Create your free student account           |
|  100% free • Fair-use limits • No paywalls  |
|                                             |
|  [ (G)  Continue with Google              ] |
|                                             |
|  --------------- or use email ------------  |
|                                             |
|  Full name (optional)                       |
|  [ e.g., Aarav Sharma                     ] |
|                                             |
|  Email address                              |
|  [ student@example.com                    ] |
|                                             |
|  Password                                   |
|  [ .............................  (eye)   ] |
|  Hint: Password rules appear here.*         |
|  (*Exact policy pending SEC-OQ-03)          |
|                                             |
|  [ ] I agree to the Terms and have read     |
|      the Privacy Notice (unchecked default) |
|                                             |
|  +---------------------------------------+  |
|  | [Info] Younger learners (e.g.,        |  |
|  | Classes 6-8): age-check / guardian-   |  |
|  | consent step placeholder pending      |  |
|  | legal review (TU-OQ-06 — Open).       |  |
|  +---------------------------------------+  |
|                                             |
|  [           Create Free Account          ] |
|                                             |
|  Already have an account?  Log In           |
+---------------------------------------------+
*(Mobile stacks identically at full card width with 48px primary/OAuth
  buttons and 16px+ input font size to prevent forced browser zoom.)*
```

#### Content, Field & State Matrix

| State / Element | Draft Copy / Behavior | Key Rule / Open Item |
| :--- | :--- | :--- |
| **Heading (`<h1>`)** | `Create your free student account` | Calm, plain, no hype. |
| **Display Name** | Optional *(or clearly labeled before submit)* so friction stays low; shown to members only if joining a shared workspace (`AST-05`). | `Proposed` |
| **Email & Password** | Visible `<label>` above input; password trailing Show/Hide toggle (`44×44px`). | Exact password complexity rules & min length remain **`Open Question` `SEC-OQ-03`** — UI exposes a clean hint slot (`text.muted`, `type.caption`) without inventing a policy. |
| **Terms & Privacy Checkbox** | **Unchecked by default** (`required` before email registration submit). Inline underlined links open Privacy Notice & Terms in safe new tab or modal without losing typed form values. | `Approved` (zero pre-checked consent). |
| **Minor / Guardian Hook** | Dedicated neutral placeholder slot (`state.info.*` or quiet note) indicating age-gating / guardian-consent UX inserts here once resolved. | **`Open Question` `TU-OQ-06`** — zero invented age cutoffs or legal consent text. |
| **Submitting (`aria-busy`)** | Primary button disables against double-click, swaps icon to inline spinner, label → `"Creating account…"`; OAuth button also disabled while request is active. | `Idempotency-Key` safe; prevents double-submit. |
| **Inline Validation Error** | Summary alert (`role="alert"`) focuses top of form only if multiple fields fail; per-field error linked via `aria-describedby`. | Validate on blur / submit, not mid-keystroke. |
| **Duplicate-Email Edge** | Safe **non-enumerating** guidance preferred (e.g., *"We couldn't create an account with these details. If you already have an account, try logging in or resetting your password."* — final backend wording reconciled during Phase 5 auth review). | `THR-AUTH-07`. |
| **OAuth Error / Cancelled** | `state.warning` or `state.error` inline banner above Google button: *"Google sign-in was cancelled or couldn't be completed. Try again or use email instead."* (`403 AUTH_OAUTH_STATE_MISMATCH` offers safe restart button; never dumps raw OAuth error payload). | `THR-AUTH-01`–`03`. |
| **Rate-Limited (`429`)** | `state.warning` banner with `tabular-nums` retry wait + `request_id` (expandable on unexpected `5xx`). | `COMM` Sec. 4.3. |

---

### (b) Log In (`/login`)

#### Desktop & Mobile ASCII Wireframe (Inside Shared Auth Shell)

```text
+---------------------------------------------+
|  Welcome back                               |
|  Sign in to continue studying.              |
|                                             |
|  +---------------------------------------+  |
|  | [Optional Banner Slot]                |  |
|  | e.g., Session expired / Invalid creds |  |
|  | / Offline / OAuth cancelled           |  |
|  +---------------------------------------+  |
|                                             |
|  [ (G)  Continue with Google              ] |
|                                             |
|  --------------- or use email ------------  |
|                                             |
|  Email address                              |
|  [ student@example.com                    ] |
|                                             |
|  Password                 Forgot password?  |
|  [ .............................  (eye)   ] |
|                                             |
|  [                 Log In                 ] |
|                                             |
|  New to Gyaani?  Create a free account      |
+---------------------------------------------+
*(On mobile bp.xs, "Forgot password?" wraps cleanly below the Password
  field or sits right-aligned on label row with >= 44px tap clearance.)*
```

#### State Matrix

| State | Visual Style & Banner Copy *(Draft)* | Accessibility & Security Behavior |
| :--- | :--- | :--- |
| **Default** | Clean card, no alert banner. | Focus starts on page heading or Email input *(non-disruptive)*. |
| **Session Expired (`401`)** | `state.info` / `state.warning` banner: *"Your session ended for your security. Please sign in again to continue."* *(Covers `AUTH_TOKEN_EXPIRED` and `AUTH_SESSION_REVOKED` without exposing `token_family_id` internals.)* | `role="status"` (`polite`); preserves safe same-origin return path (`?next=/...`, allowlisted only per `THR-AUTH-03`). |
| **Invalid Credentials** | `state.error` banner: **`"We couldn't sign you in with that email and password. Check your details or reset your password."`** | `role="alert"` (`assertive`); **never** reveals whether email exists or which field failed; clears **password** only? *(Recommended: preserve email, optionally preserve password so typo edits are accessible — never auto-log password.)* |
| **Unverified Email Notice** | Calm `state.info` banner offering `"Resend verification email"` action routing to `/verify-email`. | Whether unverified users are **blocked** (hard-gate) or allowed read-limited entry (soft-gate) remains **`Open Question` `SEC-OQ-03`**. |
| **OAuth Cancelled / Failed** | `state.warning` / `state.error` banner explaining cancellation or mismatch with retry trigger. | Zero raw OAuth token/state details shown. |
| **Submitting (`aria-busy`)** | Button label → `"Signing in…"`; disables double-submit. | Single-flight auth request. |
| **Rate-Limited (`429`)** | `state.warning` banner showing `tabular-nums` wait countdown (`retry_after_seconds`). | Disables submit during cooldown only. |
| **Offline (`MVP-047`)** | `state.offline` banner: *"You appear to be offline. Signing in needs an internet connection."* | Disables submit & Google OAuth cleanly. |
| **Unexpected Server Error** | `state.error` banner + Retry button + subtle expandable monospace `request_id`. | Zero stack traces or backend internals. |

---

### (c) Email Verification (`/verify-email`)

#### ASCII Wireframes — All 3 Primary Views

```text
VIEW 1: Pending Check-Your-Inbox State
+---------------------------------------------+
|  [Mail Icon]                                |
|  Check your inbox                           |
|                                             |
|  We sent a verification link to:            |
|  a***@example.com  (masked for privacy)     |
|                                             |
|  Open the link in that email to confirm     |
|  your account. Check spam/junk if it        |
|  doesn't arrive within a minute.            |
|                                             |
|  [ Resend verification email (45s)        ] | <- Disabled w/ tabular-nums
|                                             |    cooldown timer while active
|  Use a different email                      |
|  Back to Log In                             |
+---------------------------------------------+

VIEW 2: Verified Success State        VIEW 3: Expired / Invalid Link State
+----------------------------------+  +----------------------------------+
|  [Check Icon — state.success]    |  |  [Warning Icon — state.warning]  |
|  Email verified                  |  |  This link has expired or        |
|                                  |  |  was already used                |
|  Your account is ready. Next,    |  |                                  |
|  you can tailor Gyaani or skip   |  |  Request a new verification      |
|  straight to your dashboard.     |  |  link below to continue.         |
|                                  |  |                                  |
|  [ Continue to setup ]           |  |  [ Send a new link ]             |
|  Skip to dashboard               |  |  Back to Log In                  |
+----------------------------------+  +----------------------------------+
```

#### Content & Security Spec

- **Masked Email Display:** Shows masked form (e.g., `a***@example.com`) so screenshots or shoulder-surfing don't leak the full address.
- **Resend Cooldown Timer:** Uses `tabular-nums` (`Resend in 45s` → `Resend verification email`) to prevent email-bombing abuse; announces availability via `aria-live="polite"` when cooldown finishes (*do not announce every single tick to screen readers*). Exact cooldown duration & token TTL remain **`Open Question` `SEC-OQ-03`**.
- **Use a Different Email:** Quiet secondary text link returning to `/signup` (or account email update) cleanly without trapping the student.
- **Hard-Gate vs. Soft-Gate (`Open Question` `SEC-OQ-03`):** Copy stays compatible with either policy without locking one prematurely.
- **Success State:** Zero auto-confetti; clear CTA **`Continue to setup`** (`/onboarding`) plus quiet **`Skip to dashboard`** (`/dashboard`, Task 2.6).
- **Expired / Invalid Link:** Never distinguishes *invalid signature* vs. *wrong user* vs. *deleted token* — gives one calm recovery action (**`Send a new link`**).

---

### (d) Forgot Password (`/forgot-password`) & Reset Password (`/reset-password`)

#### ASCII Wireframes

```text
SCREEN D1: /forgot-password (Request)    SCREEN D1: Neutral Sent Confirmation
+----------------------------------+     +----------------------------------+
|  Reset your password             |     |  [Mail Icon — state.info]        |
|                                  |     |  Check your email                |
|  Enter the email you used for    |     |                                  |
|  Gyaani and we'll send reset     |     |  If an account exists for        |
|  instructions.                   |     |  that email, we've sent password |
|                                  |     |  reset instructions.             |
|  Email address                   |     |                                  |
|  [ student@example.com         ] |     |  [ Send again (45s)            ] |
|                                  |     |  Back to Log In                  |
|  [ Send reset instructions     ] |     +----------------------------------+
|  Back to Log In                  |
+----------------------------------+

SCREEN D2: /reset-password (Set New)     SCREEN D2: Updated Confirmation
+----------------------------------+     +----------------------------------+
|  Choose a new password           |     |  [Check Icon — state.success]    |
|                                  |     |  Password updated                |
|  New password                    |     |                                  |
|  [ ...................  (eye)  ] |     |  Your password has been changed. |
|  Hint: Password rules slot.*     |     |  For your security, other active |
|                                  |     |  sessions have been signed out.  |
|  Confirm new password            |     |                                  |
|  [ ...................  (eye)  ] |     |  [ Sign in with new password   ] |
|                                  |     +----------------------------------+
|  [ Update password             ] |
+----------------------------------+     SCREEN D2: Expired / Used Token
*(Independent Show/Hide toggle on        +----------------------------------+
  both fields; rule hint pending         |  [Warning Icon — state.warning]  |
  SEC-OQ-03.)*                           |  Reset link expired or used      |
                                         |  Request a fresh link to reset   |
                                         |  your password safely.           |
                                         |  [ Request new reset link ]      |
                                         |  Back to Log In                  |
                                         +----------------------------------+
```

#### Security UX Rules

- **Non-Enumerating Confirmation (`Approved` `THR-AUTH-07`):** Screen D1 confirmation copy (*"If an account exists for that email, we've sent password reset instructions."*) renders **identically** whether or not the email exists in the database.
- **Session Revocation Notice (`Approved` `THR-AUTH-08`):** Screen D2 confirmation clearly informs the student that **other active sessions have been signed out** (matching backend `/logout-all` revocation of all `token_family_id`s and WebSockets upon password reset).
- **Single-Use / Time-Limited Link (`Approved`):** Expired, tampered, or already-used reset tokens route straight to the calm recovery state linking to `/forgot-password` *(exact TTL pending **`SEC-OQ-03`**)*.
- **No Autocomplete Leakage:** Reset tokens stay in URL fragment/one-time request only — never pre-filled into visible inputs or persisted in `localStorage`.

---

### (e) First-Run Onboarding / Profile Setup (`/onboarding` — Skippable 3-Step Stepper)

#### Desktop & Mobile ASCII Wireframes

```text
+-------------------------------------------------------+
|  Gyaani | ज्ञानी          Step 1 of 3      Skip setup |
|  [========>              |              |            ] | <- Calm linear bar
+-------------------------------------------------------+
|  Set up your study space  (optional — change anytime) |
|                                                       |
|  --- STEP 1: Study Profile & Language --------------  |
|  Which best describes you?*                           |
|  (o) School Student (Classes 6-12)                    |
|  ( ) College Student (UG / PG)                        |
|  ( ) Competitive Exam Aspirant                        |
|      (*Profile switches dashboard layout; behavioral  |
|       assumptions unvalidated — TU-OQ-10)             |
|                                                       |
|  Preferred study output language                      |
|  [  English  |  Hindi (हिन्दी)  ]                     |
|  Note: Study kits & answers use this language; full   |
|  Hindi UI-chrome decision pending (OQ-10/MVP-UNR-08). |
|                                                       |
|  Dashboard comfort / density (MVP-042)                |
|  [ Relaxed ]  [ Balanced ]  [ Focused Compact ]       |
|                                                       |
|  [ Back (disabled) ]     [ Skip ]   [ Next Step -> ]  |
+-------------------------------------------------------+

|  --- STEP 2: Reading Comfort & Display -------------  |
|  Theme mode (applies now & saves to your account)     |
|  [ Light ] [ Dark ] [ High-Contrast ] [ Match Device] |
|                                                       |
|  Text size (MVP-038)                                  |
|  [ 0.90x ]  [ 1.00x ]  [ 1.15x ]  [ 1.30x ]           |
|                                                       |
|  +-------------------------------------------------+  |
|  | Live reading preview (EN + HI + math):          |  |
|  | Force equals mass times acceleration.           |  |
|  | बल = द्रव्यमान × त्वरण   •   F = m × a          |  |
|  +-------------------------------------------------+  |
|                                                       |
|  [ <- Back ]             [ Skip ]   [ Next Step -> ]  |
+-------------------------------------------------------+

|  --- STEP 3: Privacy & Memory Controls -------------  |
|  How Gyaani handles your study data (plain language)  |
|  • Private by default — only you see personal notes,  |
|    scores, and weak topics.                           |
|  • Shared Group AI always keeps personal memory OFF.  |
|  • Choose retain vs. delete original file per upload. |
|                                                       |
|  [Toggle: ON/OFF] Automatic Preference Memory         |
|  Remembers preferred language, teaching mode & pacing |
|  across your personal chats. Review, edit, reset, or  |
|  disable anytime in Settings (MEM-001 to MEM-003).    |
|  *(Default state: plain transparent opt-out/opt-in    |
|    control; never hidden behind dark patterns.)*      |
|                                                       |
|  [ ] Optional: Allow my data to improve Gyaani AI     |
|      models (OFF by default — unchecked; change any   |
|      time; never required to use Gyaani free.)        |
|                                                       |
|  [Info] Leaderboards are optional & hidden by default |
|  (leaderboard_opt_in = false).                        |
|                                                       |
|  [ <- Back ]    [ Skip setup ]   [ Finish -> Study ]  |
+-------------------------------------------------------+
*(Mobile bp.xs: card takes full width; stepper collapses to crisp
  "Step X of 3" label + progress bar; radio/segment cards stack
  vertically with >= 44-48px hit height; actions stack cleanly.)*
```

#### Step Spec, Defaults & Skip Behavior

| Step | Selections Collected | Safe Default if Skipped (`"Set up later"`) | Open-Item / Requirement Link |
| :--- | :--- | :--- | :--- |
| **Skip Control (All Steps)** | **`Skip`** / **`Set up later`** routes directly to empty **Dashboard** (`/dashboard`, Task 2.6) without nagging popups or confirmation modals. | Marks onboarding dismissed/skipped; student can revisit every preference in **Settings** anytime. | `Proposed` (calm low-friction UX) |
| **Step 1 — Profile & Language** | Student segment (`School` / `College` / `Competitive Exams`), Output language (`en` / `hi`), Dashboard density/profile (`Relaxed` / `Balanced` / `Focused Compact`). | Neutral balanced profile; `en` output language (changeable per material per `LR-002`). | `MVP-042`, `LR-001`–`002`; **`TU-OQ-10`** *(segment hypotheses)*, **`TU-OQ-09`** *(Hindi terminology)*, **`OQ-10`/`MVP-UNR-08`** *(UI chrome)* |
| **Step 2 — Display & Accessibility** | Theme (`Light` / `Dark` / `Light HC` / `Dark HC` / `Follow Device`) + Text size (`0.90×` / `1.00×` / `1.15×` / `1.30×`) with live bilingual + equation sample. | Preserves whatever theme/text-size the user already picked on Landing / Auth shell (default `Follow Device` or `Light`, `1.00×`). | `MVP-038`, `MVP-039`, Task 2.2 Sec. 2.3 |
| **Step 3 — Privacy & Memory** | **Automatic Preference Memory** toggle (`memory_enabled`), **AI Model Training** checkbox (`ai_training_opt_in`, **strictly `false`/unchecked default**), plain summary of **Shared Group AI** isolation (`MEM-004`), original-file retention choice per upload (`PDR-002`), and **Leaderboard** `false` default notice (`MVP-046`). | `ai_training_opt_in = false`, `leaderboard_opt_in = false`. Zero silent training opt-in. | `MEM-001`–`005`, `PDR-002`, `PDR-006`, `MVP-041`, `MVP-046`; **`TU-OQ-06`** *(minor-readability hook)* |

*(Note on Step 3 completion: clicking **`Finish → Start Studying`** persists choices via backend preferences API and transitions directly to `/dashboard` (Task 2.6) — **zero** confetti bursts, **zero** fake XP welcome bonuses, and **zero** forced tour overlays blocking the workspace.)*

---

## 4. Token & Component Mapping Table

All mappings reference **Task 2.2 semantic token names** (`DESIGN_SYSTEM_TOKENS_AND_RULES.md` `v0.1.0`) and **Task 2.3 component contracts** (`UI_COMPONENTS_AND_INTERACTION_PATTERNS.md` `v0.1.0`) exclusively — **zero duplicated raw hex tables**, guaranteeing **Light**, **Dark**, **Light HC**, and **Dark HC** parity.

| Screen / Element | Task 2.2 Semantic Tokens Used | Task 2.3 Reusable Components Used | Key Contract Rules |
| :--- | :--- | :--- | :--- |
| **Shared Auth Shell** | `surface.canvas`, `surface.card`, `border.subtle` / `border.default` / `border.strong` (HC), `text.primary`, `text.secondary`, `text.muted`, `accent.text`, `accent.focus`, `type.body`, `type.label`, `type.caption`, `radius.xl`, `elevation.1`, `space.4`–`space.12`, `bp.xs`–`bp.2xl` | **Skip-to-Content Link**, **Buttons** (Ghost `Back to Home`, Icon-Only utility triggers), **Popovers** (Theme, Text-Size, Language stub), **Tooltips**, centered **Study Card** (`max-w 440px–480px`) | Single `<h1>` inside card; centered measure on desktop; opaque solid `2px` border in HC; `44×44px` touch floor. |
| **(a) Sign Up (`/signup`)** | `surface.elevated` (inputs), `border.default`, `border.strong`, `accent.bg` / `accent.bgHover` / `accent.bgActive`, `accent.focus`, `state.info.*` (`TU-OQ-06` hook), `state.warning.*` (`429`/OAuth cancel), `state.error.*` (invalid/submit fail), `text.primary`, `text.muted`, `type.h1`, `type.label`, `type.body`, `type.caption`, `type.code` (`request_id`), `radius.md`, `radius.lg`, `space.2`–`space.6` | **Buttons** (Primary `lg`, Secondary `lg` Google OAuth), **Text Input** (Name, Email), **Password Input** (w/ Show/Hide toggle), **Checkbox** (Terms/Privacy, **unchecked default**), **Inline Alert Banner** (info/warning/error/offline) | Non-enumerating duplicate feedback; `SEC-OQ-03` neutral password hint slot; `TU-OQ-06` minor-policy hook; `aria-busy` on submit. |
| **(b) Log In (`/login`)** | Same form tokens as `/signup` + `state.offline.*` (offline banner) | **Buttons** (Primary `lg`, Secondary `lg` OAuth, Text link `Forgot password?`), **Text Input**, **Password Input**, **Inline Alert Banner** (session expired, invalid creds, `429`, offline, server error) | Generic non-enumerating invalid-credentials copy; no token storage in `localStorage`/`sessionStorage`. |
| **(c) Email Verification (`/verify-email`)** | `surface.card`, `state.info.*` (pending), `state.success.*` (verified), `state.warning.*` (expired/invalid), `text.primary`, `text.secondary`, `type.h1`, `type.body`, `type.label`, `radius.md`, `radius.lg`, `space.3`–`space.6` | **Inline Alert Banner / Status Header**, **Buttons** (Primary `Continue to setup`, Secondary `Resend` w/ `tabular-nums` cooldown, Ghost `Use a different email` / `Skip to dashboard`) | Masked email display; polite SR update only when cooldown finishes (not per tick). |
| **(d) Forgot & Reset Password** | Same form tokens + `state.info.*` (neutral sent confirmation), `state.success.*` (updated confirmation), `state.warning.*` (expired/used token), `state.error.*` (mismatch/error) | **Text Input** (Email), **Password Input** ×2 (New + Confirm, independent Show/Hide toggles), **Buttons** (Primary, Secondary, Ghost), **Inline Alert Banner** | Identical neutral confirmation copy regardless of email existence; notes other sessions signed out on reset. |
| **(e) Onboarding Stepper (`/onboarding`)** | `surface.canvas`, `surface.card`, `surface.subtle` (stepper track & reading preview well), `border.subtle` / `border.default`, `accent.bg` (stepper fill/active), `accent.focus`, `state.info.*` (leaderboard/privacy note), `text.primary`, `text.secondary`, `type.h1`–`type.h3`, `type.body`, `type.body.sm`, `type.caption`, `radius.md`–`radius.xl`, `radius.full` (progress/toggle), `elevation.1`, `space.2`–`space.8` | **Study Card** (container + reading preview box, max 2-level nesting), **Compact Stepper** (3-step indicator + progress bar), **Radio Group** (segment cards), **Segmented Control** (language, density, theme, text size), **Toggle Switch** (memory), **Checkbox** (`ai_training_opt_in`, **unchecked default**), **Inline Alert Banner**, **Buttons** (`Back`, `Skip`, `Next`/`Finish`) | `Skip` / `Set up later` accessible on every step; live bilingual + equation preview inside Step 2; zero dark-pattern nudges or confetti. |

---

## 5. Responsive, Accessibility & Theme-Parity Rules

### 5.1 Mobile-First Breakpoint Matrix (`bp.xs`–`bp.2xl`)

| Breakpoint Token | Viewport Width | Auth Card / Onboarding Behavior | Controls & Spacing |
| :--- | :---: | :--- | :--- |
| **`bp.xs`** *(base)* | `< 640px` (`320px–639px`) | Full-width card inside `space.4` (`16px`) outer gutters; compact header (`← Home` + condensed utility icons); single-script `Gyaani` fallback below `360px` | Full-width stacked buttons (`min-h 48px`); radio/segment options stack vertically; `16px` (`type.body`) min input font size; `Skip` always visible without overflow |
| **`bp.sm`** | `640px–767px` | Centered card (`max-w 460px` auth / `560px` onboarding) | Inline `Back` / `Skip` / `Next` footer row where labels fit cleanly |
| **`bp.md`** | `768px–1023px` | Centered card (`max-w 480px` auth / `640px` onboarding); comfortable breathing space | Segmented controls sit horizontally when Devanagari/large text fits; wrap gracefully otherwise |
| **`bp.lg` – `bp.2xl`** | `>= 1024px` | Centered editorial card (`440px–480px` auth; `640px–720px` onboarding) inside calm `surface.canvas` field *(optional subtle left value panel `>= bp.xl` if ever revisited)* | Generous `space.6`–`space.8` card padding; `1440px` max header container |

### 5.2 Reflow, Zoom & Touch-Target Rules

- **`320px` Reflow & `400%` Zoom (`WCAG 2.1 1.4.10`):** Zero horizontal page scrolling across every auth screen, error banner, and onboarding step. Multi-option segmented controls wrap cleanly to 2×2 or vertical stacks when enlarged to `1.30×` Extra Large text size + `200%–400%` zoom.
- **Minimum Touch Targets (`44×44px`):** Every input, Google OAuth button, submit button, password Show/Hide toggle, checkbox/radio row, toggle switch, segmented option, stepper `Skip`/`Back`/`Next` button, and header utility icon enforces **`>= 44×44px`** hit target with **`>= 8px` (`space.2`)** gap.

### 5.3 Input Ergonomics (`autocomplete` & `inputmode`)

| Field | `type` | `autocomplete` | `inputmode` | Extra Rule |
| :--- | :---: | :---: | :---: | :--- |
| **Full Name (optional)** | `text` | `name` | `text` | Supports UTF-8 Devanagari & Latin names; never strip accents/matras |
| **Email Address** | `email` | `email` / `username` | `email` | Disable autocapitalization & autocorrect; trim outer whitespace before submit |
| **Log-In Password** | `password` / `text` *(toggled)* | `current-password` | — | Never block paste; preserve cursor on Show/Hide toggle |
| **Sign-Up / Reset New Password** | `password` / `text` *(toggled)* | `new-password` | — | Never block paste or password managers (`WCAG 3.3.8` Accessible Auth!) |
| **Confirm New Password** | `password` / `text` *(toggled)* | `new-password` | — | Independent Show/Hide toggle; validate match on blur/submit |

### 5.4 Keyboard Navigation, Focus & ARIA Announcements

- **Skip Link & Landmarks:** `Skip to main content` first focusable link → `<header>`, `<main id="main-content">`, `<footer>`. Single `<h1>` per screen (matches current step title inside onboarding).
- **Focus Indicators:** Visible `2px–3px` `accent.focus` `:focus-visible` ring (`2px` offset; double ring in HC) across all inputs, toggles, checkboxes, links, and icon buttons.
- **Error & Status Announcements:**
  - `aria-invalid="true"` + `aria-describedby` linking every invalid field to its visible error message ID.
  - **`role="alert"` / `aria-live="assertive"`:** Top-level form validation summary, invalid-credentials error, session-expired redirect blocking notice, failed submit/OAuth error.
  - **`role="status"` / `aria-live="polite"`:** Password shown/hidden toggle, resend cooldown *finished* notice, onboarding step change announcement (*"Step 2 of 3: Reading Comfort & Display"*), theme/text-size updated confirmation.
- **Focus Management on Step Change:** Advancing/going back in `/onboarding` moves keyboard focus smoothly to the new step heading (`tabindex="-1"`) so screen-reader and keyboard users immediately hear context.
- **Accessible Auth (`WCAG 2.2 / 3.3.8`):** Never block password pasting or password managers; avoid cognitive puzzle CAPTCHAs inside the core design unless abuse mitigation later requires an accessible alternative.

### 5.5 Motion, Four-Theme Parity & Bilingual Expansion

- **Calm Motion & `prefers-reduced-motion: reduce`:** Subtle `120ms–200ms` transitions on step fade, banner reveal, and toggle thumb; under `prefers-reduced-motion: reduce`, degrade to instant swaps or `<= 80ms` opacity fades. Zero confetti, bouncing checkmarks, or shaking invalid-input gimmicks.
- **Four-Theme Parity (`Light`, `Dark`, `Light HC`, `Dark HC`):** Inherit Task 2.2 semantic tokens exclusively — solid `2px` borders and double `:focus-visible` rings in HC; monochrome wordmark in HC; zero translucent blurs; zero low-contrast placeholder text replacing visible labels.
- **Bilingual Expansion Tolerance (`EN` / `HI`):** Accommodate ~25–40% longer Hindi button/label/hint strings without fixed widths or `overflow: hidden` fixed heights; generous Devanagari line heights; **zero** negative letter-spacing or `text-transform: uppercase` on Devanagari glyphs.

---

## 6. Carried-Forward Open Questions, Deferred Items & Acceptance Criteria

### 6.1 Open Questions Preserved Intact (Zero Invented Answers)

| ID | Open Question / Unresolved Item | Impact on Auth & Onboarding | Target Resolution | Tag |
| :--- | :--- | :--- | :--- | :--- |
| **`OQ-02`** | **Authentication Provider Implementation** (direct FastAPI OAuth/JWT vs. Supabase Auth candidate) | All screens stay vendor-neutral; zero provider-specific widgets or SDK flows locked. | **Phase 5** (Auth setup) / engineering sign-off | `Open Question` |
| **`SEC-OQ-03`** | **Password Policy, Email-Verification Gate & Token TTLs** (exact complexity/min length, hard-gate vs. soft-gate verification, reset/invite TTLs, session/refresh `Max-Age`) | Neutral password-rule hint slot & dual-compatible verification copy prepared; zero invented numbers. | **Phase 5** Auth implementation | `Open Question` |
| **`TU-OQ-06`** | **Younger-Student / Minor Guardrails (Classes 6–8)** (age-gating, guardian consent, plain-language privacy notice readability) | Explicit neutral hook reserved on `/signup` + plain-language Step 3 privacy copy; zero invented age cutoffs or legal consent flow. | Research / Legal Review | `Open Question` |
| **`OQ-10` / `MVP-UNR-08`** | **Full Day-One Hindi UI Chrome Localization** | Header language control stays a **stub**; onboarding explicitly distinguishes study-output language from UI chrome. | **Phase 2** Frontend/UX Plan | `Open Question` |
| **`TU-OQ-09`** | **Hindi Output Terminology Style** (everyday academic Hindi + inline English terms vs. formal-Hindi toggle) | Step 1 language selector covers `EN`/`HI` broadly without fixing sub-styles. | **Phase 2** / V1–V2 Research | `Open Question` |
| **`TU-OQ-10`** | **Empirical Cohort Validation (V1–V3)** | Step 1 segment options & density defaults reflect unvalidated hypotheses. | V1–V3 User Research | `Open Question` |

#### Related Cross-Phase Open Items Referenced Without Invented Answers

- **`SEC-OQ-06`:** Exact CORS origins, CSP directives, and refresh-cookie `SameSite` (`Lax` vs. `Strict`) profile. **`Open Question`**
- **`OQ-09` / `OQ-12` / `MVP-UNR-15`:** Auth/resend rate-limit windows & exact audit/log/backup retention durations. **`Open Question`**
- **`MVP-UNR-11` / `SEC-OQ-02`:** Offline IndexedDB storage wipe & optional client-side encryption details on logout. **`Open Question`**

### 6.2 Explicitly Deferred from Task 2.5

| Item | Target Task / Phase | Tag |
| :--- | :--- | :--- |
| Main **Dashboard & Navigation Shell** (empty first-run dashboard, collapsible sidebar, mobile drawer, customizable widgets, School/College/Competitive layouts) | **Phase 2, Task 2.6** | `Deferred` |
| Remaining core app screen wireframes (Workspaces, Study Kit, Ask AI/Doubt Solver, Quizzes, Exam Simulation, Planner, Settings) | **Phase 2, Tasks 2.7–2.10** | `Deferred` |
| SVG brand wordmark, Google icon asset, uniform-stroke icons, React/TSX components, Tailwind/CSS, React Hook Form + Zod wiring & font bundling | **Phase 3** (`Project Foundation & Frontend`) | `Deferred` |
| Live auth backend, PKCE/`state`/`nonce` validation, refresh-token rotation + reuse detection, password KDF (`argon2-cffi`), email delivery & `GATE-AUTH-01` tests | **Phase 5** (`Authentication & User Management`) | `Deferred` |
| Final legal review of Privacy Policy, Terms of Service, Fair-Use Policy, and minor/guardian-consent disclosures | Pre-Launch Legal Review | `Deferred` |
| Live `@axe-core/playwright` audits, NVDA/VoiceOver screen-reader passes, `320px`/`400%` zoom QA & 4-theme screenshot diffing | **Phases 3–12** | `Deferred` |

### 6.3 Task 2.5 Acceptance Criteria (Pass/Fail Review Checklist)

| Check ID | Acceptance Criterion | Status |
| :--- | :--- | :---: |
| **`AO-AC-01`** | Documents metadata, upstream baselines (`daa3ea8`, `0739a00`, `731fc46`, `49c31e7`, `72c17f0`), documentation-only/no-code/no-SVG/vendor-neutral scope boundaries, and the 5-tag taxonomy (`Approved`, `Proposed`, `Open Question`, `Deferred`, `Assumption`). | **Pass** |
| **`AO-AC-02`** | Defines shared calm Auth Shell (bilingual `Gyaani / ज्ञानी` lockup, `← Back to Home`, theme/text-size/language-stub utilities), provider-neutral Google OAuth (PKCE/`state`/`nonce`/CSRF) + Email/Password contract, end-to-end flow diagram, and security UX guardrails (generic non-enumerating errors, rate-limit cooldown, `request_id`, password toggles, zero pre-checked consent, no fake urgency, offline honesty). | **Pass** |
| **`AO-AC-03`** | Specifies desktop & mobile ASCII wireframes, states, and draft copy for all 5 required areas: (a) `/signup` (w/ `SEC-OQ-03` hint slot, unchecked Terms/Privacy, `TU-OQ-06` hook), (b) `/login` (w/ session-expired & generic invalid-creds states), (c) `/verify-email` (masked email, cooldown timer, different email, verified & expired link), (d) `/forgot-password` & `/reset-password` (neutral non-enumerating confirmation, dual toggles, session-revocation note, expired token), and (e) skippable 3-step `/onboarding` (segment, `EN`/`HI`, density, theme/text-size live preview, plain privacy/memory/Group AI notice, `Skip`/`Set up later` to Task 2.6 Dashboard). | **Pass** |
| **`AO-AC-04`** | Maps every screen strictly to **Task 2.2 semantic tokens only** (zero duplicated raw hex tables) and **Task 2.3 reusable components** (Text/Password Inputs, Buttons, Inline Alert Banners, Checkboxes, Toggle Switches, Segmented Controls/Radios, Compact Stepper, Tooltips, Popovers, Study Cards). | **Pass** |
| **`AO-AC-05`** | Covers mobile-first breakpoints (`bp.xs`–`bp.2xl`), `320px`/`400%` zoom reflow, `44×44px` minimum touch targets, `autocomplete`/`inputmode` guidance (incl. paste-friendly accessible auth), `aria-invalid`/`aria-describedby`/`aria-live="polite"`/`"assertive"`, focus management on step change, `:focus-visible`, `prefers-reduced-motion: reduce`, 4-theme parity, and Devanagari expansion tolerance. | **Pass** |
| **`AO-AC-06`** | Preserves all unresolved open questions (`OQ-02`, `SEC-OQ-03`, `TU-OQ-06`, `OQ-10`/`MVP-UNR-08`, `TU-OQ-09`, `TU-OQ-10`, plus `SEC-OQ-06`, `OQ-09`/`OQ-12`/`MVP-UNR-15`, `MVP-UNR-11`/`SEC-OQ-02`) verbatim without inventing answers, and lists Task 2.6 / Tasks 2.7–2.10 / Phase 3 / Phase 5 / Phases 3–12 deferrals accurately. | **Pass** |
| **`AO-AC-07`** | Creates **only** `AUTH_AND_ONBOARDING_DESIGN.md` (`v0.1.0` draft) with zero React/TSX/HTML/CSS/Tailwind/JSON/SVG code, zero edits to earlier specs or the 5 tracking docs, and zero Git write actions. | **Pass** |
| **`AO-AC-08`** | **User Review & Approval:** Formally reviewed and approved by Aditya Kumar Singh before updating tracking docs and beginning Task 2.6. | **Pass (Approved 2026-12-23)** |
