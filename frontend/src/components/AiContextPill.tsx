import './components.css';

export type AiContextMode = 'private' | 'group';

export interface AiContextPillProps {
  mode: AiContextMode;
}

export function AiContextPill({ mode }: AiContextPillProps) {
  const isPrivate = mode === 'private';

  return (
    <span className={`gy-pill ${isPrivate ? 'gy-pill--private' : 'gy-pill--group'}`}>
      {isPrivate ? (
        <svg className="gy-icon" viewBox="0 0 16 16" fill="none" aria-hidden="true">
          <rect
            x="3.25"
            y="7"
            width="9.5"
            height="6.5"
            rx="1.5"
            stroke="currentColor"
            strokeWidth="1.4"
          />
          <path d="M5.5 7V5a2.5 2.5 0 0 1 5 0v2" stroke="currentColor" strokeWidth="1.4" />
        </svg>
      ) : (
        <svg className="gy-icon" viewBox="0 0 16 16" fill="none" aria-hidden="true">
          <circle cx="6" cy="5.5" r="2.25" stroke="currentColor" strokeWidth="1.4" />
          <path d="M2 13a4 4 0 0 1 8 0" stroke="currentColor" strokeWidth="1.4" />
          <circle cx="11.25" cy="6.25" r="1.75" stroke="currentColor" strokeWidth="1.4" />
          <path d="M10.5 13a3 3 0 0 1 3.5-2.9" stroke="currentColor" strokeWidth="1.4" />
        </svg>
      )}
      <span>
        {isPrivate
          ? 'Private Individual AI — Only you can see this'
          : 'Shared Group AI — Personal memory off'}
      </span>
    </span>
  );
}
