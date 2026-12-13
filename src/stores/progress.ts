import type { UserProgress, SRSCard, SessionHistory, StudyMode, Category } from '../types';

const STORAGE_KEY = 'learnjapanese_progress';

const DEFAULT_PROGRESS: UserProgress = {
  srsCards: {},
  sessionHistory: [],
  streak: 0,
  lastStudyDate: '',
  preferredDuration: 10 * 60, // 10 minutes in seconds
  preferredMode: 'flashcard',
  preferredCategories: ['travel', 'vocabulary'],
  preferredCardLimit: 20, // 0 = unlimited
};

export function loadProgress(): UserProgress {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return { ...DEFAULT_PROGRESS };
    return { ...DEFAULT_PROGRESS, ...JSON.parse(raw) };
  } catch {
    return { ...DEFAULT_PROGRESS };
  }
}

export function saveProgress(progress: UserProgress): void {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
}

export function updateSRSCard(wordId: string, correct: boolean): void {
  const progress = loadProgress();
  const existing = progress.srsCards[wordId] ?? {
    wordId,
    box: 1,
    nextReview: Date.now(),
    totalReviews: 0,
    correctStreak: 0,
  };

  // Leitner box intervals in milliseconds
  const BOX_INTERVALS = [
    0,
    1 * 24 * 60 * 60 * 1000,   // box 1: 1 day
    2 * 24 * 60 * 60 * 1000,   // box 2: 2 days
    7 * 24 * 60 * 60 * 1000,   // box 3: 7 days
    14 * 24 * 60 * 60 * 1000,  // box 4: 14 days
    30 * 24 * 60 * 60 * 1000,  // box 5: 30 days (learned)
  ];

  const updated: SRSCard = {
    ...existing,
    totalReviews: existing.totalReviews + 1,
    correctStreak: correct ? existing.correctStreak + 1 : 0,
    box: correct ? Math.min(existing.box + 1, 5) : 1,
    nextReview: Date.now() + BOX_INTERVALS[correct ? Math.min(existing.box + 1, 5) : 1],
  };

  progress.srsCards[wordId] = updated;
  saveProgress(progress);
}

export function addSessionHistory(entry: Omit<SessionHistory, 'date'>): void {
  const progress = loadProgress();
  const today = new Date().toISOString().slice(0, 10);

  progress.sessionHistory.push({ ...entry, date: today });

  // Update streak
  const yesterday = new Date(Date.now() - 86400000).toISOString().slice(0, 10);
  if (progress.lastStudyDate === yesterday || progress.lastStudyDate === today) {
    if (progress.lastStudyDate !== today) {
      progress.streak += 1;
    }
  } else {
    progress.streak = 1;
  }
  progress.lastStudyDate = today;

  // Keep only last 90 days of history
  const cutoff = new Date(Date.now() - 90 * 86400000).toISOString().slice(0, 10);
  progress.sessionHistory = progress.sessionHistory.filter(s => s.date >= cutoff);

  saveProgress(progress);
}

export function getDueCards(wordIds: string[]): string[] {
  const progress = loadProgress();
  const now = Date.now();
  return wordIds.filter(id => {
    const card = progress.srsCards[id];
    return !card || card.nextReview <= now;
  });
}

export function getTotalLearned(): number {
  const progress = loadProgress();
  return Object.values(progress.srsCards).filter(c => c.box >= 3).length;
}

export function updateSettings(settings: {
  preferredDuration?: number;
  preferredMode?: StudyMode;
  preferredCategories?: Category[];
  preferredCardLimit?: number;
}): void {
  const progress = loadProgress();
  if (settings.preferredDuration !== undefined) {
    progress.preferredDuration = settings.preferredDuration;
  }
  if (settings.preferredMode !== undefined) {
    progress.preferredMode = settings.preferredMode;
  }
  if (settings.preferredCategories !== undefined) {
    progress.preferredCategories = settings.preferredCategories;
  }
  if (settings.preferredCardLimit !== undefined) {
    progress.preferredCardLimit = settings.preferredCardLimit;
  }
  saveProgress(progress);
}

export function resetProgress(): void {
  localStorage.removeItem(STORAGE_KEY);
}
