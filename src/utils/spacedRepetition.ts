import type { WordProgress } from '../types';

export type { WordProgress };

/**
 * 简化的SM-2间隔重复算法
 * 基于艾宾浩斯遗忘曲线
 * 
 * 复习间隔:
 * - 级别 0: 新词
 * - 级别 1: 1天后复习
 * - 级别 2: 3天后复习
 * - 级别 3: 7天后复习
 * - 级别 4: 14天后复习
 * - 级别 5+: 30天后复习
 */

const MINUTES = 60 * 1000;
const HOURS = 60 * MINUTES;
const DAYS = 24 * HOURS;

// 默认复习间隔 (毫秒)
const INTERVALS = [
  0,           // 0: 新词
  1 * DAYS,    // 1: 1天
  3 * DAYS,    // 2: 3天
  7 * DAYS,    // 3: 7天
  14 * DAYS,   // 4: 14天
  30 * DAYS,   // 5: 30天
];

export interface ReviewResult {
  quality: number; // 0-5, 5=完全记住, 0=完全忘记
}

export function calculateNextReview(
  progress: WordProgress,
  quality: number
): WordProgress {
  const now = Date.now();
  let newLevel = progress.level;
  let newEaseFactor = progress.easeFactor;
  
  // 根据回答质量调整
  if (quality < 3) {
    // 回答错误，回到级别1
    newLevel = 1;
  } else {
    // 回答正确，升级
    newLevel = Math.min(progress.level + 1, 5);
  }
  
  // 调整难度系数 (基于SM-2)
  newEaseFactor = Math.max(
    1.3,
    progress.easeFactor + (0.1 - (5 - quality) * (0.08 + (5 - quality) * 0.02))
  );
  
  // 计算下次复习时间
  const baseInterval = INTERVALS[newLevel] || INTERVALS[5];
  const adjustedInterval = Math.round(baseInterval * newEaseFactor);
  
  return {
    ...progress,
    level: newLevel,
    nextReview: now + adjustedInterval,
    interval: adjustedInterval,
    easeFactor: newEaseFactor,
    reviewCount: progress.reviewCount + 1,
    correctCount: progress.correctCount + (quality >= 3 ? 1 : 0),
    lastReviewed: now,
  };
}

export function createNewProgress(wordId: string): WordProgress {
  const now = Date.now();
  return {
    wordId,
    level: 0,
    nextReview: now, // 新词立即学习
    interval: 0,
    easeFactor: 2.5,
    reviewCount: 0,
    correctCount: 0,
    lastReviewed: now,
  };
}

export function getDueWords(progress: WordProgress[]): WordProgress[] {
  const now = Date.now();
  return progress
    .filter(p => p.nextReview <= now)
    .sort((a, b) => a.nextReview - b.nextReview);
}

export function getWordLevel(progress: WordProgress): string {
  if (progress.level === 0) return '新词';
  if (progress.level === 1) return '初学';
  if (progress.level === 2) return '熟悉';
  if (progress.level === 3) return '掌握';
  if (progress.level === 4) return '熟练';
  return '精通';
}

// 计算学习进度百分比
export function calculateProgressStats(progress: WordProgress[]) {
  const total = progress.length;
  if (total === 0) return { new: 0, learning: 0, mastered: 0, percentage: 0 };
  
  const mastered = progress.filter(p => p.level >= 4).length;
  const learning = progress.filter(p => p.level >= 1 && p.level < 4).length;
  const newWords = progress.filter(p => p.level === 0).length;
  
  return {
    new: newWords,
    learning,
    mastered,
    percentage: Math.round((mastered / total) * 100),
  };
}