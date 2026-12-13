import { useNavigate } from 'react-router-dom';
import { ArrowLeft, CardsThree, CheckCircle, House, Sparkle, XCircle } from '@phosphor-icons/react';
import { useSRS } from '../hooks/useSRS';
import { FlashCard } from '../components/FlashCard';
import type { Word } from '../types';

import hiraganaData from '../data/hiragana.json';
import katakanaData from '../data/katakana.json';
import travelData from '../data/travel-phrases.json';
import vocabN5 from '../data/vocabulary-n5.json';
import vocabN4 from '../data/vocabulary-n4.json';

const ALL_WORDS = [
  ...(hiraganaData as Word[]), ...(katakanaData as Word[]), ...(travelData as Word[]),
  ...(vocabN5 as Word[]), ...(vocabN4 as Word[]),
];

export function Review() {
  const navigate = useNavigate();
  const { current, isDone, reviewCount, correctCount, totalDue, answer } = useSRS(ALL_WORDS);

  if (isDone) {
    const accuracy = reviewCount > 0 ? Math.round((correctCount / reviewCount) * 100) : 0;
    return (
      <div className="completion-page">
        <div className="completion-icon"><Sparkle size={32} weight="fill" aria-hidden="true" /></div>
        <h2>{totalDue === 0 ? 'All caught up!' : 'Review complete!'}</h2>
        <p className="body-copy">
          {totalDue === 0 ? 'No cards due just now. Your next practice is ready when you are.' : `You reviewed ${reviewCount} cards with ${accuracy}% accuracy.`}
        </p>
        {totalDue > 0 && (
          <div className="completion-stats">
            <div className="completion-stat"><strong>{reviewCount}</strong><span>Reviewed</span></div>
            <div className="completion-stat"><strong>{accuracy}%</strong><span>Accuracy</span></div>
            <div className="completion-stat"><strong>{Math.max(0, totalDue - reviewCount)}</strong><span>Remaining</span></div>
          </div>
        )}
        <button className="save-button" onClick={() => navigate('/')}><House size={18} weight="fill" className="inline mr-2" />Back to home</button>
      </div>
    );
  }

  return (
    <div className="page-stack">
      <header className="page-header">
        <button onClick={() => navigate('/')} className="page-back"><ArrowLeft size={17} /> Back</button>
        <span className="page-eyebrow"><CardsThree size={15} weight="fill" className="inline mr-1" />Review · {reviewCount + 1} of {totalDue}</span>
      </header>

      <FlashCard word={current!} onKnow={() => answer(true)} onDontKnow={() => answer(false)} />

      <div className="answer-stats">
        <span><CheckCircle size={16} weight="fill" className="inline mr-1 text-[#8bb522]" />{correctCount} remembered</span>
        <span><XCircle size={16} weight="fill" className="inline mr-1 text-[#d07d87]" />{reviewCount - correctCount} again</span>
        <span>{Math.max(0, totalDue - reviewCount)} left</span>
      </div>
    </div>
  );
}
