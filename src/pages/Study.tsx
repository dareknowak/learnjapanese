import { useState, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, CheckCircle, House, Sparkle, XCircle } from '@phosphor-icons/react';
import { loadProgress, addSessionHistory, updateSRSCard } from '../stores/progress';
import { useSession } from '../hooks/useSession';
import { SessionTimer } from '../components/SessionTimer';
import { FlashCard } from '../components/FlashCard';
import { QuizQuestion } from '../components/QuizQuestion';
import type { Word, Category, Level } from '../types';

import hiraganaData from '../data/hiragana.json';
import katakanaData from '../data/katakana.json';
import travelData from '../data/travel-phrases.json';
import vocabN5 from '../data/vocabulary-n5.json';
import vocabN4 from '../data/vocabulary-n4.json';

const ALL_WORDS = [
  ...(hiraganaData as Word[]),
  ...(katakanaData as Word[]),
  ...(travelData as Word[]),
  ...(vocabN5 as Word[]),
  ...(vocabN4 as Word[]),
];

function getWordsForSession(categories: Category[], level: Level): Word[] {
  const levelMap: Record<Level, Level[]> = {
    basic: ['basic'],
    intermediate: ['basic', 'intermediate'],
    advanced: ['basic', 'intermediate', 'advanced'],
  };
  const allowedLevels = levelMap[level];
  return shuffle(ALL_WORDS.filter(word => categories.includes(word.category as Category) && allowedLevels.includes(word.level as Level)));
}

function shuffle<T>(arr: T[]): T[] {
  const result = [...arr];
  for (let index = result.length - 1; index > 0; index--) {
    const swap = Math.floor(Math.random() * (index + 1));
    [result[index], result[swap]] = [result[swap], result[index]];
  }
  return result;
}

export function Study() {
  const navigate = useNavigate();
  const progress = loadProgress();
  const session = useSession(progress.preferredDuration);
  const [level] = useState<Level>('basic');
  const [words] = useState<Word[]>(() => {
    const shuffled = getWordsForSession(progress.preferredCategories, level);
    return progress.preferredCardLimit > 0 ? shuffled.slice(0, progress.preferredCardLimit) : shuffled;
  });
  const [index, setIndex] = useState(0);
  const [correct, setCorrect] = useState(0);
  const [total, setTotal] = useState(0);
  const [wrongWords, setWrongWords] = useState<Word[]>([]);
  const [sessionSaved, setSessionSaved] = useState(false);
  const currentWord = words[index] ?? null;
  const isSessionOver = session.isFinished || index >= words.length;

  const handleAnswer = useCallback((wasCorrect: boolean) => {
    if (currentWord) {
      updateSRSCard(currentWord.id, wasCorrect);
      if (!wasCorrect) setWrongWords(previous => [...previous, currentWord]);
    }
    setTotal(value => value + 1);
    if (wasCorrect) setCorrect(value => value + 1);
    setIndex(value => value + 1);
  }, [currentWord]);

  if (isSessionOver && !sessionSaved) {
    addSessionHistory({
      duration: session.secondsElapsed,
      wordsStudied: total,
      correctAnswers: correct,
      totalAnswers: total,
      mode: progress.preferredMode,
    });
    setSessionSaved(true);
  }

  if (isSessionOver) {
    const accuracy = total > 0 ? Math.round((correct / total) * 100) : 0;
    return (
      <div className="completion-page">
        <div className="completion-icon"><Sparkle size={32} weight="fill" aria-hidden="true" /></div>
        <h2>Session complete!</h2>
        <p className="body-copy">A little more Japanese, one day at a time.</p>
        <div className="completion-stats">
          <div className="completion-stat"><strong>{total}</strong><span>Words</span></div>
          <div className="completion-stat"><strong>{accuracy}%</strong><span>Accuracy</span></div>
          <div className="completion-stat"><strong>{Math.round(session.secondsElapsed / 60)}m</strong><span>Time</span></div>
        </div>

        {wrongWords.length > 0 && (
          <section className="w-full text-left">
            <h3 className="surface-title">Let’s practice these again ({wrongWords.length})</h3>
            <div className="flex flex-col gap-2">
              {wrongWords.map((word, wordIndex) => (
                <div key={`${word.id}-${wordIndex}`} className="mistake-row">
                  <span className="text-2xl font-bold text-[#17347f] min-w-12">{word.japanese}</span>
                  <span className="flex flex-col"><span className="text-sm font-bold text-[#2046d8]">{word.romaji}</span><span className="text-sm text-[#657094]">{word.english}</span></span>
                </div>
              ))}
            </div>
          </section>
        )}

        <button className="save-button" onClick={() => navigate('/')}><House size={18} weight="fill" className="inline mr-2" />Back to home</button>
      </div>
    );
  }

  return (
    <div className="page-stack">
      <header className="page-header">
        <button onClick={() => navigate('/')} className="page-back"><ArrowLeft size={17} /> Back</button>
        <span className="session-count">{index + 1} / {words.length}</span>
      </header>

      <SessionTimer
        formattedRemaining={session.formattedRemaining}
        progressPercent={session.progressPercent}
        isRunning={session.isRunning}
        isFinished={session.isFinished}
        onStart={session.start}
        onPause={session.pause}
        onReset={session.reset}
      />

      <div className="session-progress" role="progressbar" aria-label="Cards completed" aria-valuemin={0} aria-valuemax={words.length} aria-valuenow={index}>
        <span style={{ width: `${words.length ? (index / words.length) * 100 : 0}%` }} />
      </div>

      <div className="flex flex-col items-center justify-center pt-1">
        {currentWord && (progress.preferredMode === 'flashcard'
          ? <FlashCard word={currentWord} onKnow={() => handleAnswer(true)} onDontKnow={() => handleAnswer(false)} />
          : <QuizQuestion word={currentWord} allWords={words} onAnswer={handleAnswer} />)}
      </div>

      <div className="answer-stats">
        <span><CheckCircle size={16} weight="fill" className="inline mr-1 text-[#8bb522]" />{correct} known</span>
        <span><XCircle size={16} weight="fill" className="inline mr-1 text-[#d07d87]" />{total - correct} again</span>
      </div>
    </div>
  );
}
