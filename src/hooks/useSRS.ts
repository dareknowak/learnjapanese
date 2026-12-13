import { useState, useCallback } from 'react';
import type { Word } from '../types';
import { getDueCards, updateSRSCard } from '../stores/progress';

export function useSRS(allWords: Word[]) {
  const dueIds = getDueCards(allWords.map(w => w.id));
  const dueWords = allWords.filter(w => dueIds.includes(w.id));

  const [queue, setQueue] = useState<Word[]>(() => shuffle([...dueWords]));
  const [current, setCurrent] = useState<Word | null>(queue[0] ?? null);
  const [reviewCount, setReviewCount] = useState(0);
  const [correctCount, setCorrectCount] = useState(0);

  const answer = useCallback((correct: boolean) => {
    if (!current) return;
    updateSRSCard(current.id, correct);
    setReviewCount(c => c + 1);
    if (correct) setCorrectCount(c => c + 1);

    setQueue(prev => {
      const next = prev.slice(1);
      // If wrong, put card back later in queue
      if (!correct && prev.length > 1) {
        const reinsertIndex = Math.min(3, next.length);
        next.splice(reinsertIndex, 0, current);
      }
      setCurrent(next[0] ?? null);
      return next;
    });
  }, [current]);

  const isDone = queue.length === 0 || current === null;

  return {
    current,
    queue,
    isDone,
    reviewCount,
    correctCount,
    totalDue: dueWords.length,
    answer,
  };
}

function shuffle<T>(arr: T[]): T[] {
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}
