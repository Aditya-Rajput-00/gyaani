import { useEffect, useState, type KeyboardEvent } from 'react';
import { Link, useLocation } from 'react-router-dom';
import {
  AiContextPill,
  Button,
  CitationChip,
  Drawer,
  LowConfidenceBanner,
  ProvenanceBadge,
  StudyCard,
} from '../components';
import { usePreferences, type TextScale, type ThemeMode } from '../context/PreferencesContext';
import { useOnlineStatus } from '../hooks/useOnlineStatus';
import './pages.css';

const NAV_LINKS = [
  { href: '#how-it-works', label: 'How It Works' },
  { href: '#features', label: 'Features' },
  { href: '#trust-privacy', label: 'Trust & Privacy' },
  { href: '#faq', label: 'FAQ' },
] as const;

const THEME_OPTIONS: readonly { value: ThemeMode; label: string }[] = [
  { value: 'light', label: 'Light' },
  { value: 'dark', label: 'Dark' },
  { value: 'light-hc', label: 'Light HC' },
  { value: 'dark-hc', label: 'Dark HC' },
];

const TEXT_SCALE_OPTIONS: readonly { value: TextScale; label: string }[] = [
  { value: '0.90', label: 'Text 0.90×' },
  { value: '1.00', label: 'Text 1.00×' },
  { value: '1.15', label: 'Text 1.15×' },
  { value: '1.30', label: 'Text 1.30×' },
];

const PROBLEMS = [
  {
    title: 'Understanding',
    text: 'Long textbooks, slide decks, handwritten pages, and cross-language lectures are slow to unpack. Gyaani gives structured explanations, visuals, and grounded Q&A in English or Hindi.',
  },
  {
    title: 'Revision',
    text: 'Condensing notes takes hours before real study starts. Build source-linked study kits, pair manual selection with 4-signal recommendations, and keep revision schedules calm.',
  },
  {
    title: 'Memory Retention',
    text: 'Passive re-reading feels familiar while fading before exam day. Practice with quizzes, flashcards, spaced-repetition queues, and 5-part wrong-answer remediation.',
  },
  {
    title: 'Exam Preparation',
    text: 'Track readiness deterministically with weak-topic views, clearly labeled PYQs, and calm timed exam simulation—with zero rank promises or countdown panic.',
  },
] as const;

const WORKFLOW_STEPS = [
  {
    step: 1,
    title: 'Upload Material',
    text: 'Add .pdf, .pptx, .docx, pasted notes, scanned pages (OCR/HWR), or 1 YouTube link per chat when accessible transcripts exist. Choose whether to keep originals.',
  },
  {
    step: 2,
    title: 'Grounded Study Kit',
    text: 'Get editable summaries, definitions, preserved LaTeX formulas, flashcards, quizzes, 9 visual formats, and source citations with version history.',
  },
  {
    step: 3,
    title: 'Active Recall & Practice',
    text: 'Switch across 5 teaching modes, test with MCQ / True-False / Short Answer, review 5-part feedback, and study with a 25/5 Pomodoro or custom timer.',
  },
  {
    step: 4,
    title: 'Personalized Revision',
    text: 'Follow spaced-repetition queues, approve every AI-suggested schedule change, sync optionally with Google Calendar, and export bilingual PDF revision packs.',
  },
] as const;

const AUDIENCES = [
  {
    id: 'school',
    label: 'School (Classes 6–12)',
    summary:
      'Plain-language chapter explanations, definitions, formula sheets, English/Hindi study outputs, and printable PDF revision packs suited for school and board exams.',
  },
  {
    id: 'college',
    label: 'College (UG / PG)',
    summary:
      'Fast synthesis across dense lecture decks (.pptx), PDFs, handouts (.docx), and seminar notes with preserved LaTeX formulas and source-cited Q&A.',
  },
  {
    id: 'exams',
    label: 'Competitive Exams',
    summary:
      'Long-term spaced repetition, weak-concept remediation, clearly labeled PYQ vs. AI practice sets, and calm timed exam simulation—with zero rank hype.',
  },
] as const;

const TEACHING_MODES = [
  {
    id: 'explain',
    label: 'Explain',
    summary: 'Step-by-step plain-language walkthroughs anchored to your uploaded material.',
  },
  {
    id: 'deep',
    label: 'Deep Learning',
    summary: 'Connects underlying principles, edge cases, derivations, and cross-topic links.',
  },
  {
    id: 'socratic',
    label: 'Socratic',
    summary: 'Guides understanding with targeted questions before revealing the full answer.',
  },
  {
    id: 'exam',
    label: 'Exam',
    summary: 'Focuses on structured answer framing, common pitfalls, and key scoring concepts.',
  },
  {
    id: 'quick',
    label: 'Quick Revision',
    summary: 'Crisp formulas, key definitions, and rapid checkpoints for short review windows.',
  },
] as const;

const VISUAL_FORMATS = [
  'Flowcharts',
  'Concept maps',
  'Mind maps',
  'Educational diagrams',
  'Timelines',
  'Process illustrations',
  'Step-by-step visuals',
  'Charts / graphs',
  'Labeled diagrams',
] as const;

const TRUST_PILLARS = [
  {
    title: 'Workspace Isolation & Control',
    text: 'Personal workspaces are private by default. Choose whether to retain originals, and delete original files, single study kits, preference memory, or your full account independently.',
  },
  {
    title: 'Consent-First AI Privacy',
    text: 'Private uploads, notes, and memory are never used to train AI models without explicit opt-in consent. Provider data-retention terms are evaluated separately.',
  },
  {
    title: '100% Free & Transparent',
    text: 'No subscriptions, credit packs, or paid feature walls. Fair-use limits exist solely to keep shared compute reliable for every student.',
  },
  {
    title: 'Accessible & Bilingual Ready',
    text: 'WCAG 2.1 AA target with Light, Dark, Light HC, and Dark HC themes, 0.90×–1.30× text scaling, reduced motion support, English/Hindi outputs, and LaTeX math.',
  },
] as const;

const FAQS = [
  {
    id: 'free',
    q: 'Is Gyaani really free for students?',
    a: 'Yes. Gyaani has no subscriptions or paid feature walls. Transparent fair-use limits protect reliability for everyone; exact numeric caps will be published before public launch.',
  },
  {
    id: 'inputs',
    q: 'Which files, images, and links can I study with?',
    a: 'Multi-document uploads (.pdf, .pptx, .docx), pasted personal notes, scanned PDFs/images via OCR, Hindi & English handwriting recognition, and 1 YouTube URL per chat when accessible transcripts exist. Audio and video file uploads are not supported.',
  },
  {
    id: 'ocr',
    q: 'How do OCR and handwriting recognition handle poor scans?',
    a: 'When text extraction or handwriting legibility is uncertain, Gyaani displays a visible low-confidence warning instead of guessing and lets you edit the extracted text directly with version history.',
  },
  {
    id: 'privacy',
    q: 'How is my privacy protected? Will AI train on my notes?',
    a: 'Personal workspaces are private by default, and Shared Group AI keeps personal memory off. Private uploads are never used to train AI models without explicit opt-in consent. Active deletion and delayed backup/log expiration are explained clearly.',
  },
  {
    id: 'hindi-math',
    q: 'Does Gyaani support Hindi and math formulas?',
    a: 'Yes. Study outputs support English and Hindi (EN→EN, HI→HI, EN→HI, HI→EN) while preserving canonical technical terms, Devanagari line height, and LaTeX math notation. Full Day-One Hindi UI-chrome scope remains an open decision.',
  },
  {
    id: 'guarantees',
    q: 'Does Gyaani guarantee exam ranks or predict cutoffs?',
    a: 'No. Progress tracking and Preparation Scores reflect recorded practice only, stay hidden behind a neutral "Not enough data yet" state until enough practice is logged, and separate Verified PYQ, AI-Generated, and Student-Created items.',
  },
  {
    id: 'offline',
    q: 'Can I study offline or install a mobile app?',
    a: 'Gyaani is a responsive browser web app (no native apps or installable PWA on Day One). Saved materials and flashcards remain readable offline with safe reconnect sync, while offline AI generation and live collaboration are disabled.',
  },
] as const;

function moveTabFocus(
  event: KeyboardEvent<HTMLButtonElement>,
  ids: readonly string[],
  currentIndex: number,
  onSelect: (id: string) => void,
) {
  let nextIndex = -1;
  if (event.key === 'ArrowRight') nextIndex = (currentIndex + 1) % ids.length;
  if (event.key === 'ArrowLeft') nextIndex = (currentIndex - 1 + ids.length) % ids.length;
  if (event.key === 'Home') nextIndex = 0;
  if (event.key === 'End') nextIndex = ids.length - 1;
  if (nextIndex === -1) return;

  event.preventDefault();
  onSelect(ids[nextIndex]);
  document.getElementById(`tab-${ids[nextIndex]}`)?.focus();
}

export function LandingPage() {
  const { theme, setTheme, textScale, setTextScale } = usePreferences();
  const { hash } = useLocation();
  const isOnline = useOnlineStatus();
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [audienceId, setAudienceId] = useState<string>(AUDIENCES[0].id);
  const [modeId, setModeId] = useState<string>(TEACHING_MODES[0].id);
  const [openFaqIds, setOpenFaqIds] = useState<readonly string[]>(['free']);
  const [previewRef, setPreviewRef] = useState<string | null>(null);

  useEffect(() => {
    if (!hash) return;
    const target = document.getElementById(hash.slice(1));
    target?.scrollIntoView();
  }, [hash]);

  const selectedAudience = AUDIENCES.find((item) => item.id === audienceId) ?? AUDIENCES[0];
  const selectedMode = TEACHING_MODES.find((item) => item.id === modeId) ?? TEACHING_MODES[0];

  function toggleFaq(id: string) {
    setOpenFaqIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id],
    );
  }

  return (
    <div id="top" className="gy-landing">
      <a href="#main-content" className="gy-page-skip">
        Skip to main content
      </a>

      <header className="gy-landing-header">
        <div className="gy-page-container gy-landing-header__inner">
          <div className="gy-landing-header__left">
            <div className="gy-landing-header__mobile-actions">
              <Button
                variant="icon"
                aria-label="Open navigation menu"
                aria-expanded={drawerOpen}
                onClick={() => setDrawerOpen(true)}
              >
                <svg className="gy-icon" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                  <path
                    d="M2.5 4h11M2.5 8h11M2.5 12h11"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                  />
                </svg>
              </Button>
            </div>
            <a href="#top" className="gy-page-brand">
              <span>Gyaani</span>
              <span className="gy-page-brand__hi gy-page-brand__hi--compact" lang="hi">
                ज्ञानी
              </span>
            </a>
          </div>

          <nav className="gy-landing-nav" aria-label="Primary landing navigation">
            {NAV_LINKS.map((link) => (
              <a key={link.href} href={link.href} className="gy-landing-nav__link">
                {link.label}
              </a>
            ))}
          </nav>

          <div className="gy-landing-header__desktop-tools">
            <label className="sr-only" htmlFor="landing-theme">
              Theme
            </label>
            <select
              id="landing-theme"
              className="gy-page-select"
              value={theme}
              onChange={(event) => setTheme(event.target.value as ThemeMode)}
            >
              {THEME_OPTIONS.map((opt) => (
                <option key={opt.value} value={opt.value}>
                  {opt.label}
                </option>
              ))}
            </select>

            <label className="sr-only" htmlFor="landing-scale">
              Text size
            </label>
            <select
              id="landing-scale"
              className="gy-page-select"
              value={textScale}
              onChange={(event) => setTextScale(event.target.value as TextScale)}
            >
              {TEXT_SCALE_OPTIONS.map((opt) => (
                <option key={opt.value} value={opt.value}>
                  {opt.label}
                </option>
              ))}
            </select>

            <Link to="/login" className="gy-page-btn-link gy-page-btn-link--ghost">
              Log In
            </Link>
            <Link to="/signup" className="gy-page-btn-link gy-page-btn-link--primary">
              Get Started
            </Link>
          </div>

          <div className="gy-landing-header__mobile-actions">
            <Link to="/signup" className="gy-page-btn-link gy-page-btn-link--primary">
              Get Started
            </Link>
          </div>
        </div>

        {!isOnline && (
          <div className="gy-landing-offline" role="status">
            <div className="gy-page-container">
              Offline — account sign-up and login require an internet connection.
            </div>
          </div>
        )}
      </header>

      <Drawer
        open={drawerOpen}
        onClose={() => setDrawerOpen(false)}
        title="Gyaani Navigation"
        side="left"
      >
        <nav className="gy-landing-drawer-nav" aria-label="Mobile landing navigation">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="gy-page-btn-link gy-page-btn-link--ghost"
              onClick={() => setDrawerOpen(false)}
            >
              {link.label}
            </a>
          ))}

          <div className="gy-landing-drawer-group">
            <label htmlFor="drawer-theme" className="gy-field__label">
              Appearance
            </label>
            <select
              id="drawer-theme"
              className="gy-page-select"
              value={theme}
              onChange={(event) => setTheme(event.target.value as ThemeMode)}
            >
              {THEME_OPTIONS.map((opt) => (
                <option key={opt.value} value={opt.value}>
                  {opt.label}
                </option>
              ))}
            </select>

            <label htmlFor="drawer-scale" className="gy-field__label">
              Text size
            </label>
            <select
              id="drawer-scale"
              className="gy-page-select"
              value={textScale}
              onChange={(event) => setTextScale(event.target.value as TextScale)}
            >
              {TEXT_SCALE_OPTIONS.map((opt) => (
                <option key={opt.value} value={opt.value}>
                  {opt.label}
                </option>
              ))}
            </select>
            <p className="gy-muted-caption">
              Study outputs support English and Hindi; full Hindi UI-chrome scope is pending review.
            </p>
          </div>

          <div className="gy-landing-drawer-group">
            <Link
              to="/login"
              className="gy-page-btn-link gy-page-btn-link--secondary gy-full-width"
              onClick={() => setDrawerOpen(false)}
            >
              Log In
            </Link>
            <Link
              to="/signup"
              className="gy-page-btn-link gy-page-btn-link--primary gy-full-width"
              onClick={() => setDrawerOpen(false)}
            >
              Get Started — Free
            </Link>
          </div>
        </nav>
      </Drawer>

      <main id="main-content" tabIndex={-1}>
        <section className="gy-landing-section" aria-labelledby="hero-heading">
          <div className="gy-page-container">
            <div className="gy-hero">
              <div className="gy-hero__copy">
                <p className="gy-landing-eyebrow">
                  Gyaani · <span lang="hi">ज्ञानी</span>
                </p>
                <h1 id="hero-heading" className="gy-hero__title">
                  Learn Smarter. Remember Better.
                </h1>
                <p className="gy-landing-lead">
                  Upload PDFs, slides, Word docs, handwritten notes, or an accessible YouTube
                  lecture link. Build source-cited summaries, formulas, quizzes, and flashcards in
                  English or Hindi—free for students, without exam hype.
                </p>
                <div className="gy-hero__actions">
                  <Link
                    to="/signup"
                    className="gy-page-btn-link gy-page-btn-link--primary gy-page-btn-link--lg"
                  >
                    Get Started — Free
                  </Link>
                  <a
                    href="#how-it-works"
                    className="gy-page-btn-link gy-page-btn-link--secondary gy-page-btn-link--lg"
                  >
                    See How It Works
                  </a>
                </div>
              </div>

              <StudyCard
                title="Thermodynamics · First Law"
                badge={<AiContextPill mode="private" />}
                footer={<span>Review due: 4 flashcards · Illustrative example only</span>}
              >
                <p className="gy-preview-note">
                  Conceptual preview (adapts automatically across Light, Dark, and High-Contrast
                  themes).
                </p>
                <div className="gy-preview-equation" aria-label="dU equals dQ minus dW">
                  dU = dQ − dW
                </div>
                <div className="gy-preview-row">
                  <CitationChip chunkId="demo_p14" label="p. 14" verified />
                  <CitationChip chunkId="demo_s06" label="Slide 6" verified />
                </div>
                <div className="gy-preview-row">
                  <ProvenanceBadge type="verified_pyq" />
                  <ProvenanceBadge type="ai_generated" />
                </div>
              </StudyCard>
            </div>

            <ul className="gy-hero-strip" aria-label="Core commitments">
              <li>100% Free (Fair-Use Limits)</li>
              <li>Source-Grounded Citations</li>
              <li>English &amp; Hindi Outputs</li>
              <li>Private by Default</li>
              <li>WCAG 2.1 AA Themes</li>
              <li>No Exam Guarantees</li>
            </ul>
          </div>
        </section>

        <section
          id="how-it-works"
          className="gy-landing-section gy-landing-section--subtle"
          aria-labelledby="how-heading"
        >
          <div className="gy-page-container">
            <div className="gy-landing-section__head">
              <h2 id="how-heading" className="gy-landing-h2">
                Built around four everyday study problems
              </h2>
              <p className="gy-landing-lead">
                A calm four-step workflow turning raw study material into lasting recall.
              </p>
            </div>

            <div className="gy-grid-4">
              {PROBLEMS.map((problem) => (
                <StudyCard key={problem.title} title={problem.title}>
                  <p className="gy-step__text">{problem.text}</p>
                </StudyCard>
              ))}
            </div>

            <ol className="gy-steps" aria-label="Four-step Gyaani workflow">
              {WORKFLOW_STEPS.map((item) => (
                <li key={item.step} className="gy-step">
                  <span className="gy-step__num" aria-hidden="true">
                    {item.step}
                  </span>
                  <h3 className="gy-step__title">
                    Step {item.step}: {item.title}
                  </h3>
                  <p className="gy-step__text">{item.text}</p>
                </li>
              ))}
            </ol>

            <div style={{ marginTop: 'var(--space-8)' }}>
              <h3 className="gy-card__title" style={{ marginBottom: 'var(--space-3)' }}>
                Designed for learners across stages
              </h3>
              <div className="gy-tablist" role="tablist" aria-label="Student segments">
                {AUDIENCES.map((item, index) => (
                  <button
                    key={item.id}
                    id={`tab-${item.id}`}
                    type="button"
                    role="tab"
                    className="gy-tab"
                    aria-selected={item.id === selectedAudience.id}
                    aria-controls={`panel-${item.id}`}
                    tabIndex={item.id === selectedAudience.id ? 0 : -1}
                    onClick={() => setAudienceId(item.id)}
                    onKeyDown={(event) =>
                      moveTabFocus(
                        event,
                        AUDIENCES.map((a) => a.id),
                        index,
                        setAudienceId,
                      )
                    }
                  >
                    {item.label}
                  </button>
                ))}
              </div>
              <div
                id={`panel-${selectedAudience.id}`}
                role="tabpanel"
                aria-labelledby={`tab-${selectedAudience.id}`}
                className="gy-tabpanel"
              >
                <StudyCard>
                  <p className="gy-step__text">{selectedAudience.summary}</p>
                </StudyCard>
              </div>
            </div>
          </div>
        </section>

        <section id="features" className="gy-landing-section" aria-labelledby="features-heading">
          <div className="gy-page-container">
            <div className="gy-landing-section__head">
              <h2 id="features-heading" className="gy-landing-h2">
                Core tools built for deep, verifiable study
              </h2>
              <p className="gy-landing-lead">
                One calm visual language across teaching modes, visual explanations, provenance
                labels, and private vs. shared workspaces.
              </p>
            </div>

            <div className="gy-feature-stack">
              <div>
                <h3 className="gy-card__title" style={{ marginBottom: 'var(--space-3)' }}>
                  Five Teaching Modes
                </h3>
                <div className="gy-tablist" role="tablist" aria-label="Five teaching modes">
                  {TEACHING_MODES.map((mode, index) => (
                    <button
                      key={mode.id}
                      id={`tab-${mode.id}`}
                      type="button"
                      role="tab"
                      className="gy-tab"
                      aria-selected={mode.id === selectedMode.id}
                      aria-controls={`panel-${mode.id}`}
                      tabIndex={mode.id === selectedMode.id ? 0 : -1}
                      onClick={() => setModeId(mode.id)}
                      onKeyDown={(event) =>
                        moveTabFocus(
                          event,
                          TEACHING_MODES.map((m) => m.id),
                          index,
                          setModeId,
                        )
                      }
                    >
                      {mode.label}
                    </button>
                  ))}
                </div>
                <div
                  id={`panel-${selectedMode.id}`}
                  role="tabpanel"
                  aria-labelledby={`tab-${selectedMode.id}`}
                  className="gy-tabpanel"
                >
                  <StudyCard title={selectedMode.label}>
                    <p className="gy-step__text">{selectedMode.summary}</p>
                  </StudyCard>
                </div>
              </div>

              <div className="gy-grid-2">
                <StudyCard title="Nine Visual Learning Formats">
                  <ul className="gy-chip-list">
                    {VISUAL_FORMATS.map((format) => (
                      <li key={format} className="gy-chip">
                        {format}
                      </li>
                    ))}
                  </ul>
                  <p className="gy-muted-caption">
                    Theme-aware and color-blind-safe with non-color cues, alt text, and print-safe
                    PDF export.
                  </p>
                </StudyCard>

                <StudyCard title="Provenance & Source Citations">
                  <div className="gy-preview-row">
                    <ProvenanceBadge type="verified_pyq" />
                    <ProvenanceBadge type="ai_generated" />
                    <ProvenanceBadge type="student_created" />
                  </div>
                  <div className="gy-preview-row">
                    <CitationChip
                      chunkId="chk_p14"
                      label="p. 14"
                      verified
                      onSelect={setPreviewRef}
                    />
                    <CitationChip
                      chunkId="chk_yt0842"
                      label="08:42"
                      verified
                      onSelect={setPreviewRef}
                    />
                  </div>
                  {previewRef && (
                    <p className="gy-muted-caption" role="status">
                      Illustrative source chip selected:{' '}
                      <code className="gy-page-reqid">{previewRef}</code>
                    </p>
                  )}
                  <LowConfidenceBanner
                    reason="insufficient_context"
                    message="When your uploaded notes lack an answer, Gyaani says so clearly instead of guessing."
                  />
                </StudyCard>
              </div>

              <div className="gy-grid-2">
                <StudyCard title="Private Individual AI" badge={<AiContextPill mode="private" />}>
                  <ul className="gy-list-plain">
                    <li>Only you can see your personal chats, notes, and Preparation Score.</li>
                    <li>Uses opt-outable preference memory (review, edit, reset, or disable).</li>
                    <li>Weak topics never leak into shared spaces.</li>
                  </ul>
                </StudyCard>

                <StudyCard title="Shared Group AI" badge={<AiContextPill mode="group" />}>
                  <ul className="gy-list-plain">
                    <li>Personal preference memory is strictly off inside shared workspaces.</li>
                    <li>Zero leakage of individual quiz scores or weak-topic diagnostics.</li>
                    <li>Role-based access: Owner, Editor, Viewer, plus separate commenting.</li>
                  </ul>
                </StudyCard>
              </div>
            </div>

            <p className="gy-essentials">
              <strong>Also built in:</strong> Adaptive planner (Flexible / Balanced / Intensive with
              student approval), Pomodoro 25/5 &amp; custom timer, offline reading for saved
              materials and flashcards, bilingual/math PDF revision packs, optional two-way Google
              Calendar sync, and calm opt-in streaks &amp; hideable leaderboards.
            </p>
          </div>
        </section>

        <section
          id="trust-privacy"
          className="gy-landing-section gy-landing-section--subtle"
          aria-labelledby="trust-heading"
        >
          <div className="gy-page-container">
            <div className="gy-landing-section__head">
              <h2 id="trust-heading" className="gy-landing-h2">
                Built on trust, privacy, and calm accessibility
              </h2>
            </div>

            <div className="gy-grid-2">
              {TRUST_PILLARS.map((pillar) => (
                <StudyCard key={pillar.title} title={pillar.title}>
                  <p className="gy-step__text">{pillar.text}</p>
                </StudyCard>
              ))}
            </div>

            <div
              className="gy-page-inline-banner gy-page-inline-banner--info"
              role="note"
              style={{ marginTop: 'var(--space-6)' }}
            >
              <div className="gy-page-inline-banner__body">
                <strong>Honest readiness note:</strong> Preparation Scores reflect recorded practice
                only, stay hidden until enough data exists, and never guarantee exam ranks, cutoffs,
                or results.
              </div>
            </div>
          </div>
        </section>

        <section id="faq" className="gy-landing-section" aria-labelledby="faq-heading">
          <div className="gy-page-container">
            <div className="gy-faq">
              <h2
                id="faq-heading"
                className="gy-landing-h2"
                style={{ marginBottom: 'var(--space-6)' }}
              >
                Frequently Asked Questions
              </h2>

              {FAQS.map((item) => {
                const isOpen = openFaqIds.includes(item.id);
                return (
                  <div key={item.id} className="gy-faq-item">
                    <h3 style={{ fontSize: 'inherit' }}>
                      <button
                        type="button"
                        className="gy-faq-trigger"
                        aria-expanded={isOpen}
                        aria-controls={`faq-panel-${item.id}`}
                        onClick={() => toggleFaq(item.id)}
                      >
                        <span>{item.q}</span>
                        <span className="gy-faq-marker" aria-hidden="true">
                          {isOpen ? '−' : '+'}
                        </span>
                      </button>
                    </h3>
                    {isOpen && (
                      <div id={`faq-panel-${item.id}`} className="gy-faq-panel">
                        {item.a}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </section>
      </main>

      <footer className="gy-landing-footer">
        <div className="gy-page-container">
          <div className="gy-footer-grid">
            <div>
              <div className="gy-page-brand">
                <span>Gyaani</span>
                <span className="gy-page-brand__hi" lang="hi">
                  ज्ञानी
                </span>
              </div>
              <p className="gy-auth-tagline">Learn Smarter. Remember Better.</p>
            </div>

            <div>
              <h3 className="gy-footer-col__title">Product</h3>
              <ul className="gy-footer-links">
                <li>
                  <a href="#how-it-works">How It Works</a>
                </li>
                <li>
                  <a href="#features">Features</a>
                </li>
                <li>
                  <a href="#faq">FAQ</a>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="gy-footer-col__title">Trust &amp; Info</h3>
              <ul className="gy-footer-links">
                <li>
                  <a href="#trust-privacy">Privacy &amp; Data Control</a>
                </li>
                <li>
                  <a href="#trust-privacy">Fair-Use Limits</a>
                </li>
                <li>
                  <a href="#trust-privacy">Accessibility</a>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="gy-footer-col__title">Account</h3>
              <ul className="gy-footer-links">
                <li>
                  <Link to="/login">Log In</Link>
                </li>
                <li>
                  <Link to="/signup">Get Started — Free</Link>
                </li>
              </ul>
            </div>
          </div>

          <p className="gy-footer-note">
            Free for students (fair-use limits apply). Practice insights reflect recorded activity
            only and are not a guarantee of examination results.
          </p>
        </div>
      </footer>
    </div>
  );
}
