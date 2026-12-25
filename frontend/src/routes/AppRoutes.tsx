import { Link, Route, Routes } from 'react-router-dom';
import { useOnlineStatus } from '../hooks/useOnlineStatus';
import {
  AnalyticsPage,
  DashboardPage,
  ForgotPasswordPage,
  HistoryPage,
  LandingPage,
  LoginPage,
  OnboardingPage,
  PlannerPage,
  PracticePage,
  ResetPasswordPage,
  RevisionPage,
  SettingsPage,
  SignUpPage,
  VerifyEmailPage,
  WorkspacesPage,
} from '../pages';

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
      <Route path="/dashboard" element={<DashboardPage />} />
      <Route path="/workspaces" element={<WorkspacesPage />} />
      <Route path="/practice" element={<PracticePage />} />
      <Route path="/revision" element={<RevisionPage />} />
      <Route path="/analytics" element={<AnalyticsPage />} />
      <Route path="/planner" element={<PlannerPage />} />
      <Route path="/history" element={<HistoryPage />} />
      <Route path="/settings" element={<SettingsPage />} />
      <Route path="*" element={<NotFoundView />} />
    </Routes>
  );
}
