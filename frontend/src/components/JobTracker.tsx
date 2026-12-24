import { Button } from './Button';
import './components.css';

export type JobStatus = 'queued' | 'processing' | 'completed' | 'failed' | 'cancelled';

export interface JobTrackerProps {
  title: string;
  status: JobStatus;
  stageLabel?: string;
  /** Pass real backend percentage (0–100) only; leave undefined for indeterminate progress. */
  progress?: number;
  errorMessage?: string;
  requestId?: string;
  retryable?: boolean;
  onCancel?: () => void;
  onRetry?: () => void;
  onOpen?: () => void;
}

const STATUS_LABELS: Record<JobStatus, string> = {
  queued: 'Queued',
  processing: 'Processing',
  completed: 'Completed',
  failed: 'Failed',
  cancelled: 'Cancelled',
};

export function JobTracker({
  title,
  status,
  stageLabel,
  progress,
  errorMessage,
  requestId,
  retryable = false,
  onCancel,
  onRetry,
  onOpen,
}: JobTrackerProps) {
  const clamped = typeof progress === 'number' ? Math.max(0, Math.min(100, progress)) : undefined;

  return (
    <div className="gy-job" role="status" aria-live="polite">
      <div className="gy-job__row">
        <span className="gy-job__title">{title}</span>
        <span className={`gy-job__status gy-job__status--${status}`}>
          {STATUS_LABELS[status]}
          {status === 'processing' && clamped !== undefined ? ` · ${Math.round(clamped)}%` : ''}
        </span>
      </div>

      {status === 'processing' && (
        <div
          className="gy-progress"
          role="progressbar"
          aria-label={`${title} progress`}
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={clamped}
        >
          <div
            className={`gy-progress__fill ${clamped === undefined ? 'gy-progress__fill--indeterminate' : ''}`}
            style={clamped !== undefined ? { width: `${clamped}%` } : undefined}
          />
        </div>
      )}

      {stageLabel && status !== 'failed' && <span className="gy-job__meta">{stageLabel}</span>}

      {status === 'failed' && (
        <div className="gy-job__meta">
          <p>{errorMessage ?? 'Processing failed. Please retry.'}</p>
          {requestId && (
            <details>
              <summary>Technical details</summary>
              <code>request_id: {requestId}</code>
            </details>
          )}
        </div>
      )}

      <div className="gy-job__actions">
        {(status === 'queued' || status === 'processing') && onCancel && (
          <Button variant="secondary" size="sm" onClick={onCancel}>
            Cancel
          </Button>
        )}
        {status === 'completed' && onOpen && (
          <Button variant="primary" size="sm" onClick={onOpen}>
            Open
          </Button>
        )}
        {status === 'failed' && retryable && onRetry && (
          <Button variant="secondary" size="sm" onClick={onRetry}>
            Retry
          </Button>
        )}
      </div>
    </div>
  );
}
