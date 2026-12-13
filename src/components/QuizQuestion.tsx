import { useState, useEffect } from 'react';
import type { Word } from '../types';

interface QuizQuestionProps {
  word: Word;
  allWords: Word[];
  onAnswer: (correct: boolean) => void;
}

function shuffle<T>(arr: T[]): T[] {
  const result = [...arr];
  for (let index = result.length - 1; index > 0; index--) {
    const swap = Math.floor(Math.random() * (index + 1));
    [result[index], result[swap]] = [result[swap], result[index]];
  }
  return result;
}

export function QuizQuestion({ word, allWords, onAnswer }: QuizQuestionProps) {
  const [options, setOptions] = useState<Word[]>([]);
  const [selected, setSelected] = useState<string | null>(null);

  useEffect(() => {
    setSelected(null);
    const distractors = shuffle(allWords.filter(item => item.id !== word.id)).slice(0, 3);
    setOptions(shuffle([word, ...distractors]));
  }, [word, allWords]);

  const handleSelect = (optionId: string) => {
    if (selected) return;
    setSelected(optionId);
    window.setTimeout(() => onAnswer(optionId === word.id), 800);
  };

  return (
    <div className="quiz-question">
      <div className="quiz-word">
        <strong>{word.japanese}</strong>
        <span>{word.romaji}</span>
      </div>
      <p className="quiz-prompt">What does this mean?</p>
      {options.map(option => {
        const state = selected
          ? option.id === word.id ? ' is-correct' : option.id === selected ? ' is-wrong' : ''
          : '';
        return (
          <button
            key={option.id}
            className={`quiz-option${state}`}
            onClick={() => handleSelect(option.id)}
            disabled={Boolean(selected)}
            aria-pressed={selected === option.id}
          >
            {option.english}
          </button>
        );
      })}
    </div>
  );
}
