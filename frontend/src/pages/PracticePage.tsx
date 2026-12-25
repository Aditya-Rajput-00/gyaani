import { useState } from 'react';
import {
  BottomSheet,
  Button,
  ProvenanceBadge,
  StudyCard,
  type ProvenanceType,
} from '../components';
import { MOCK_QUIZ_ITEMS } from '../data/mockAppData';
import { AppShell } from '../layouts/AppShell';
import './pages.css';

type ProvenanceFilter = 'all' | ProvenanceType;

export function PracticePage() {
  const [examMode, setExamMode] = useState(false);
  const [filter, setFilter] = useState<ProvenanceFilter>('all');
  const [index, setIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [checked, setChecked] = useState(false);
  const [paletteOpen, setPaletteOpen] = useState(false);

  const items =
    filter === 'all'
      ? MOCK_QUIZ_ITEMS
      : MOCK_QUIZ_ITEMS.filter((item) => item.provenance === filter);
  const current = items[index] ?? items[0] ?? MOCK_QUIZ_ITEMS[0];
  const isCorrect = checked && selectedOption === current.correctIndex;

  function selectQuestion(nextIndex: number) {
    setIndex(nextIndex);
    setSelectedOption(null);
    setChecked(false);
    setPaletteOpen(false);
  }

  return (
    <AppShell
      variant={examMode ? 'exam' : 'app'}
      examTitle="Practice · Exam Simulation"
      onExitExam={() => setExamMode(false)}
    >
      <div className="gy-app-header">
        <div>
          <h1 className="gy-app-title">Practice &amp; Question Bank</h1>
          <p className="gy-app-subtitle">
            {examMode
              ? 'Distraction-free Exam Simulation header active (MVP-053).'
              : 'Clear provenance separation across Verified PYQ, AI-Generated, and Student-Created items.'}
          </p>
        </div>
        <div className="gy-app-actions">
          <Button variant="secondary" onClick={() => setPaletteOpen(true)}>
            Question palette
          </Button>
          <Button variant="secondary" onClick={() => setExamMode((prev) => !prev)}>
            {examMode ? 'Exit exam mode' : 'Preview exam mode'}
          </Button>
        </div>
      </div>

      {!examMode && (
        <div className="gy-tablist" role="tablist" aria-label="Filter by provenance">
          {(
            [
              ['all', 'All'],
              ['verified_pyq', 'Verified PYQ'],
              ['ai_generated', 'AI-Generated'],
              ['student_created', 'Student-Created'],
            ] as const
          ).map(([value, label]) => (
            <button
              key={value}
              type="button"
              role="tab"
              className="gy-tab"
              aria-selected={filter === value}
              onClick={() => {
                setFilter(value);
                setIndex(0);
                setSelectedOption(null);
                setChecked(false);
              }}
            >
              {label}
            </button>
          ))}
        </div>
      )}

      <StudyCard
        title={`Question ${Math.min(index + 1, items.length)} of ${items.length} · ${current.topic}`}
        badge={<ProvenanceBadge type={current.provenance} sourceLabel={current.sourceLabel} />}
      >
        <p className="gy-landing-lead">{current.prompt}</p>

        <fieldset className="gy-fieldset">
          <legend className="sr-only">Answer choices</legend>
          <div className="gy-option-grid">
            {current.options.map((opt, optIdx) => (
              <label
                key={opt}
                className={`gy-option-card ${
                  selectedOption === optIdx ? 'gy-option-card--selected' : ''
                }`}
              >
                <input
                  type="radio"
                  name={`quiz-${current.id}`}
                  checked={selectedOption === optIdx}
                  onChange={() => {
                    setSelectedOption(optIdx);
                    setChecked(false);
                  }}
                />
                <span>{opt}</span>
              </label>
            ))}
          </div>
        </fieldset>

        <div className="gy-app-actions">
          <Button
            variant="primary"
            disabled={selectedOption === null}
            onClick={() => setChecked(true)}
          >
            Check answer
          </Button>
          <Button
            variant="secondary"
            disabled={index === 0}
            onClick={() => selectQuestion(index - 1)}
          >
            ← Previous
          </Button>
          <Button
            variant="secondary"
            disabled={index >= items.length - 1}
            onClick={() => selectQuestion(index + 1)}
          >
            Next →
          </Button>
        </div>

        {checked && isCorrect && (
          <div className="gy-page-inline-banner gy-page-inline-banner--success" role="status">
            <strong>Correct.</strong> {current.feedback.explanation}
          </div>
        )}

        {checked && !isCorrect && (
          <div className="gy-app-feedback" role="status" aria-label="5-part wrong-answer feedback">
            <h3 className="gy-card__title">5-Part Remediation Feedback</h3>
            <dl className="gy-app-dl">
              <div>
                <dt>1. Correct answer</dt>
                <dd>{current.feedback.correctAnswer}</dd>
              </div>
              <div>
                <dt>2. Explanation</dt>
                <dd>{current.feedback.explanation}</dd>
              </div>
              <div>
                <dt>3. Source reference</dt>
                <dd>{current.feedback.sourceRef}</dd>
              </div>
              <div>
                <dt>4. Weak concept tag</dt>
                <dd>{current.feedback.weakConceptTag}</dd>
              </div>
              <div>
                <dt>5. Extra practice</dt>
                <dd>{current.feedback.extraPractice}</dd>
              </div>
            </dl>
          </div>
        )}
      </StudyCard>

      <BottomSheet
        open={paletteOpen}
        onClose={() => setPaletteOpen(false)}
        title="Question Palette"
        variant="standard"
      >
        <div className="gy-app-palette">
          {items.map((item, idx) => (
            <Button
              key={item.id}
              variant={idx === index ? 'primary' : 'secondary'}
              onClick={() => selectQuestion(idx)}
            >
              Q{idx + 1} · {item.topic}
            </Button>
          ))}
        </div>
      </BottomSheet>
    </AppShell>
  );
}
