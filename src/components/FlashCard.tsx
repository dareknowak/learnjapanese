import { useState } from 'react';
import type { KeyboardEvent } from 'react';
import type { Word } from '../types';

interface FlashCardProps {
  word: Word;
  onKnow: () => void;
  onDontKnow: () => void;
}

export function FlashCard({ word, onKnow, onDontKnow }: FlashCardProps) {
  const [flipped, setFlipped] = useState(false);
  const handleFlip = () => setFlipped(value => !value);
  const handleKeyDown = (event: KeyboardEvent<HTMLButtonElement>) => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      handleFlip();
    }
  };

  const handleKnow = () => { setFlipped(false); onKnow(); };
  const handleDontKnow = () => { setFlipped(false); onDontKnow(); };

  return (
    <div className="flex flex-col items-center gap-5 w-full">
      <div className="flashcard-wrap">
        <button
          className="flashcard"
          type="button"
          aria-label={flipped ? 'Hide answer' : 'Reveal answer'}
          aria-pressed={flipped}
          onClick={handleFlip}
          onKeyDown={handleKeyDown}
        >
          <span className={`flashcard-inner${flipped ? ' is-flipped' : ''}`}>
            <span className="flashcard-face">
              <span className="flashcard-japanese">{word.japanese}</span>
              <span className="flashcard-hint">tap to reveal</span>
            </span>
            <span className="flashcard-face back">
              <span className="flashcard-romaji">{word.romaji}</span>
              <span className="flashcard-meaning">{word.english}</span>
              {word.subcategory && <span className="flashcard-hint">{word.subcategory}</span>}
            </span>
          </span>
        </button>
      </div>

      {flipped ? (
        <div className="answer-actions">
          <button className="answer-button again" onClick={handleDontKnow}>Again</button>
          <button className="answer-button got-it" onClick={handleKnow}>Got it!</button>
        </div>
      ) : (
        <p className="answer-prompt">Tap the card to reveal the answer</p>
      )}
    </div>
  );
}
