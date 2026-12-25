import { useEffect, useId, useState, type FormEvent, type ReactNode } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { mockApiError, mockApiSuccess } from '../api/client';
import { Button, Input, StudyCard } from '../components';
import { usePreferences, type TextScale, type ThemeMode } from '../context/PreferencesContext';
import { useOnlineStatus } from '../hooks/useOnlineStatus';
import './pages.css';

const COOLDOWN_SECONDS = 45;
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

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

type BannerTone = 'info' | 'warning' | 'error' | 'success' | 'offline';

function AlertBanner({
  tone,
  requestId,
  children,
}: {
  tone: BannerTone;
  requestId?: string;
  children: ReactNode;
}) {
  const role = tone === 'error' ? 'alert' : 'status';
  return (
    <div className={`gy-page-inline-banner gy-page-inline-banner--${tone}`} role={role}>
      <div className="gy-page-inline-banner__body">
        <div>{children}</div>
        {requestId && <span className="gy-page-reqid">Request ID: {requestId}</span>}
      </div>
    </div>
  );
}

function maskEmail(email: string): string {
  const [local, domain] = email.split('@');
  if (!local || !domain) return 'a***@example.com';
  return `${local[0]}***@${domain}`;
}

function useCooldown(initialSeconds = 0) {
  const [remaining, setRemaining] = useState(initialSeconds);

  useEffect(() => {
    if (remaining <= 0) return;
    const timer = window.setTimeout(() => setRemaining((prev) => prev - 1), 1000);
    return () => window.clearTimeout(timer);
  }, [remaining]);

  return {
    remaining,
    start: () => setRemaining(COOLDOWN_SECONDS),
  };
}

function AuthShell({ children }: { children: ReactNode }) {
  const { theme, setTheme, textScale, setTextScale } = usePreferences();
  const isOnline = useOnlineStatus();

  return (
    <div className="gy-auth-shell">
      <a href="#main-content" className="gy-page-skip">
        Skip to main content
      </a>

      <header className="gy-auth-header">
        <Link to="/" className="gy-page-btn-link gy-page-btn-link--ghost">
          ← Back to Home
        </Link>

        <div className="gy-auth-tools">
          <label className="sr-only" htmlFor="auth-theme">
            Theme
          </label>
          <select
            id="auth-theme"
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

          <label className="sr-only" htmlFor="auth-scale">
            Text size
          </label>
          <select
            id="auth-scale"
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
        </div>
      </header>

      <main id="main-content" className="gy-auth-main" tabIndex={-1}>
        <div className="gy-auth-wrap">
          <div className="gy-auth-brand">
            <div className="gy-page-brand">
              <span>Gyaani</span>
              <span className="gy-page-brand__hi" lang="hi">
                ज्ञानी
              </span>
            </div>
            <p className="gy-auth-tagline">Learn Smarter. Remember Better.</p>
          </div>

          {!isOnline && (
            <AlertBanner tone="offline">
              You appear to be offline. Account actions require an internet connection.
            </AlertBanner>
          )}

          <StudyCard>{children}</StudyCard>
        </div>
      </main>

      <footer className="gy-auth-footer-links">
        <span>Free for students (fair-use limits apply)</span>
        <span>Private by default</span>
        <Link to="/#trust-privacy">Privacy &amp; Terms</Link>
      </footer>
    </div>
  );
}

function PasswordField({
  label,
  value,
  onChange,
  onBlur,
  autoComplete,
  helperText,
  error,
  disabled,
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
  onBlur?: () => void;
  autoComplete: 'current-password' | 'new-password';
  helperText?: string;
  error?: string;
  disabled?: boolean;
}) {
  const [visible, setVisible] = useState(false);
  const fieldId = useId();
  const helperId = helperText ? `${fieldId}-helper` : undefined;
  const errorId = error ? `${fieldId}-error` : undefined;
  const describedBy = [helperId, errorId].filter(Boolean).join(' ') || undefined;

  return (
    <div className="gy-field">
      <label className="gy-field__label" htmlFor={fieldId}>
        {label}
      </label>
      <div className="gy-password-wrap">
        <input
          id={fieldId}
          type={visible ? 'text' : 'password'}
          className="gy-field__control"
          value={value}
          onChange={(event) => onChange(event.target.value)}
          onBlur={onBlur}
          autoComplete={autoComplete}
          disabled={disabled}
          aria-invalid={error ? true : undefined}
          aria-describedby={describedBy}
        />
        <Button
          variant="icon"
          className="gy-password-toggle"
          aria-label={visible ? 'Hide password' : 'Show password'}
          aria-pressed={visible}
          onClick={() => setVisible((prev) => !prev)}
        >
          <span style={{ fontSize: 'var(--type-caption)', fontWeight: 600 }}>
            {visible ? 'Hide' : 'Show'}
          </span>
        </Button>
      </div>
      {helperText && (
        <span id={helperId} className="gy-field__helper">
          {helperText}
        </span>
      )}
      {error && (
        <span id={errorId} className="gy-field__error" role="alert">
          {error}
        </span>
      )}
    </div>
  );
}

export function LoginPage() {
  const navigate = useNavigate();
  const isOnline = useOnlineStatus();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [emailError, setEmailError] = useState('');
  const [passwordError, setPasswordError] = useState('');
  const [banner, setBanner] = useState<{
    tone: BannerTone;
    text: string;
    requestId?: string;
  } | null>(null);
  const [submitting, setSubmitting] = useState(false);

  function handleSubmit(event: FormEvent) {
    event.preventDefault();
    const nextEmailError = EMAIL_PATTERN.test(email.trim()) ? '' : 'Enter a valid email address.';
    const nextPasswordError = password ? '' : 'Enter your password.';
    setEmailError(nextEmailError);
    setPasswordError(nextPasswordError);
    setBanner(null);

    if (nextEmailError || nextPasswordError || !isOnline) return;

    setSubmitting(true);
    window.setTimeout(() => {
      setSubmitting(false);
      // Always use non-enumerating copy on auth failures (THR-AUTH-07).
      if (email.trim().toLowerCase().endsWith('@fail.test')) {
        const res = mockApiError({
          code: 'AUTH_INVALID_CREDENTIALS',
          message:
            "We couldn't sign you in with that email and password. Check your details or reset your password.",
          retryable: false,
        });
        if (!res.ok) {
          setBanner({ tone: 'error', text: res.error.message, requestId: res.error.request_id });
        }
        return;
      }

      mockApiSuccess({ signedIn: true });
      navigate('/dashboard');
    }, 300);
  }

  function handleGoogleStub() {
    setBanner({
      tone: 'info',
      text: 'Google sign-in is stubbed in Phase 3 (provider selection remains open under OQ-02). Use email to preview the dashboard.',
    });
  }

  return (
    <AuthShell>
      <h1 className="gy-auth-title">Welcome back</h1>
      <p className="gy-auth-subtitle">Sign in to continue studying.</p>

      {banner && (
        <AlertBanner tone={banner.tone} requestId={banner.requestId}>
          {banner.text}
        </AlertBanner>
      )}

      <Button
        variant="secondary"
        size="lg"
        className="gy-full-width"
        disabled={!isOnline || submitting}
        onClick={handleGoogleStub}
      >
        Continue with Google
      </Button>

      <div className="gy-auth-divider">or use email</div>

      <form className="gy-auth-form" onSubmit={handleSubmit} noValidate>
        <Input
          label="Email address"
          type="email"
          name="email"
          autoComplete="email"
          placeholder="student@example.com"
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          onBlur={() =>
            email &&
            setEmailError(EMAIL_PATTERN.test(email.trim()) ? '' : 'Enter a valid email address.')
          }
          error={emailError}
          disabled={submitting}
        />

        <PasswordField
          label="Password"
          value={password}
          onChange={setPassword}
          autoComplete="current-password"
          error={passwordError}
          disabled={submitting}
        />

        <div className="gy-auth-meta-row">
          <Link to="/forgot-password">Forgot password?</Link>
        </div>

        <Button
          type="submit"
          variant="primary"
          size="lg"
          className="gy-full-width"
          loading={submitting}
          disabled={!isOnline}
        >
          {submitting ? 'Signing in…' : 'Log In'}
        </Button>
      </form>

      <p className="gy-muted-caption" style={{ textAlign: 'center' }}>
        New to Gyaani? <Link to="/signup">Create a free account</Link>
      </p>
    </AuthShell>
  );
}

export function SignUpPage() {
  const navigate = useNavigate();
  const isOnline = useOnlineStatus();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [acceptedTerms, setAcceptedTerms] = useState(false);
  // Explicit unchecked consent defaults (PDR-006 / MEM-005 / MVP-046).
  const [aiTrainingOptIn, setAiTrainingOptIn] = useState(false);
  const [leaderboardOptIn, setLeaderboardOptIn] = useState(false);
  const [emailError, setEmailError] = useState('');
  const [passwordError, setPasswordError] = useState('');
  const [termsError, setTermsError] = useState('');
  const [banner, setBanner] = useState<{
    tone: BannerTone;
    text: string;
    requestId?: string;
  } | null>(null);
  const [submitting, setSubmitting] = useState(false);

  function handleSubmit(event: FormEvent) {
    event.preventDefault();
    const nextEmailError = EMAIL_PATTERN.test(email.trim()) ? '' : 'Enter a valid email address.';
    const nextPasswordError = password ? '' : 'Enter a password.';
    const nextTermsError = acceptedTerms
      ? ''
      : 'Please agree to the Terms and acknowledge the Privacy Notice.';

    setEmailError(nextEmailError);
    setPasswordError(nextPasswordError);
    setTermsError(nextTermsError);
    setBanner(null);

    if (nextEmailError || nextPasswordError || nextTermsError || !isOnline) return;

    setSubmitting(true);
    window.setTimeout(() => {
      setSubmitting(false);
      // Non-enumerating duplicate-email / registration failure response (THR-AUTH-07).
      if (email.trim().toLowerCase().endsWith('@fail.test')) {
        const res = mockApiError({
          code: 'AUTH_REGISTER_FAILED',
          message:
            "We couldn't create an account with these details. If you already have an account, try logging in or resetting your password.",
          retryable: false,
        });
        if (!res.ok) {
          setBanner({ tone: 'error', text: res.error.message, requestId: res.error.request_id });
        }
        return;
      }

      mockApiSuccess({
        ai_training_opt_in: aiTrainingOptIn,
        leaderboard_opt_in: leaderboardOptIn,
      });
      navigate(`/verify-email?email=${encodeURIComponent(email.trim())}`);
    }, 300);
  }

  return (
    <AuthShell>
      <h1 className="gy-auth-title">Create your free student account</h1>
      <p className="gy-auth-subtitle">100% free · Fair-use limits · No paywalls</p>

      {banner && (
        <AlertBanner tone={banner.tone} requestId={banner.requestId}>
          {banner.text}
        </AlertBanner>
      )}

      <Button
        variant="secondary"
        size="lg"
        className="gy-full-width"
        disabled={!isOnline || submitting}
        onClick={() =>
          setBanner({
            tone: 'info',
            text: 'Google sign-up is stubbed in Phase 3 (provider selection remains open under OQ-02).',
          })
        }
      >
        Continue with Google
      </Button>

      <div className="gy-auth-divider">or use email</div>

      <form className="gy-auth-form" onSubmit={handleSubmit} noValidate>
        <Input
          label="Full name (optional)"
          type="text"
          name="name"
          autoComplete="name"
          placeholder="e.g., Aarav Sharma"
          value={name}
          onChange={(event) => setName(event.target.value)}
          disabled={submitting}
        />

        <Input
          label="Email address"
          type="email"
          name="email"
          autoComplete="email"
          placeholder="student@example.com"
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          onBlur={() =>
            email &&
            setEmailError(EMAIL_PATTERN.test(email.trim()) ? '' : 'Enter a valid email address.')
          }
          error={emailError}
          disabled={submitting}
        />

        <PasswordField
          label="Password"
          value={password}
          onChange={setPassword}
          autoComplete="new-password"
          helperText="Paste is supported. Exact password policy rules will be finalized in Phase 5 (SEC-OQ-03)."
          error={passwordError}
          disabled={submitting}
        />

        <div>
          <label className="gy-check-row">
            <input
              type="checkbox"
              checked={acceptedTerms}
              onChange={(event) => {
                setAcceptedTerms(event.target.checked);
                if (event.target.checked) setTermsError('');
              }}
              aria-invalid={termsError ? true : undefined}
            />
            <span className="gy-check-row__meta">
              <span>
                I agree to the <Link to="/#trust-privacy">Terms</Link> and have read the{' '}
                <Link to="/#trust-privacy">Privacy Notice</Link>.
              </span>
            </span>
          </label>
          {termsError && (
            <span className="gy-field__error" role="alert">
              {termsError}
            </span>
          )}
        </div>

        <label className="gy-check-row">
          <input
            type="checkbox"
            checked={aiTrainingOptIn}
            onChange={(event) => setAiTrainingOptIn(event.target.checked)}
          />
          <span className="gy-check-row__meta">
            <span>Optional: Allow my data to improve AI models</span>
            <span className="gy-check-row__hint">
              Off by default (ai_training_opt_in = false). Never required to use Gyaani free.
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
            <span>Optional: Join calm study leaderboards</span>
            <span className="gy-check-row__hint">
              Off and hidden by default (leaderboard_opt_in = false). Change anytime in Settings.
            </span>
          </span>
        </label>

        <AlertBanner tone="info">
          Younger learners (e.g., Classes 6–8): age-check / guardian-consent step placeholder
          pending legal review (TU-OQ-06).
        </AlertBanner>

        <Button
          type="submit"
          variant="primary"
          size="lg"
          className="gy-full-width"
          loading={submitting}
          disabled={!isOnline}
        >
          {submitting ? 'Creating account…' : 'Create Free Account'}
        </Button>
      </form>

      <p className="gy-muted-caption" style={{ textAlign: 'center' }}>
        Already have an account? <Link to="/login">Log In</Link>
      </p>
    </AuthShell>
  );
}

export function VerifyEmailPage() {
  const [searchParams] = useSearchParams();
  const isOnline = useOnlineStatus();
  const emailParam = searchParams.get('email') ?? '';
  const initialStatus = searchParams.get('status');
  const [view, setView] = useState<'pending' | 'verified' | 'expired'>(
    initialStatus === 'verified' || initialStatus === 'expired' ? initialStatus : 'pending',
  );
  const { remaining, start } = useCooldown(COOLDOWN_SECONDS);
  const [notice, setNotice] = useState('');

  function handleResend() {
    if (!isOnline || remaining > 0) return;
    start();
    setNotice('Verification link requested. Check your inbox and spam folder.');
    setView('pending');
  }

  return (
    <AuthShell>
      {view === 'pending' && (
        <>
          <h1 className="gy-auth-title">Check your inbox</h1>
          <p className="gy-auth-subtitle">
            We sent a verification link to <strong>{maskEmail(emailParam)}</strong>. Open the link
            to confirm your account. Check spam/junk if it does not arrive within a minute.
          </p>
          {notice && <AlertBanner tone="info">{notice}</AlertBanner>}
          <p className="sr-only" aria-live="polite">
            {remaining === 0 ? 'Resend verification email is now available.' : ''}
          </p>
          <Button
            variant="primary"
            size="lg"
            className="gy-full-width"
            disabled={!isOnline || remaining > 0}
            onClick={handleResend}
          >
            {remaining > 0 ? (
              <span className="tabular-nums">Resend verification email ({remaining}s)</span>
            ) : (
              'Resend verification email'
            )}
          </Button>
          <div className="gy-auth-meta-row">
            <Link to="/signup">Use a different email</Link>
            <Link to="/login">Back to Log In</Link>
          </div>
        </>
      )}

      {view === 'verified' && (
        <>
          <h1 className="gy-auth-title">Email verified</h1>
          <AlertBanner tone="success">
            Your account is ready. Next, tailor Gyaani in 3 quick optional steps or skip straight to
            your dashboard.
          </AlertBanner>
          <Link
            to="/onboarding"
            className="gy-page-btn-link gy-page-btn-link--primary gy-page-btn-link--lg gy-full-width"
          >
            Continue to setup
          </Link>
          <p className="gy-muted-caption" style={{ textAlign: 'center' }}>
            <Link to="/dashboard">Skip to dashboard</Link>
          </p>
        </>
      )}

      {view === 'expired' && (
        <>
          <h1 className="gy-auth-title">Link expired or already used</h1>
          <AlertBanner tone="warning">
            This verification link is no longer valid. Request a fresh link to continue.
          </AlertBanner>
          <Button
            variant="primary"
            size="lg"
            className="gy-full-width"
            disabled={!isOnline}
            onClick={handleResend}
          >
            Send a new link
          </Button>
          <p className="gy-muted-caption" style={{ textAlign: 'center' }}>
            <Link to="/login">Back to Log In</Link>
          </p>
        </>
      )}

      <div className="gy-auth-state-tabs" aria-label="Preview verification states">
        <span className="gy-muted-caption" style={{ width: '100%' }}>
          Phase 3 preview states:
        </span>
        <Button size="sm" variant="ghost" onClick={() => setView('pending')}>
          Pending
        </Button>
        <Button size="sm" variant="ghost" onClick={() => setView('verified')}>
          Verified
        </Button>
        <Button size="sm" variant="ghost" onClick={() => setView('expired')}>
          Expired
        </Button>
      </div>
    </AuthShell>
  );
}

export function ForgotPasswordPage() {
  const isOnline = useOnlineStatus();
  const [email, setEmail] = useState('');
  const [emailError, setEmailError] = useState('');
  const [sent, setSent] = useState(false);
  const { remaining, start } = useCooldown(0);

  function handleSubmit(event: FormEvent) {
    event.preventDefault();
    const nextError = EMAIL_PATTERN.test(email.trim()) ? '' : 'Enter a valid email address.';
    setEmailError(nextError);
    if (nextError || !isOnline) return;

    setSent(true);
    start();
  }

  return (
    <AuthShell>
      {!sent ? (
        <>
          <h1 className="gy-auth-title">Reset your password</h1>
          <p className="gy-auth-subtitle">
            Enter the email you used for Gyaani and we will send reset instructions.
          </p>
          <form className="gy-auth-form" onSubmit={handleSubmit} noValidate>
            <Input
              label="Email address"
              type="email"
              name="email"
              autoComplete="email"
              placeholder="student@example.com"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              error={emailError}
            />
            <Button
              type="submit"
              variant="primary"
              size="lg"
              className="gy-full-width"
              disabled={!isOnline}
            >
              Send reset instructions
            </Button>
          </form>
        </>
      ) : (
        <>
          <h1 className="gy-auth-title">Check your email</h1>
          {/* Non-enumerating confirmation (THR-AUTH-07). */}
          <AlertBanner tone="info">
            If an account exists for that email, we have sent password reset instructions.
          </AlertBanner>
          <p className="sr-only" aria-live="polite">
            {remaining === 0 ? 'Send again is now available.' : ''}
          </p>
          <Button
            variant="secondary"
            size="lg"
            className="gy-full-width"
            disabled={!isOnline || remaining > 0}
            onClick={() => start()}
          >
            {remaining > 0 ? (
              <span className="tabular-nums">Send again ({remaining}s)</span>
            ) : (
              'Send again'
            )}
          </Button>
          <p className="gy-muted-caption" style={{ textAlign: 'center' }}>
            Phase 3 preview: <Link to="/reset-password">Open reset password screen</Link>
          </p>
        </>
      )}

      <p className="gy-muted-caption" style={{ textAlign: 'center' }}>
        <Link to="/login">Back to Log In</Link>
      </p>
    </AuthShell>
  );
}

export function ResetPasswordPage() {
  const [searchParams] = useSearchParams();
  const isOnline = useOnlineStatus();
  const [password, setPassword] = useState('');
  const [confirm, setConfirm] = useState('');
  const [passwordError, setPasswordError] = useState('');
  const [confirmError, setConfirmError] = useState('');
  const [view, setView] = useState<'form' | 'updated' | 'expired'>(
    searchParams.get('status') === 'expired' ? 'expired' : 'form',
  );

  function handleSubmit(event: FormEvent) {
    event.preventDefault();
    const nextPasswordError = password ? '' : 'Enter a new password.';
    const nextConfirmError =
      confirm && confirm === password ? '' : 'Both password fields must match.';

    setPasswordError(nextPasswordError);
    setConfirmError(nextConfirmError);
    if (nextPasswordError || nextConfirmError || !isOnline) return;

    setView('updated');
  }

  return (
    <AuthShell>
      {view === 'form' && (
        <>
          <h1 className="gy-auth-title">Choose a new password</h1>
          <p className="gy-auth-subtitle">Enter and confirm your new password below.</p>
          <form className="gy-auth-form" onSubmit={handleSubmit} noValidate>
            <PasswordField
              label="New password"
              value={password}
              onChange={setPassword}
              autoComplete="new-password"
              helperText="Paste is supported. Exact password policy rules pending Phase 5 (SEC-OQ-03)."
              error={passwordError}
            />
            <PasswordField
              label="Confirm new password"
              value={confirm}
              onChange={setConfirm}
              autoComplete="new-password"
              error={confirmError}
            />
            <Button
              type="submit"
              variant="primary"
              size="lg"
              className="gy-full-width"
              disabled={!isOnline}
            >
              Update password
            </Button>
          </form>
        </>
      )}

      {view === 'updated' && (
        <>
          <h1 className="gy-auth-title">Password updated</h1>
          <AlertBanner tone="success">
            Your password has been changed. For your security, other active sessions have been
            signed out.
          </AlertBanner>
          <Link
            to="/login"
            className="gy-page-btn-link gy-page-btn-link--primary gy-page-btn-link--lg gy-full-width"
          >
            Sign in with new password
          </Link>
        </>
      )}

      {view === 'expired' && (
        <>
          <h1 className="gy-auth-title">Reset link expired or used</h1>
          <AlertBanner tone="warning">
            Request a fresh link to reset your password safely.
          </AlertBanner>
          <Link
            to="/forgot-password"
            className="gy-page-btn-link gy-page-btn-link--primary gy-page-btn-link--lg gy-full-width"
          >
            Request new reset link
          </Link>
        </>
      )}

      <div className="gy-auth-state-tabs" aria-label="Preview reset states">
        <span className="gy-muted-caption" style={{ width: '100%' }}>
          Phase 3 preview states:
        </span>
        <Button size="sm" variant="ghost" onClick={() => setView('form')}>
          Form
        </Button>
        <Button size="sm" variant="ghost" onClick={() => setView('updated')}>
          Updated
        </Button>
        <Button size="sm" variant="ghost" onClick={() => setView('expired')}>
          Expired
        </Button>
      </div>
    </AuthShell>
  );
}
