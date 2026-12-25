import { useState } from 'react';
import { Button, ConfirmDialog, StudyCard } from '../components';
import { usePreferences, type TextScale, type ThemeMode } from '../context/PreferencesContext';
import { AppShell } from '../layouts/AppShell';
import './pages.css';

const THEME_OPTIONS: readonly { value: ThemeMode; label: string }[] = [
  { value: 'light', label: 'Light' },
  { value: 'dark', label: 'Dark' },
  { value: 'light-hc', label: 'Light HC' },
  { value: 'dark-hc', label: 'Dark HC' },
];

const SCALE_OPTIONS: readonly { value: TextScale; label: string }[] = [
  { value: '0.90', label: '0.90×' },
  { value: '1.00', label: '1.00×' },
  { value: '1.15', label: '1.15×' },
  { value: '1.30', label: '1.30×' },
];

export function SettingsPage() {
  const { theme, setTheme, textScale, setTextScale } = usePreferences();
  const [memoryEnabled, setMemoryEnabled] = useState(false);
  // Explicit unchecked consent defaults (PDR-006 / MEM-005 / MVP-046).
  const [aiTrainingOptIn, setAiTrainingOptIn] = useState(false);
  const [leaderboardOptIn, setLeaderboardOptIn] = useState(false);
  const [resetMemoryOpen, setResetMemoryOpen] = useState(false);
  const [statusNote, setStatusNote] = useState('');

  return (
    <AppShell>
      <div className="gy-app-header">
        <div>
          <h1 className="gy-app-title">Settings</h1>
          <p className="gy-app-subtitle">
            Display preferences persist locally via PreferencesContext; consent defaults remain
            unchecked.
          </p>
        </div>
      </div>

      {statusNote && (
        <div className="gy-page-inline-banner gy-page-inline-banner--info" role="status">
          {statusNote}
        </div>
      )}

      <div className="gy-grid-2">
        <StudyCard title="Appearance & Reading Comfort">
          <fieldset className="gy-fieldset">
            <legend className="gy-legend">Theme mode</legend>
            <div className="gy-option-grid gy-option-grid--4">
              {THEME_OPTIONS.map((opt) => (
                <label
                  key={opt.value}
                  className={`gy-option-card ${theme === opt.value ? 'gy-option-card--selected' : ''}`}
                >
                  <input
                    type="radio"
                    name="settings-theme"
                    checked={theme === opt.value}
                    onChange={() => setTheme(opt.value)}
                  />
                  <span>{opt.label}</span>
                </label>
              ))}
            </div>
          </fieldset>

          <fieldset className="gy-fieldset">
            <legend className="gy-legend">Text size (MVP-038)</legend>
            <div className="gy-option-grid gy-option-grid--4">
              {SCALE_OPTIONS.map((opt) => (
                <label
                  key={opt.value}
                  className={`gy-option-card ${textScale === opt.value ? 'gy-option-card--selected' : ''}`}
                >
                  <input
                    type="radio"
                    name="settings-scale"
                    checked={textScale === opt.value}
                    onChange={() => setTextScale(opt.value)}
                  />
                  <span className="tabular-nums">{opt.label}</span>
                </label>
              ))}
            </div>
          </fieldset>
        </StudyCard>

        <StudyCard title="Privacy & Consent Controls">
          <label className="gy-check-row">
            <input
              type="checkbox"
              checked={memoryEnabled}
              onChange={(event) => setMemoryEnabled(event.target.checked)}
            />
            <span className="gy-check-row__meta">
              <span>Automatic Preference Memory</span>
              <span className="gy-check-row__hint">
                Remembers language and teaching mode in personal chats only.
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
              <span>Allow my data to improve AI models</span>
              <span className="gy-check-row__hint">
                Unchecked by default (ai_training_opt_in = false).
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
              <span>Show me on optional calm leaderboards</span>
              <span className="gy-check-row__hint">
                Unchecked and hidden by default (leaderboard_opt_in = false).
              </span>
            </span>
          </label>

          <div className="gy-app-actions" style={{ marginTop: 'var(--space-2)' }}>
            <Button variant="destructive" onClick={() => setResetMemoryOpen(true)}>
              Reset preference memory
            </Button>
          </div>
        </StudyCard>
      </div>

      <ConfirmDialog
        open={resetMemoryOpen}
        title="Reset preference memory?"
        description="Clear saved mock preference memory? Your study kits and original files stay untouched."
        confirmLabel="Reset memory"
        cancelLabel="Cancel"
        destructive
        onCancel={() => setResetMemoryOpen(false)}
        onConfirm={() => {
          setMemoryEnabled(false);
          setStatusNote('Preference memory reset in mock view.');
          setResetMemoryOpen(false);
        }}
      />
    </AppShell>
  );
}
