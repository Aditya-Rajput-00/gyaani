import { useState } from 'react';
import { Link, Route, Routes } from 'react-router-dom';
import { Button } from '../components';
import { AppShell } from '../layouts/AppShell';
import { useOnlineStatus } from '../hooks/useOnlineStatus';
import {
  ForgotPasswordPage,
  LandingPage,
  LoginPage,
  OnboardingPage,
  ResetPasswordPage,
  SignUpPage,
  VerifyEmailPage,
} from '../pages';

interface RouteEntry {
  path: string;
  title: string;
  backTo: '/' | '/dashboard';
  backLabel: string;
}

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

function NotFoundView() {
  const isOnline = useOnlineStatus();

  return (
    <main className="gy-standalone-main">
      <h1>Page Not Found</h1>
      <p>The page you requested does not exist.</p>
      {!isOnline && <p role="status">Offline — showing cached route fallback.</p>}
      <p style={{ marginTop: 'var(--space-4)' }}>
        <Link to="/">Back to Home</Link>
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
      <Route path="/" element={<LandingPage />} />
      <Route path="/login" element={<LoginPage />} />
      <Route path="/signup" element={<SignUpPage />} />
      <Route path="/verify-email" element={<VerifyEmailPage />} />
      <Route path="/forgot-password" element={<ForgotPasswordPage />} />
      <Route path="/reset-password" element={<ResetPasswordPage />} />
      <Route path="/onboarding" element={<OnboardingPage />} />
      {APP_ROUTES.map((route) => (
        <Route key={route.path} path={route.path} element={<ShellPlaceholder {...route} />} />
      ))}
      <Route path="/practice" element={<PracticePlaceholder />} />
      <Route path="*" element={<NotFoundView />} />
    </Routes>
  );
}
