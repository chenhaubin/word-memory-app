export interface Word {
  id: string;
  word: string;
  phonetic?: string;
  translation: string;
  example: string;
  exampleTranslation: string;
  image?: string;
  category: string;
  difficulty: 1 | 2 | 3;
}

export interface WordProgress {
  wordId: string;
  level: number;
  nextReview: number;
  interval: number;
  easeFactor: number;
  reviewCount: number;
  correctCount: number;
  lastReviewed: number;
}

export interface UserStats {
  totalWords: number;
  masteredWords: number;
  streakDays: number;
  lastStudyDate: string;
  totalStudyTime: number;
  level: number;
  exp: number;
  expToNextLevel: number;
}

export interface Achievement {
  id: string;
  title: string;
  description: string;
  icon: string;
  unlocked: boolean;
  unlockedAt?: number;
}

export interface StudySession {
  date: string;
  wordsStudied: number;
  wordsMastered: number;
  duration: number;
}