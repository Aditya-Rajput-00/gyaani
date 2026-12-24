import { Button } from './Button';
import './components.css';

export type CautionReason = 'ocr' | 'hwr' | 'insufficient_context' | 'exam_pattern';

export interface LowConfidenceBannerProps {
  reason: CautionReason;
  title?: string;
  message?: string;
  actionLabel?: string;
  onAction?: () => void;
}

const DEFAULT_COPY: Record<CautionReason, { title: string; message: string }> = {
  ocr: {
    title: 'Low OCR confidence detected',
    message: 'Review extracted text carefully before relying on key terms or formulas.',
  },
  hwr: {
    title: 'Low handwriting recognition confidence',
    message: 'Verify recognized handwritten text before generating notes or solving steps.',
  },
  insufficient_context: {
    title: 'Not enough information in your materials',
    message: 'Upload relevant notes or refine your question rather than guessing.',
  },
  exam_pattern: {
    title: 'Exam pattern may be outdated or uncertain',
    message: 'Confirm the selected exam format before starting this practice set.',
  },
};

export function LowConfidenceBanner({
  reason,
  title,
  message,
  actionLabel,
  onAction,
}: LowConfidenceBannerProps) {
  const copy = DEFAULT_COPY[reason];

  return (
    <div className="gy-caution" role="status">
      <div className="gy-caution__content">
        <svg className="gy-icon" viewBox="0 0 16 16" fill="none" aria-hidden="true">
          <path d="M8 1.75 14.5 13.5h-13L8 1.75Z" stroke="currentColor" strokeWidth="1.5" />
          <path d="M8 6v3.5M8 11.25v.25" stroke="currentColor" strokeWidth="1.5" />
        </svg>
        <div>
          <p className="gy-caution__title">{title ?? copy.title}</p>
          <p className="gy-caution__body">{message ?? copy.message}</p>
        </div>
      </div>
      {actionLabel && onAction && (
        <Button variant="secondary" size="sm" onClick={onAction}>
          {actionLabel}
        </Button>
      )}
    </div>
  );
}
