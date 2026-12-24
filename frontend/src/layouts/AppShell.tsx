import { useState, type ReactNode } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { Button, Drawer, Input, Modal } from '../components';
import { usePreferences, type TextScale, type ThemeMode } from '../context/PreferencesContext';
import { useOnlineStatus } from '../hooks/useOnlineStatus';
import './layouts.css';

interface NavItem {
  to: string;
  label: string;
  icon: ReactNode;
}

const NAV_ITEMS: readonly NavItem[] = [
  {
    to: '/dashboard',
    label: 'Dashboard',
    icon: (
      <svg className="gy-nav__icon" viewBox="0 0 18 18" fill="none" aria-hidden="true">
        <rect x="2" y="2" width="6" height="6" rx="1" stroke="currentColor" strokeWidth="1.5" />
        <rect x="10" y="2" width="6" height="6" rx="1" stroke="currentColor" strokeWidth="1.5" />
        <rect x="2" y="10" width="6" height="6" rx="1" stroke="currentColor" strokeWidth="1.5" />
        <rect x="10" y="10" width="6" height="6" rx="1" stroke="currentColor" strokeWidth="1.5" />
      </svg>
    ),
  },
  {
    to: '/workspaces',
    label: 'Workspaces',
    icon: (
      <svg className="gy-nav__icon" viewBox="0 0 18 18" fill="none" aria-hidden="true">
        <path
          d="M2 5.5A1.5 1.5 0 0 1 3.5 4h4l1.5 1.75h5.5A1.5 1.5 0 0 1 16 7.25v6.25A1.5 1.5 0 0 1 14.5 15h-11A1.5 1.5 0 0 1 2 13.5v-8Z"
          stroke="currentColor"
          strokeWidth="1.5"
        />
      </svg>
    ),
  },
  {
    to: '/practice',
    label: 'Practice',
    icon: (
      <svg className="gy-nav__icon" viewBox="0 0 18 18" fill="none" aria-hidden="true">
        <rect
          x="3"
          y="2.5"
          width="12"
          height="13"
          rx="1.5"
          stroke="currentColor"
          strokeWidth="1.5"
        />
        <path d="M6 6.5h6M6 9.5h6M6 12.5h3.5" stroke="currentColor" strokeWidth="1.5" />
      </svg>
    ),
  },
  {
    to: '/revision',
    label: 'Revision',
    icon: (
      <svg className="gy-nav__icon" viewBox="0 0 18 18" fill="none" aria-hidden="true">
        <path d="M14.5 9A5.5 5.5 0 1 1 12.8 5" stroke="currentColor" strokeWidth="1.5" />
        <path d="M12.5 2.5V5.5H15.5" stroke="currentColor" strokeWidth="1.5" />
      </svg>
    ),
  },
  {
    to: '/analytics',
    label: 'Analytics',
    icon: (
      <svg className="gy-nav__icon" viewBox="0 0 18 18" fill="none" aria-hidden="true">
        <path d="M3 15V9M8.5 15V4M14 15v-4.5" stroke="currentColor" strokeWidth="1.8" />
      </svg>
    ),
  },
  {
    to: '/planner',
    label: 'Planner',
    icon: (
      <svg className="gy-nav__icon" viewBox="0 0 18 18" fill="none" aria-hidden="true">
        <rect
          x="2.5"
          y="3.5"
          width="13"
          height="12"
          rx="1.5"
          stroke="currentColor"
          strokeWidth="1.5"
        />
        <path d="M2.5 7.5h13M6 2v3M12 2v3" stroke="currentColor" strokeWidth="1.5" />
      </svg>
    ),
  },
  {
    to: '/history',
    label: 'History',
    icon: (
      <svg className="gy-nav__icon" viewBox="0 0 18 18" fill="none" aria-hidden="true">
        <circle cx="9" cy="9" r="6.25" stroke="currentColor" strokeWidth="1.5" />
        <path d="M9 5.5V9l2.5 1.5" stroke="currentColor" strokeWidth="1.5" />
      </svg>
    ),
  },
  {
    to: '/settings',
    label: 'Settings',
    icon: (
      <svg className="gy-nav__icon" viewBox="0 0 18 18" fill="none" aria-hidden="true">
        <circle cx="9" cy="9" r="2.25" stroke="currentColor" strokeWidth="1.5" />
        <path
          d="M9 2v2M9 14v2M2 9h2M14 9h2M4.1 4.1l1.4 1.4M12.5 12.5l1.4 1.4M13.9 4.1l-1.4 1.4M5.5 12.5l-1.4 1.4"
          stroke="currentColor"
          strokeWidth="1.5"
        />
      </svg>
    ),
  },
];

export interface AppShellProps {
  children: ReactNode;
  variant?: 'app' | 'exam';
  examTitle?: string;
  onExitExam?: () => void;
}

export function AppShell({
  children,
  variant = 'app',
  examTitle = 'Exam Simulation',
  onExitExam,
}: AppShellProps) {
  const { theme, setTheme, textScale, setTextScale } = usePreferences();
  const isOnline = useOnlineStatus();
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);

  const offlineBanner = !isOnline && (
    <div className="gy-offline-bar" role="status" aria-live="polite">
      <svg className="gy-icon" viewBox="0 0 16 16" fill="none" aria-hidden="true">
        <path
          d="M2.5 2.5 13.5 13.5M4.5 11.5h7a2.5 2.5 0 0 0 .6-4.9M9.6 4.8A3.5 3.5 0 0 0 4.5 7.5a2.5 2.5 0 0 0-.8 4"
          stroke="currentColor"
          strokeWidth="1.4"
        />
      </svg>
      <span>Offline — Saved materials remain readable. Live AI and uploads are paused.</span>
    </div>
  );

  // Distraction-free Exam Simulation layout (MVP-053)
  if (variant === 'exam') {
    return (
      <div className="gy-shell--exam">
        <a href="#main-content" className="gy-skip-link">
          Skip to main content
        </a>
        <header className="gy-header">
          <div className="gy-header__left">
            <span className="gy-brand">{examTitle}</span>
            <span className="gy-exam-tag tabular-nums">Distraction-free mode</span>
          </div>
          <div className="gy-header__right">
            {onExitExam && (
              <Button variant="secondary" size="sm" onClick={onExitExam}>
                Exit exam mode
              </Button>
            )}
          </div>
        </header>
        {offlineBanner}
        <main id="main-content" className="gy-main" tabIndex={-1}>
          {children}
        </main>
      </div>
    );
  }

  return (
    <div className="gy-shell" data-sidebar={sidebarCollapsed ? 'collapsed' : 'expanded'}>
      <a href="#main-content" className="gy-skip-link">
        Skip to main content
      </a>

      <aside className="gy-sidebar" aria-label="Workspace navigation">
        <div className="gy-sidebar__top">
          <Link to="/dashboard" className="gy-brand" aria-label="Gyaani home" title="Gyaani">
            <span aria-hidden="true">G</span>
            <span className="gy-sidebar__brand-text">
              yaani{' '}
              <span className="gy-brand__hi" lang="hi">
                | ज्ञानी
              </span>
            </span>
          </Link>
          <Button
            variant="icon"
            className="gy-sidebar__collapse"
            aria-label={sidebarCollapsed ? 'Expand sidebar' : 'Collapse sidebar'}
            aria-expanded={!sidebarCollapsed}
            title={sidebarCollapsed ? 'Expand sidebar' : 'Collapse sidebar'}
            onClick={() => setSidebarCollapsed((prev) => !prev)}
          >
            {sidebarCollapsed ? '›' : '‹'}
          </Button>
        </div>

        <nav className="gy-nav" aria-label="Primary">
          {NAV_ITEMS.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              title={item.label}
              aria-label={item.label}
              className={({ isActive }) => `gy-nav__link ${isActive ? 'gy-nav__link--active' : ''}`}
            >
              {item.icon}
              <span className="gy-nav__label">{item.label}</span>
            </NavLink>
          ))}
        </nav>
      </aside>

      <div className="gy-shell__body">
        <header className="gy-header">
          <div className="gy-header__left">
            <Button
              variant="icon"
              className="gy-header__menu"
              aria-label="Open navigation menu"
              aria-expanded={mobileNavOpen}
              onClick={() => setMobileNavOpen(true)}
            >
              <svg className="gy-nav__icon" viewBox="0 0 18 18" fill="none" aria-hidden="true">
                <path
                  d="M2.5 4.5h13M2.5 9h13M2.5 13.5h13"
                  stroke="currentColor"
                  strokeWidth="1.6"
                />
              </svg>
            </Button>
            <Link to="/dashboard" className="gy-brand gy-header__brand">
              Gyaani
            </Link>
            <Button
              variant="secondary"
              size="sm"
              aria-label="Search materials and notes"
              onClick={() => setSearchOpen(true)}
            >
              <svg className="gy-icon" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                <circle cx="7" cy="7" r="4.5" stroke="currentColor" strokeWidth="1.5" />
                <path d="m10.5 10.5 3 3" stroke="currentColor" strokeWidth="1.5" />
              </svg>
              <span>Search</span>
            </Button>
          </div>

          <div className="gy-header__right">
            <div className="gy-header__utilities">
              <label className="sr-only" htmlFor="shell-theme">
                Theme mode
              </label>
              <select
                id="shell-theme"
                className="gy-header__select"
                value={theme}
                onChange={(event) => setTheme(event.target.value as ThemeMode)}
              >
                <option value="light">Light</option>
                <option value="dark">Dark</option>
                <option value="light-hc">Light HC</option>
                <option value="dark-hc">Dark HC</option>
              </select>

              <label className="sr-only" htmlFor="shell-text-scale">
                Text size
              </label>
              <select
                id="shell-text-scale"
                className="gy-header__select"
                value={textScale}
                onChange={(event) => setTextScale(event.target.value as TextScale)}
              >
                <option value="0.90">Text 0.90×</option>
                <option value="1.00">Text 1.00×</option>
                <option value="1.15">Text 1.15×</option>
                <option value="1.30">Text 1.30×</option>
              </select>
            </div>
          </div>
        </header>

        {offlineBanner}

        <main id="main-content" className="gy-main" tabIndex={-1}>
          {children}
        </main>
      </div>

      <Drawer
        open={mobileNavOpen}
        onClose={() => setMobileNavOpen(false)}
        title="Gyaani | ज्ञानी"
        side="left"
      >
        <nav className="gy-nav" aria-label="Mobile navigation">
          {NAV_ITEMS.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              onClick={() => setMobileNavOpen(false)}
              className={({ isActive }) => `gy-nav__link ${isActive ? 'gy-nav__link--active' : ''}`}
            >
              {item.icon}
              <span>{item.label}</span>
            </NavLink>
          ))}
        </nav>

        <div className="gy-drawer-controls">
          <label className="gy-drawer-controls__label">
            Theme mode
            <select
              className="gy-header__select"
              value={theme}
              onChange={(event) => setTheme(event.target.value as ThemeMode)}
            >
              <option value="light">Light</option>
              <option value="dark">Dark</option>
              <option value="light-hc">Light HC</option>
              <option value="dark-hc">Dark HC</option>
            </select>
          </label>
          <label className="gy-drawer-controls__label">
            Text size
            <select
              className="gy-header__select"
              value={textScale}
              onChange={(event) => setTextScale(event.target.value as TextScale)}
            >
              <option value="0.90">Compact (0.90×)</option>
              <option value="1.00">Default (1.00×)</option>
              <option value="1.15">Large (1.15×)</option>
              <option value="1.30">Extra Large (1.30×)</option>
            </select>
          </label>
        </div>
      </Drawer>

      <Modal open={searchOpen} onClose={() => setSearchOpen(false)} title="Search Gyaani">
        <Input
          label="Search notes, docs, and chats"
          placeholder="e.g., Gauss's Law or Thermodynamics"
          value={searchQuery}
          onChange={(event) => setSearchQuery(event.target.value)}
          helperText="Permission-filtered global search connects to the backend in a later phase."
        />
      </Modal>
    </div>
  );
}
