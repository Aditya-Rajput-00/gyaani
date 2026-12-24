import './components.css';

export interface CitationChipProps {
  chunkId: string;
  label: string;
  verified: boolean;
  sourceUnavailable?: boolean;
  onSelect?: (chunkId: string) => void;
}

export function CitationChip({
  chunkId,
  label,
  verified,
  sourceUnavailable = false,
  onSelect,
}: CitationChipProps) {
  // Never display citations that were not validated by the backend.
  if (!verified || !chunkId.trim()) return null;

  if (sourceUnavailable) {
    return (
      <span className="gy-citation gy-citation--removed" title={`Source removed (${chunkId})`}>
        Source removed
      </span>
    );
  }

  return (
    <button
      type="button"
      className="gy-citation"
      aria-label={`View source reference ${label}`}
      title={`chunk_id: ${chunkId}`}
      onClick={() => onSelect?.(chunkId)}
    >
      {label}
    </button>
  );
}
