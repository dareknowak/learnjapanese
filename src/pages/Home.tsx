import { useNavigate } from 'react-router-dom';
import { ArrowRight, CardsThree, Check, Flame, Mountains, Play, Sparkle } from '@phosphor-icons/react';
import { getDueCards, loadProgress } from '../stores/progress';
import type { Word } from '../types';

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

export function Home() {
  const navigate = useNavigate();
  const progress = loadProgress();
  const today = new Date().toISOString().slice(0, 10);
  const todaySessions = progress.sessionHistory.filter(s => s.date === today);
  const todayMinutes = Math.round(todaySessions.reduce((total, session) => total + session.duration, 0) / 60);
  const dueCount = getDueCards(ALL_WORDS.map(word => word.id)).length;
  const durationMinutes = Math.max(1, Math.round(progress.preferredDuration / 60));
  const week = Array.from({ length: 7 }, (_, index) => {
    const date = new Date(Date.now() - (6 - index) * 86400000).toISOString().slice(0, 10);
    return { date, complete: progress.sessionHistory.some(session => session.date === date) };
  });

  return (
    <div className="home-page">
      <header className="brand-row">
        <div className="brand-mark" aria-hidden="true"><Mountains size={27} weight="fill" /></div>
        <div className="brand-copy">
          <div className="brand-name">LearnJapanese</div>
          <div className="brand-tagline">YOUR DAILY JAPANESE PRACTICE</div>
        </div>
        <img className="sakura-branch" src="/images/sakura-branch.png" alt="" />
      </header>

      <section className="welcome-block" aria-labelledby="welcome-title">
        <h1 id="welcome-title" lang="ja" className="welcome-japanese">おはよう!</h1>
        <p className="welcome-english">Good morning!</p>
        <p className="welcome-prompt">Ready for today’s {durationMinutes}-minute quest?</p>
      </section>

      <section className="quest-panel" aria-labelledby="quest-title">
        <div className="quest-copy">
          <div className="quest-kicker"><Sparkle className="quest-spark" size={17} weight="fill" aria-hidden="true" /> Today’s tiny quest</div>
          <h2 id="quest-title">{durationMinutes}-minute<br />practice</h2>
          <p>A short, focused session to build your Japanese, one day at a time.</p>
        </div>
        <img className="origami-fox" src="/images/origami-fox.png" alt="A cheerful orange origami fox" />
      </section>

      <button className="primary-action" onClick={() => navigate('/study')}>
        <Play size={22} weight="fill" aria-hidden="true" />
        <span>Start {durationMinutes}-minute practice</span>
        <ArrowRight size={22} weight="bold" aria-hidden="true" />
      </button>

      <section className="streak-strip" aria-label={`${progress.streak}-day streak, ${todayMinutes} minutes studied today`}>
        <div className="streak-symbol" aria-hidden="true"><Flame size={32} weight="fill" /></div>
        <div className="streak-copy">
          <strong>{progress.streak}-day streak</strong>
          <span>{todayMinutes} min today</span>
        </div>
        <div className="streak-dots" aria-label="Study activity over the last seven days">
          {week.map(day => (
            <span className={`streak-dot${day.complete ? ' is-complete' : ''}`} key={day.date} aria-label={`${day.date}${day.complete ? ', studied' : ', no session'}`}>
              {day.complete && <Check size={11} weight="bold" aria-hidden="true" />}
            </span>
          ))}
        </div>
      </section>

      <button className="review-row" onClick={() => navigate('/review')}>
        <span className="review-icon" aria-hidden="true"><CardsThree size={27} weight="duotone" /></span>
        <span className="review-copy">
          <strong>{dueCount} reviews ready</strong>
          <span>Quickly refresh what you’ve learned.</span>
        </span>
        <ArrowRight className="review-arrow" size={21} weight="bold" aria-hidden="true" />
      </button>

      <img className="fuji-landscape" src="/images/fuji-landscape.png" alt="" />
    </div>
  );
}
