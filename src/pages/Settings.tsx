import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, CheckCircle, FloppyDisk } from '@phosphor-icons/react';
import { loadProgress, updateSettings, resetProgress } from '../stores/progress';
import { CategorySelector } from '../components/CategorySelector';
import type { Category, StudyMode } from '../types';

const DURATIONS = [
  { value: 5 * 60, label: '5 min' }, { value: 10 * 60, label: '10 min' },
  { value: 15 * 60, label: '15 min' }, { value: 20 * 60, label: '20 min' },
  { value: 30 * 60, label: '30 min' }, { value: 45 * 60, label: '45 min' },
  { value: 60 * 60, label: '60 min' },
];

const CARD_LIMITS = [
  { value: 10, label: '10' }, { value: 15, label: '15' }, { value: 20, label: '20' },
  { value: 25, label: '25' }, { value: 30, label: '30' }, { value: 0, label: 'All' },
];

export function Settings() {
  const navigate = useNavigate();
  const saved = loadProgress();
  const [duration, setDuration] = useState(saved.preferredDuration);
  const [mode, setMode] = useState<StudyMode>(saved.preferredMode);
  const [categories, setCategories] = useState<Category[]>(saved.preferredCategories);
  const [cardLimit, setCardLimit] = useState(saved.preferredCardLimit);
  const [savedNotice, setSavedNotice] = useState(false);
  const [confirmReset, setConfirmReset] = useState(false);

  const handleSave = () => {
    updateSettings({ preferredDuration: duration, preferredMode: mode, preferredCategories: categories, preferredCardLimit: cardLimit });
    setSavedNotice(true);
    window.setTimeout(() => setSavedNotice(false), 2000);
  };

  const handleReset = () => { resetProgress(); navigate('/'); };

  return (
    <div className="page-stack settings-page">
      <header className="page-header">
        <button onClick={() => navigate('/')} className="page-back"><ArrowLeft size={17} /> Back</button>
        <h1 className="page-title">Study settings</h1>
      </header>

      <section className="surface">
        <h2 className="surface-title">Session duration</h2>
        <p className="body-copy mt-0 mb-3">Choose a time that fits your day.</p>
        <div className="choice-list">
          {DURATIONS.map(item => <button key={item.value} className={`choice-chip${duration === item.value ? ' is-selected' : ''}`} aria-pressed={duration === item.value} onClick={() => setDuration(item.value)}>{item.label}</button>)}
        </div>
      </section>

      <section className="surface">
        <h2 className="surface-title">Cards per session</h2>
        <p className="body-copy mt-0 mb-3">How many words you want to practice at a time.</p>
        <div className="choice-list">
          {CARD_LIMITS.map(item => <button key={item.value} className={`choice-chip${cardLimit === item.value ? ' is-selected' : ''}`} aria-pressed={cardLimit === item.value} onClick={() => setCardLimit(item.value)}>{item.label}</button>)}
        </div>
      </section>

      <section className="surface">
        <h2 className="surface-title">Study mode</h2>
        <div className="flex flex-col gap-2">
          {(['flashcard', 'multiple-choice'] as StudyMode[]).map(item => (
            <button key={item} className={`choice-row${mode === item ? ' is-selected' : ''}`} aria-pressed={mode === item} onClick={() => setMode(item)}>
              <span className="block font-extrabold">{item === 'flashcard' ? 'Flashcards' : 'Multiple choice'}</span>
              <span className="block mt-1 text-xs font-medium opacity-75">{item === 'flashcard' ? 'Flip a card and grade your memory.' : 'Choose the right meaning from a short list.'}</span>
            </button>
          ))}
        </div>
      </section>

      <section className="surface">
        <h2 className="surface-title">Study categories</h2>
        <CategorySelector selected={categories} onChange={setCategories} />
      </section>

      <button className="save-button" onClick={handleSave}>
        {savedNotice ? <><CheckCircle size={19} weight="fill" className="inline mr-2" />Saved</> : <><FloppyDisk size={18} className="inline mr-2" />Save my settings</>}
      </button>

      <section className="surface danger-surface">
        <h2 className="danger-title">Reset your progress</h2>
        <p className="body-copy mt-0 mb-3">Clear your study streak, session history, and review cards from this browser.</p>
        {confirmReset ? (
          <div className="flex gap-2">
            <button onClick={handleReset} className="danger-button">Yes, reset everything</button>
            <button onClick={() => setConfirmReset(false)} className="choice-chip">Cancel</button>
          </div>
        ) : <button onClick={() => setConfirmReset(true)} className="danger-button">Reset all progress</button>}
      </section>
    </div>
  );
}
