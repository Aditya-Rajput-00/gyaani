import { useState } from 'react';
import { Button, ConfirmDialog, ProvenanceBadge, StudyCard } from '../components';
import {
  MOCK_GOALS,
  MOCK_HISTORY,
  MOCK_SCHEDULE_CONFLICT,
  MOCK_STUDY_DAYS,
  MOCK_TOPIC_MASTERY,
} from '../data/mockAppData';
import { useOnlineStatus } from '../hooks/useOnlineStatus';
import { AppShell } from '../layouts/AppShell';
import './pages.css';

export function AnalyticsPage() {
  const [insufficientData, setInsufficientData] = useState(false);
  const [viewMode, setViewMode] = useState<'summary' | 'table'>('summary');

  return (
    <AppShell>
      <div className="gy-app-header">
        <div>
          <h1 className="gy-app-title">Learning Analytics</h1>
          <p className="gy-app-subtitle">
            Private deterministic progress insights only — never a guarantee of exam results.
          </p>
        </div>
        <div className="gy-app-actions">
          <Button variant="secondary" onClick={() => setInsufficientData((prev) => !prev)}>
            {insufficientData ? 'Show sample data' : 'Preview insufficient data'}
          </Button>
        </div>
      </div>

      {insufficientData ? (
        <StudyCard title="Preparation Score (Private)">
          <div className="gy-app-neutral-box" role="status">
            <strong>Not enough data yet</strong>
            <p className="gy-muted-caption">
              Record more practice attempts to see topic mastery breakdowns and trend summaries.
            </p>
          </div>
        </StudyCard>
      ) : (
        <>
          <div className="gy-tablist" role="tablist" aria-label="Analytics view mode">
            <button
              type="button"
              role="tab"
              className="gy-tab"
              aria-selected={viewMode === 'summary'}
              onClick={() => setViewMode('summary')}
            >
              Visual Summary
            </button>
            <button
              type="button"
              role="tab"
              className="gy-tab"
              aria-selected={viewMode === 'table'}
              onClick={() => setViewMode('table')}
            >
              Data Table
            </button>
          </div>

          {viewMode === 'summary' ? (
            <div className="gy-grid-2">
              <StudyCard title="Topic Mastery (Color-Blind-Safe Bars)">
                <div className="gy-auth-form">
                  {MOCK_TOPIC_MASTERY.map((row) => (
                    <div key={row.id} className="gy-bar-row">
                      <div className="gy-app-toolbar">
                        <strong>{row.topic}</strong>
                        <span className="tabular-nums gy-muted-caption">
                          {row.accuracyPercent}% · {row.status}
                        </span>
                      </div>
                      <div
                        className="gy-onboard-track"
                        role="progressbar"
                        aria-label={`${row.topic} mastery`}
                        aria-valuemin={0}
                        aria-valuemax={100}
                        aria-valuenow={row.accuracyPercent}
                      >
                        <div
                          className="gy-onboard-fill"
                          style={{ width: `${row.accuracyPercent}%` }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </StudyCard>

              <StudyCard title="Study Time (Last 5 Days)">
                <ul className="gy-app-list">
                  {MOCK_STUDY_DAYS.map((day) => (
                    <li key={day.day}>
                      <span>{day.day}</span>
                      <span className="tabular-nums gy-muted-caption">
                        {day.minutes} min · {day.sessions} session{day.sessions > 1 ? 's' : ''}
                      </span>
                    </li>
                  ))}
                </ul>
              </StudyCard>
            </div>
          ) : (
            <StudyCard title="Accessible Mastery Table">
              <div className="scroll-container">
                <table className="gy-app-table">
                  <caption className="sr-only">Topic mastery summary table</caption>
                  <thead>
                    <tr>
                      <th scope="col">Topic</th>
                      <th scope="col">Accuracy</th>
                      <th scope="col">Attempts</th>
                      <th scope="col">Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {MOCK_TOPIC_MASTERY.map((row) => (
                      <tr key={row.id}>
                        <td>{row.topic}</td>
                        <td className="tabular-nums">{row.accuracyPercent}%</td>
                        <td className="tabular-nums">{row.attempts}</td>
                        <td>{row.status}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </StudyCard>
          )}
        </>
      )}
    </AppShell>
  );
}

export function PlannerPage() {
  const isOnline = useOnlineStatus();
  const [conflictStatus, setConflictStatus] = useState<'pending' | 'kept' | 'accepted'>('pending');
  const [calendarConnected, setCalendarConnected] = useState(false);
  const [disconnectOpen, setDisconnectOpen] = useState(false);

  return (
    <AppShell>
      <div className="gy-app-header">
        <div>
          <h1 className="gy-app-title">Planner &amp; Goals</h1>
          <p className="gy-app-subtitle">
            AI never changes your schedule silently — every overlap requires explicit approval.
          </p>
        </div>
      </div>

      {conflictStatus === 'pending' && (
        <div
          className="gy-page-inline-banner gy-page-inline-banner--warning"
          role="region"
          aria-label="Schedule conflict approval"
        >
          <div className="gy-page-inline-banner__body">
            <strong>{MOCK_SCHEDULE_CONFLICT.title}</strong>
            <p>Existing: {MOCK_SCHEDULE_CONFLICT.existingSlot}</p>
            <p>Proposed: {MOCK_SCHEDULE_CONFLICT.proposedSlot}</p>
            <p className="gy-muted-caption">{MOCK_SCHEDULE_CONFLICT.reason}</p>
            <div className="gy-app-actions" style={{ marginTop: 'var(--space-2)' }}>
              <Button variant="primary" size="sm" onClick={() => setConflictStatus('kept')}>
                Keep Mine (default)
              </Button>
              <Button variant="secondary" size="sm" onClick={() => setConflictStatus('accepted')}>
                Accept proposal
              </Button>
            </div>
          </div>
        </div>
      )}

      {conflictStatus !== 'pending' && (
        <div className="gy-page-inline-banner gy-page-inline-banner--success" role="status">
          {conflictStatus === 'kept'
            ? 'Kept your existing study slot (mock state).'
            : 'Accepted the suggested revision block (mock state).'}
        </div>
      )}

      <div className="gy-grid-2">
        <StudyCard title="Active Goals">
          <div className="gy-auth-form">
            {MOCK_GOALS.map((goal) => (
              <div key={goal.id} className="gy-bar-row">
                <div className="gy-app-toolbar">
                  <strong>{goal.title}</strong>
                  <span className="tabular-nums gy-muted-caption">
                    {goal.completedPercent}% · {goal.pace}
                  </span>
                </div>
                <div
                  className="gy-onboard-track"
                  role="progressbar"
                  aria-label={goal.title}
                  aria-valuemin={0}
                  aria-valuemax={100}
                  aria-valuenow={goal.completedPercent}
                >
                  <div className="gy-onboard-fill" style={{ width: `${goal.completedPercent}%` }} />
                </div>
                <span className="gy-muted-caption">{goal.target}</span>
              </div>
            ))}
          </div>
        </StudyCard>

        <StudyCard title="Google Calendar Sync (Stub)">
          <p className="gy-step__text">
            Status: <strong>{calendarConnected ? 'Connected (mock)' : 'Not connected'}</strong>
          </p>
          {!isOnline && (
            <p className="gy-muted-caption" role="status">
              Offline — sync changes require an internet connection.
            </p>
          )}
          <div className="gy-app-actions">
            {!calendarConnected ? (
              <Button
                variant="secondary"
                disabled={!isOnline}
                onClick={() => setCalendarConnected(true)}
              >
                Connect Google Calendar (stub)
              </Button>
            ) : (
              <Button variant="destructive" onClick={() => setDisconnectOpen(true)}>
                Disconnect
              </Button>
            )}
          </div>
          <p className="gy-muted-caption">
            Live two-way OAuth sync connects in Phase 11 with explicit consent.
          </p>
        </StudyCard>
      </div>

      <ConfirmDialog
        open={disconnectOpen}
        title="Disconnect Google Calendar?"
        description="Disconnect this mock calendar sync link? Your saved Gyaani goals remain intact."
        confirmLabel="Disconnect"
        cancelLabel="Cancel"
        destructive
        onCancel={() => setDisconnectOpen(false)}
        onConfirm={() => {
          setCalendarConnected(false);
          setDisconnectOpen(false);
        }}
      />
    </AppShell>
  );
}

export function HistoryPage() {
  const [kindFilter, setKindFilter] = useState<
    'All' | 'Upload' | 'Study Kit' | 'Quiz' | 'Revision'
  >('All');
  const rows =
    kindFilter === 'All' ? MOCK_HISTORY : MOCK_HISTORY.filter((item) => item.kind === kindFilter);

  return (
    <AppShell>
      <div className="gy-app-header">
        <div>
          <h1 className="gy-app-title">Saved History</h1>
          <p className="gy-app-subtitle">Chronological mock log of recent study activity.</p>
        </div>
      </div>

      <div className="gy-tablist" role="tablist" aria-label="Filter history by type">
        {(['All', 'Upload', 'Study Kit', 'Quiz', 'Revision'] as const).map((kind) => (
          <button
            key={kind}
            type="button"
            role="tab"
            className="gy-tab"
            aria-selected={kindFilter === kind}
            onClick={() => setKindFilter(kind)}
          >
            {kind}
          </button>
        ))}
      </div>

      <div className="gy-auth-form">
        {rows.map((entry) => (
          <StudyCard
            key={entry.id}
            title={entry.title}
            badge={entry.provenance ? <ProvenanceBadge type={entry.provenance} /> : undefined}
            footer={
              <span>
                {entry.kind} · {entry.workspaceName} ·{' '}
                <span className="tabular-nums">{entry.timestamp}</span>
              </span>
            }
          >
            <p className="gy-step__text">{entry.detail}</p>
          </StudyCard>
        ))}
      </div>
    </AppShell>
  );
}
