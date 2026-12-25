import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Button, JobTracker, Modal, StudyCard } from '../components';
import {
  MOCK_FLASHCARDS,
  MOCK_GOALS,
  MOCK_JOBS,
  MOCK_MATERIALS,
  MOCK_TOPIC_MASTERY,
} from '../data/mockAppData';
import { AppShell } from '../layouts/AppShell';
import './pages.css';

interface WidgetToggle {
  id: string;
  label: string;
}

const WIDGET_DEFS: readonly WidgetToggle[] = [
  { id: 'continue', label: 'Continue Studying' },
  { id: 'prep', label: 'Preparation Score' },
  { id: 'revision', label: 'Due Revision Queue' },
  { id: 'weak', label: 'Weak Concepts' },
  { id: 'schedule', label: 'Goals & Schedule' },
  { id: 'uploads', label: 'Recent Uploads & Jobs' },
  { id: 'timer', label: 'Study Timer (25/5)' },
  { id: 'habits', label: 'Calm Habits & Leaderboard' },
];

const INITIAL_VISIBLE: Record<string, boolean> = Object.fromEntries(
  WIDGET_DEFS.map((w) => [w.id, true]),
);

function formatTimer(seconds: number): string {
  const mins = Math.floor(seconds / 60);
  const secs = seconds % 60;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

export function DashboardPage() {
  const [visibleWidgets, setVisibleWidgets] = useState<Record<string, boolean>>(INITIAL_VISIBLE);
  const [customizeOpen, setCustomizeOpen] = useState(false);
  const [insufficientData, setInsufficientData] = useState(true);
  const [timerSeconds, setTimerSeconds] = useState(25 * 60);
  const [timerRunning, setTimerRunning] = useState(false);

  useEffect(() => {
    if (!timerRunning || timerSeconds <= 0) return;
    const id = window.setTimeout(() => setTimerSeconds((prev) => prev - 1), 1000);
    return () => window.clearTimeout(id);
  }, [timerRunning, timerSeconds]);

  function toggleWidget(id: string) {
    setVisibleWidgets((prev) => ({ ...prev, [id]: !prev[id] }));
  }

  return (
    <AppShell>
      <div className="gy-app-header">
        <div>
          <h1 className="gy-app-title">Dashboard</h1>
          <p className="gy-app-subtitle">
            Calm overview using mock study data. Customize or hide any widget below.
          </p>
        </div>
        <div className="gy-app-actions">
          <Button variant="secondary" onClick={() => setCustomizeOpen(true)}>
            Customize widgets
          </Button>
          <Link to="/workspaces" className="gy-page-btn-link gy-page-btn-link--primary">
            Open Workspaces
          </Link>
        </div>
      </div>

      <div className="gy-app-grid">
        {visibleWidgets.continue && (
          <StudyCard
            title="Continue Studying"
            footer={<Link to="/workspaces">Resume in split-pane reader</Link>}
          >
            <p className="gy-step__text">{MOCK_MATERIALS[0].title}</p>
            <p className="gy-muted-caption">
              Last mode: Explain · {MOCK_MATERIALS[0].citations.length} verified source citations
            </p>
          </StudyCard>
        )}

        {visibleWidgets.prep && (
          <StudyCard
            title="Preparation Score (Private)"
            actions={
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setInsufficientData((prev) => !prev)}
              >
                {insufficientData ? 'Preview sample' : 'Show empty state'}
              </Button>
            }
          >
            {insufficientData ? (
              <div className="gy-app-neutral-box" role="status">
                <strong>Not enough data yet</strong>
                <p className="gy-muted-caption">
                  Complete more practice sets to unlock your deterministic estimate. This score is
                  strictly private and never guarantees exam results.
                </p>
              </div>
            ) : (
              <div>
                <p className="gy-app-stat tabular-nums">66%</p>
                <p className="gy-muted-caption">
                  Deterministic average of recorded mock attempts only — not a guarantee of exam
                  ranks, cutoffs, or outcomes.
                </p>
              </div>
            )}
          </StudyCard>
        )}

        {visibleWidgets.revision && (
          <StudyCard
            title="Due Revision Queue"
            footer={<Link to="/revision">Start flashcard review</Link>}
          >
            <p className="gy-app-stat tabular-nums">{MOCK_FLASHCARDS.length} cards</p>
            <p className="gy-muted-caption">1 due today · 1 overdue · 1 upcoming</p>
          </StudyCard>
        )}

        {visibleWidgets.weak && (
          <StudyCard
            title="Weak Concepts"
            footer={<Link to="/practice">Practice weak topics</Link>}
          >
            <ul className="gy-app-list">
              {MOCK_TOPIC_MASTERY.filter((item) => item.status !== 'Strong').map((item) => (
                <li key={item.id}>
                  <span>{item.topic}</span>
                  <span className="tabular-nums gy-muted-caption">
                    {item.accuracyPercent}% · {item.status}
                  </span>
                </li>
              ))}
            </ul>
          </StudyCard>
        )}

        {visibleWidgets.schedule && (
          <StudyCard
            title="Goals & Schedule"
            footer={<Link to="/planner">Open planner &amp; sync</Link>}
          >
            <ul className="gy-app-list">
              {MOCK_GOALS.map((goal) => (
                <li key={goal.id}>
                  <span>{goal.title}</span>
                  <span className="tabular-nums gy-muted-caption">
                    {goal.completedPercent}% · {goal.pace}
                  </span>
                </li>
              ))}
            </ul>
          </StudyCard>
        )}

        {visibleWidgets.uploads && (
          <StudyCard
            title="Recent Uploads & Jobs"
            footer={<Link to="/workspaces">View all in Workspaces</Link>}
          >
            <JobTracker
              title={MOCK_JOBS[0].title}
              status={MOCK_JOBS[0].status}
              stageLabel={MOCK_JOBS[0].stageLabel}
              progress={MOCK_JOBS[0].progress}
            />
          </StudyCard>
        )}

        {visibleWidgets.timer && (
          <StudyCard title="Study Timer (25/5 Pomodoro)">
            <p className="gy-app-stat tabular-nums" aria-live="off">
              {formatTimer(timerSeconds)}
            </p>
            <div className="gy-app-actions">
              <Button variant="primary" size="sm" onClick={() => setTimerRunning((prev) => !prev)}>
                {timerRunning ? 'Pause' : 'Start'}
              </Button>
              <Button
                variant="secondary"
                size="sm"
                onClick={() => {
                  setTimerRunning(false);
                  setTimerSeconds(25 * 60);
                }}
              >
                Reset
              </Button>
            </div>
            <p className="gy-muted-caption">
              Local stub timer only — session persistence connects in later phases.
            </p>
          </StudyCard>
        )}

        {visibleWidgets.habits && (
          <StudyCard
            title="Calm Habits & Leaderboard"
            footer={<Link to="/settings">Manage privacy in Settings</Link>}
          >
            <p className="gy-step__text">3 calm study days logged this week.</p>
            <p className="gy-muted-caption">
              Leaderboards are optional and hidden by default (leaderboard_opt_in = false).
            </p>
          </StudyCard>
        )}
      </div>

      <Modal
        open={customizeOpen}
        onClose={() => setCustomizeOpen(false)}
        title="Customize dashboard widgets"
        footer={
          <Button variant="primary" onClick={() => setCustomizeOpen(false)}>
            Done
          </Button>
        }
      >
        <p className="gy-muted-caption" style={{ marginBottom: 'var(--space-3)' }}>
          Toggle any widget to match your study comfort. Changes apply immediately in this preview.
        </p>
        <div className="gy-auth-form">
          {WIDGET_DEFS.map((widget) => (
            <label key={widget.id} className="gy-check-row">
              <input
                type="checkbox"
                checked={Boolean(visibleWidgets[widget.id])}
                onChange={() => toggleWidget(widget.id)}
              />
              <span>{widget.label}</span>
            </label>
          ))}
        </div>
      </Modal>
    </AppShell>
  );
}
