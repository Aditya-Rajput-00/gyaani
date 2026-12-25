import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Button, StudyCard } from '../components';
import { usePreferences, type TextScale, type ThemeMode } from '../context/PreferencesContext';
import './pages.css';

type TargetLevel = 'school' | 'college' | 'competitive';
type OutputLang = 'en' | 'hi';
type Density = 'relaxed' | 'balanced' | 'compact';

const TARGET_LEVELS: readonly { id: TargetLevel; label: string }[] = [
  { id: 'school', label: 'School Student (Classes 6–12)' },
  { id: 'college', label: 'College Student (UG / PG)' },
  { id: 'competitive', label: 'Competitive Exam Aspirant' },
];

const LANGUAGES: readonly { id: OutputLang; label: string }[] = [
  { id: 'en', label: 'English' },
  { id: 'hi', label: 'Hindi (हिन्दी)' },
];

const DENSITIES: readonly { id: Density; label: string }[] = [
  { id: 'relaxed', label: 'Relaxed' },
  { id: 'balanced', label: 'Balanced' },
  { id: 'compact', label: 'Focused Compact' },
];

const THEMES: readonly { id: ThemeMode; label: string }[] = [
  { id: 'light', label: 'Light' },
  { id: 'dark', label: 'Dark' },
  { id: 'light-hc', label: 'Light HC' },
  { id: 'dark-hc', label: 'Dark HC' },
];

const SCALES: readonly { id: TextScale; label: string }[] = [
  { id: '0.90', label: '0.90×' },
  { id: '1.00', label: '1.00×' },
  { id: '1.15', label: '1.15×' },
  { id: '1.30', label: '1.30×' },
];

export function OnboardingPage() {
  const navigate = useNavigate();
  const { theme, setTheme, textScale, setTextScale } = usePreferences();
  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [targetLevel, setTargetLevel] = useState<TargetLevel>('college');
  const [language, setLanguage] = useState<OutputLang>('en');
  const [density, setDensity] = useState<Density>('balanced');
  const [memoryEnabled, setMemoryEnabled] = useState(false);
  // Explicit unchecked consent defaults (PDR-006 / MEM-005 / MVP-046).
  const [aiTrainingOptIn, setAiTrainingOptIn] = useState(false);
  const [leaderboardOptIn, setLeaderboardOptIn] = useState(false);

  const progressPercent = Math.round((step / 3) * 100);

  function goToDashboard() {
    navigate('/dashboard');
  }

  return (
    <div className="gy-auth-shell">
      <a href="#main-content" className="gy-page-skip">
        Skip to main content
      </a>

      <header className="gy-auth-header">
        <Link to="/" className="gy-page-brand">
          <span>Gyaani</span>
          <span className="gy-page-brand__hi gy-page-brand__hi--compact" lang="hi">
            ज्ञानी
          </span>
        </Link>

        <Button variant="ghost" onClick={goToDashboard}>
          Skip setup
        </Button>
      </header>

      <main id="main-content" className="gy-auth-main" tabIndex={-1}>
        <div className="gy-onboard-wrap">
          <div className="gy-onboard-progress-head">
            <span className="tabular-nums">Step {step} of 3</span>
            <span>Optional — change anytime in Settings</span>
          </div>
          <div
            className="gy-onboard-track"
            role="progressbar"
            aria-label="Onboarding progress"
            aria-valuemin={1}
            aria-valuemax={3}
            aria-valuenow={step}
          >
            <div className="gy-onboard-fill" style={{ width: `${progressPercent}%` }} />
          </div>

          <StudyCard>
            <h1 className="gy-auth-title">Set up your study space</h1>

            {step === 1 && (
              <div className="gy-auth-form">
                <fieldset className="gy-fieldset">
                  <legend className="gy-legend">Which best describes you?</legend>
                  <div className="gy-option-grid">
                    {TARGET_LEVELS.map((opt) => (
                      <label
                        key={opt.id}
                        className={`gy-option-card ${targetLevel === opt.id ? 'gy-option-card--selected' : ''}`}
                      >
                        <input
                          type="radio"
                          name="target-level"
                          value={opt.id}
                          checked={targetLevel === opt.id}
                          onChange={() => setTargetLevel(opt.id)}
                        />
                        <span>{opt.label}</span>
                      </label>
                    ))}
                  </div>
                </fieldset>

                <fieldset className="gy-fieldset">
                  <legend className="gy-legend">Preferred study output language</legend>
                  <div className="gy-option-grid gy-option-grid--row">
                    {LANGUAGES.map((opt) => (
                      <label
                        key={opt.id}
                        className={`gy-option-card ${language === opt.id ? 'gy-option-card--selected' : ''}`}
                      >
                        <input
                          type="radio"
                          name="output-lang"
                          value={opt.id}
                          checked={language === opt.id}
                          onChange={() => setLanguage(opt.id)}
                        />
                        <span lang={opt.id === 'hi' ? 'hi' : undefined}>{opt.label}</span>
                      </label>
                    ))}
                  </div>
                  <p className="gy-muted-caption">
                    Study kits and answers use this language; full Hindi UI-chrome decision remains
                    open (OQ-10 / MVP-UNR-08).
                  </p>
                </fieldset>

                <fieldset className="gy-fieldset">
                  <legend className="gy-legend">Dashboard density</legend>
                  <div className="gy-option-grid gy-option-grid--3">
                    {DENSITIES.map((opt) => (
                      <label
                        key={opt.id}
                        className={`gy-option-card ${density === opt.id ? 'gy-option-card--selected' : ''}`}
                      >
                        <input
                          type="radio"
                          name="density"
                          value={opt.id}
                          checked={density === opt.id}
                          onChange={() => setDensity(opt.id)}
                        />
                        <span>{opt.label}</span>
                      </label>
                    ))}
                  </div>
                </fieldset>
              </div>
            )}

            {step === 2 && (
              <div className="gy-auth-form">
                <fieldset className="gy-fieldset">
                  <legend className="gy-legend">Theme mode (applies immediately)</legend>
                  <div className="gy-option-grid gy-option-grid--4">
                    {THEMES.map((opt) => (
                      <label
                        key={opt.id}
                        className={`gy-option-card ${theme === opt.id ? 'gy-option-card--selected' : ''}`}
                      >
                        <input
                          type="radio"
                          name="theme-mode"
                          value={opt.id}
                          checked={theme === opt.id}
                          onChange={() => setTheme(opt.id)}
                        />
                        <span>{opt.label}</span>
                      </label>
                    ))}
                  </div>
                </fieldset>

                <fieldset className="gy-fieldset">
                  <legend className="gy-legend">Text size (MVP-038)</legend>
                  <div className="gy-option-grid gy-option-grid--4">
                    {SCALES.map((opt) => (
                      <label
                        key={opt.id}
                        className={`gy-option-card ${textScale === opt.id ? 'gy-option-card--selected' : ''}`}
                      >
                        <input
                          type="radio"
                          name="text-scale"
                          value={opt.id}
                          checked={textScale === opt.id}
                          onChange={() => setTextScale(opt.id)}
                        />
                        <span className="tabular-nums">{opt.label}</span>
                      </label>
                    ))}
                  </div>
                </fieldset>

                <div className="gy-preview-sample" aria-label="Live reading preview">
                  <span className="gy-muted-caption">Live reading preview (EN + HI + math)</span>
                  <p>Force equals mass times acceleration.</p>
                  <p lang="hi">बल = द्रव्यमान × त्वरण</p>
                  <code>F = m × a</code>
                </div>
              </div>
            )}

            {step === 3 && (
              <div className="gy-auth-form">
                <ul className="gy-list-plain">
                  <li>
                    Private by default — only you see personal notes, scores, and weak topics.
                  </li>
                  <li>Shared Group AI always keeps personal preference memory off.</li>
                  <li>Choose whether to retain or delete original files per upload.</li>
                </ul>

                <label className="gy-check-row">
                  <input
                    type="checkbox"
                    checked={memoryEnabled}
                    onChange={(event) => setMemoryEnabled(event.target.checked)}
                  />
                  <span className="gy-check-row__meta">
                    <span>Enable Automatic Preference Memory</span>
                    <span className="gy-check-row__hint">
                      Remembers language, teaching mode, and pacing in personal chats. Review, edit,
                      reset, or disable anytime in Settings.
                    </span>
                  </span>
                </label>

                <label className="gy-check-row">
                  <input
                    type="checkbox"
                    checked={aiTrainingOptIn}
                    onChange={(event) => setAiTrainingOptIn(event.target.checked)}
                  />
                  <span className="gy-check-row__meta">
                    <span>Optional: Allow my data to improve Gyaani AI models</span>
                    <span className="gy-check-row__hint">
                      Unchecked by default (ai_training_opt_in = false). Never required to use
                      Gyaani free.
                    </span>
                  </span>
                </label>

                <label className="gy-check-row">
                  <input
                    type="checkbox"
                    checked={leaderboardOptIn}
                    onChange={(event) => setLeaderboardOptIn(event.target.checked)}
                  />
                  <span className="gy-check-row__meta">
                    <span>Optional: Show me on calm study leaderboards</span>
                    <span className="gy-check-row__hint">
                      Unchecked and hidden by default (leaderboard_opt_in = false).
                    </span>
                  </span>
                </label>
              </div>
            )}

            <div className="gy-onboard-actions">
              <Button
                variant="secondary"
                disabled={step === 1}
                onClick={() => setStep((prev) => (prev === 3 ? 2 : 1))}
              >
                ← Back
              </Button>
              <div className="gy-onboard-actions__right">
                <Button variant="ghost" onClick={goToDashboard}>
                  Skip
                </Button>
                {step < 3 ? (
                  <Button variant="primary" onClick={() => setStep((prev) => (prev === 1 ? 2 : 3))}>
                    Next Step →
                  </Button>
                ) : (
                  <Button variant="primary" onClick={goToDashboard}>
                    Finish → Study
                  </Button>
                )}
              </div>
            </div>
          </StudyCard>
        </div>
      </main>
    </div>
  );
}
