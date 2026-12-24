import { Link, Route, Routes } from 'react-router-dom';
import { useOnlineStatus } from '../hooks/useOnlineStatus';

interface RouteEntry {
  path: string;
  title: string;
  backTo: '/' | '/dashboard';
  backLabel: string;
}

const APP_ROUTES: readonly RouteEntry[] = [
  { path: '/', title: 'Gyaani (ज्ञानी)', backTo: '/dashboard', backLabel: 'Go to Dashboard' },
  { path: '/login', title: 'Log In', backTo: '/', backLabel: 'Back to Home' },
  { path: '/signup', title: 'Sign Up', backTo: '/', backLabel: 'Back to Home' },
  { path: '/verify-email', title: 'Verify Email', backTo: '/', backLabel: 'Back to Home' },
  { path: '/forgot-password', title: 'Forgot Password', backTo: '/', backLabel: 'Back to Home' },
  { path: '/reset-password', title: 'Reset Password', backTo: '/', backLabel: 'Back to Home' },
  { path: '/onboarding', title: 'Onboarding', backTo: '/dashboard', backLabel: 'Go to Dashboard' },
  { path: '/dashboard', title: 'Dashboard', backTo: '/', backLabel: 'Back to Home' },
  {
    path: '/workspaces',
    title: 'Workspaces',
    backTo: '/dashboard',
    backLabel: 'Back to Dashboard',
  },
  {
    path: '/practice',
    title: 'Practice & Question Bank',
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

function PlaceholderPage({ title, path, backTo, backLabel }: RouteEntry) {
  const isOnline = useOnlineStatus();

  return (
    <main>
      <h1>{title}</h1>
      <p>
        {path === '/'
          ? 'Learn Smarter. Remember Better.'
          : `Placeholder view for ${path} (implemented in Tasks 3.5–3.7).`}
      </p>
      {!isOnline && <p role="status">Offline — showing cached route placeholder.</p>}
      <p style={{ marginTop: 'var(--space-4)' }}>
        <Link to={backTo}>{backLabel}</Link>
      </p>
    </main>
  );
}

export function AppRoutes() {
  return (
    <Routes>
      {APP_ROUTES.map((route) => (
        <Route key={route.path} path={route.path} element={<PlaceholderPage {...route} />} />
      ))}
      <Route
        path="*"
        element={
          <PlaceholderPage path="*" title="Page Not Found" backTo="/" backLabel="Back to Home" />
        }
      />
    </Routes>
  );
}
