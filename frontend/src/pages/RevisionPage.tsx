import { useState } from 'react';
import { Button, CitationChip, StudyCard } from '../components';
import { MOCK_FLASHCARDS } from '../data/mockAppData';
import { AppShell } from '../layouts/AppShell';
import './pages.css';

const RATINGS = ['Again', 'Hard', 'Good', 'Easy'] as const;

export function RevisionPage() {
  const [index, setIndex] = useState(0);
  const [revealed, setRevealed] = useState(false);
  const [lastRating, setLastRating] = useState<string | null>(null);
  const [reviewedCount, setReviewedCount] = useState(0);

  const card = MOCK_FLASHCARDS[index % MOCK_FLASHCARDS.length];
  const dueCount = MOCK_FLASHCARDS.filter((c) => c.bucket === 'due').length;
  const overdueCount = MOCK_FLASHCARDS.filter((c) => c.bucket === 'overdue').length;
  const upcomingCount = MOCK_FLASHCARDS.filter((c) => c.bucket === 'upcoming').length;

  function handleRate(rating: (typeof RATINGS)[number]) {
    setLastRating(`Logged "${rating}" for ${card.topic} (mock local state).`);
    setReviewedCount((prev) => prev + 1);
    setRevealed(false);
    setIndex((prev) => (prev + 1) % MOCK_FLASHCARDS.length);
  }

  return (
    <AppShell>
      <div className="gy-app-header">
        <div>
          <h1 className="gy-app-title">Revision Queue</h1>
          <p className="gy-app-subtitle">
            Calm spaced-repetition preview with reduced-motion-safe card flipping.
          </p>
        </div>
      </div>

      <div className="gy-grid-4">
        <StudyCard title="Due today">
          <p className="gy-app-stat tabular-nums">{dueCount}</p>
        </StudyCard>
        <StudyCard title="Overdue">
          <p className="gy-app-stat tabular-nums">{overdueCount}</p>
        </StudyCard>
        <StudyCard title="Upcoming">
          <p className="gy-app-stat tabular-nums">{upcomingCount}</p>
        </StudyCard>
        <StudyCard title="Logged this session">
          <p className="gy-app-stat tabular-nums">{reviewedCount}</p>
        </StudyCard>
      </div>

      <StudyCard
        title={`${card.topic} · ${card.origin}`}
        badge={<CitationChip chunkId={card.chunkId} label={card.citationLabel} verified />}
      >
        {card.whyRecommended && (
          <p className="gy-muted-caption">Why recommended: {card.whyRecommended}</p>
        )}

        <div className="gy-flashcard" aria-live="polite">
          <span className="gy-muted-caption">{revealed ? 'Answer' : 'Prompt'}</span>
          <p className="gy-flashcard__text" lang={revealed && card.id === 'fc3' ? 'hi' : undefined}>
            {revealed ? card.back : card.front}
          </p>
        </div>

        <div className="gy-app-actions">
          <Button variant="secondary" onClick={() => setRevealed((prev) => !prev)}>
            {revealed ? 'Show prompt' : 'Reveal answer'}
          </Button>
        </div>

        <div className="gy-rating-bar" role="group" aria-label="Recall rating">
          {RATINGS.map((rating) => (
            <Button
              key={rating}
              variant={rating === 'Good' ? 'primary' : 'secondary'}
              size="lg"
              disabled={!revealed}
              onClick={() => handleRate(rating)}
            >
              {rating}
            </Button>
          ))}
        </div>

        {lastRating && (
          <p className="gy-muted-caption" role="status">
            {lastRating}
          </p>
        )}
      </StudyCard>
    </AppShell>
  );
}
