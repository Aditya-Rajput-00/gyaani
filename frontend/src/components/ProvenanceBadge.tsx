import './components.css';

export type ProvenanceType = 'verified_pyq' | 'ai_generated' | 'student_created';

export interface ProvenanceBadgeProps {
  type: ProvenanceType;
  sourceLabel?: string;
}

const BADGE_META: Record<ProvenanceType, { label: string; className: string }> = {
  verified_pyq: { label: 'Verified PYQ', className: 'gy-badge--verified' },
  ai_generated: { label: 'AI-Generated', className: 'gy-badge--ai' },
  student_created: { label: 'Student-Created', className: 'gy-badge--student' },
};

export function ProvenanceBadge({ type, sourceLabel }: ProvenanceBadgeProps) {
  const meta = BADGE_META[type];

  return (
    <span className={`gy-badge ${meta.className}`}>
      {type === 'verified_pyq' && (
        <svg className="gy-icon" viewBox="0 0 16 16" fill="none" aria-hidden="true">
          <path
            d="M8 1.5 13 3.5v4.25c0 3.2-2.2 5.75-5 6.75-2.8-1-5-3.55-5-6.75V3.5L8 1.5Z"
            stroke="currentColor"
            strokeWidth="1.4"
          />
          <path d="m5.5 8 1.8 1.8L10.75 6.3" stroke="currentColor" strokeWidth="1.4" />
        </svg>
      )}
      {type === 'ai_generated' && (
        <svg className="gy-icon" viewBox="0 0 16 16" fill="none" aria-hidden="true">
          <path
            d="M8 2 9.4 6.6 14 8l-4.6 1.4L8 14l-1.4-4.6L2 8l4.6-1.4L8 2Z"
            stroke="currentColor"
            strokeWidth="1.4"
          />
        </svg>
      )}
      {type === 'student_created' && (
        <svg className="gy-icon" viewBox="0 0 16 16" fill="none" aria-hidden="true">
          <path
            d="M11.5 2.5 13.5 4.5 5.5 12.5 2.5 13.5l1-3L11.5 2.5Z"
            stroke="currentColor"
            strokeWidth="1.4"
          />
        </svg>
      )}
      <span>{sourceLabel ? `${meta.label} · ${sourceLabel}` : meta.label}</span>
    </span>
  );
}
