import { useState } from 'react';
import { Link, Route, Routes } from 'react-router-dom';
import { Button } from '../components';
import { AppShell } from '../layouts/AppShell';
import { useOnlineStatus } from '../hooks/useOnlineStatus';

interface RouteEntry {
  path: string;
  title: string;
  backTo: '/' | '/dashboard';
  backLabel: string;
}

const STANDALONE_ROUTES: readonly RouteEntry[] = [
  { path: '/', title: 'Gyaani (ज्ञानी)', backTo: '/dashboard', backLabel: 'Go to Dashboard' },
  { path: '/login', title: 'Log In', backTo: '/', backLabel: 'Back to Home' },
  { path: '/signup', title: 'Sign Up', backTo: '/', backLabel: 'Back to Home' },
  { path: '/verify-email', title: 'Verify Email', backTo: '/', backLabel: 'Back to Home' },
  { path: '/forgot-password', title: 'Forgot Password', backTo: '/', backLabel: 'Back to Home' },
  { path: '/reset-password', title: 'Reset Password', backTo: '/', backLabel: 'Back to Home' },
  { path: '/onboarding', title: 'Onboarding', backTo: '/dashboard', backLabel: 'Go to Dashboard' },
];

const APP_ROUTES: readonly RouteEntry[] = [
  { path: '/dashboard', title: 'Dashboard', backTo: '/', backLabel: 'Back to Home' },
  {
    path: '/workspaces',
    title: 'Workspaces',
    backTo: '/dashboard',
    backLabel: 'Back to Dashboard',
  },
  {
    path: '/revision',
    title: 'Revision Queue',
    backTo: '/dashboard',
    backLabel: 'Back to Dashboard',
  },
  {
    path: '/analytics',
    title: 'Learning Analytics',
    backTo: '/dashboard',
    backLabel: 'Back to Dashboard',
  },
  {
    path: '/planner',
    title: 'Planner & Goals',
    backTo: '/dashboard',
    backLabel: 'Back to Dashboard',
  },
  { path: '/settings', title: 'Settings', backTo: '/dashboard', backLabel: 'Back to Dashboard' },
  {
    path: '/history',
    title: 'Saved History',
    backTo: '/dashboard',
    backLabel: 'Back to Dashboard',
  },
];

function StandalonePlaceholder({ title, path, backTo, backLabel }: RouteEntry) {
  const isOnline = useOnlineStatus();

  return (
    <main className="gy-standalone-main">
      <h1>{title}</h1>
      <p>
        {path === '/'
          ? 'Learn Smarter. Remember Better.'
          : `Placeholder view for ${path} (implemented in Task 3.6).`}
      </p>
      {!isOnline && <p role="status">Offline — showing cached route placeholder.</p>}
      <p style={{ marginTop: 'var(--space-4)' }}>
        <Link to={backTo}>{backLabel}</Link>
      </p>
    </main>
  );
}

function ShellPlaceholder({ title, path, backTo, backLabel }: RouteEntry) {
  return (
    <AppShell>
      <h1>{title}</h1>
      <p>Placeholder view for {path} (implemented in Task 3.7).</p>
      <p style={{ marginTop: 'var(--space-4)' }}>
        <Link to={backTo}>{backLabel}</Link>
      </p>
    </AppShell>
  );
}

function PracticePlaceholder() {
  const [examMode, setExamMode] = useState(false);

  return (
    <AppShell
      variant={examMode ? 'exam' : 'app'}
      examTitle="Practice · Exam Simulation"
      onExitExam={() => setExamMode(false)}
    >
      <h1>Practice &amp; Question Bank</h1>
      <p>
        {examMode
          ? 'Distraction-free Exam Simulation header active (MVP-053).'
          : 'Placeholder view for /practice (implemented in Task 3.7).'}
      </p>
      <div style={{ marginTop: 'var(--space-4)' }}>
        <Button variant="secondary" onClick={() => setExamMode((prev) => !prev)}>
          {examMode ? 'Exit exam preview' : 'Preview exam mode'}
        </Button>
      </div>
    </AppShell>
  );
}

export function AppRoutes() {
  return (
    <Routes>
      {STANDALONE_ROUTES.map((route) => (
        <Route key={route.path} path={route.path} element={<StandalonePlaceholder {...route} />} />
      ))}
      {APP_ROUTES.map((route) => (
        <Route key={route.path} path={route.path} element={<ShellPlaceholder {...route} />} />
      ))}
      <Route path="/practice" element={<PracticePlaceholder />} />
      <Route
        path="*"
        element={
          <StandalonePlaceholder
            path="*"
            title="Page Not Found"
            backTo="/"
            backLabel="Back to Home"
          />
        }
      />
    </Routes>
  );
}
