export type Level = 'basic' | 'intermediate' | 'advanced';

export type Category = 'hiragana' | 'katakana' | 'vocabulary' | 'travel' | 'numbers';

export type StudyMode = 'flashcard' | 'multiple-choice' | 'typing';

export interface Word {
  id: string;
  japanese: string;
  romaji: string;
  english: string;
  category: Category;
  subcategory?: string;
  level: Level;
  tags?: string[];
  notes?: string;
}

export interface SRSCard {
  wordId: string;
  box: number; // 1-5 Leitner boxes
  nextReview: number; // timestamp ms
  totalReviews: number;
  correctStreak: number;
}

export interface SessionHistory {
  date: string; // ISO date YYYY-MM-DD
  duration: number; // seconds spent
  wordsStudied: number;
  correctAnswers: number;
  totalAnswers: number;
  mode: StudyMode;
}

export interface UserProgress {
  srsCards: Record<string, SRSCard>; // keyed by wordId
  sessionHistory: SessionHistory[];
  streak: number;
  lastStudyDate: string; // ISO date
  preferredDuration: number; // seconds
  preferredMode: StudyMode;
  preferredCategories: Category[];
  preferredCardLimit: number; // 0 = unlimited
}

export interface QuizAnswer {
  wordId: string;
  correct: boolean;
  timeTaken: number; // ms
}
