import type { WordProgress, UserStats, StudySession } from '../types';

const STORAGE_KEYS = {
  PROGRESS: 'wordMemory_progress',
  STATS: 'wordMemory_stats',
  SESSIONS: 'wordMemory_sessions',
  SETTINGS: 'wordMemory_settings',
};

// 用户进度管理
export function saveProgress(progress: WordProgress[]): void {
  localStorage.setItem(STORAGE_KEYS.PROGRESS, JSON.stringify(progress));
}

export function loadProgress(): WordProgress[] {
  const data = localStorage.getItem(STORAGE_KEYS.PROGRESS);
  return data ? JSON.parse(data) : [];
}

export function updateWordProgress(progress: WordProgress): void {
  const allProgress = loadProgress();
  const index = allProgress.findIndex(p => p.wordId === progress.wordId);
  
  if (index >= 0) {
    allProgress[index] = progress;
  } else {
    allProgress.push(progress);
  }
  
  saveProgress(allProgress);
}

// 用户统计管理
export function getDefaultStats(): UserStats {
  return {
    totalWords: 0,
    masteredWords: 0,
    streakDays: 0,
    lastStudyDate: '',
    totalStudyTime: 0,
    level: 1,
    exp: 0,
    expToNextLevel: 100,
  };
}

export function loadStats(): UserStats {
  const data = localStorage.getItem(STORAGE_KEYS.STATS);
  return data ? JSON.parse(data) : getDefaultStats();
}

export function saveStats(stats: UserStats): void {
  localStorage.setItem(STORAGE_KEYS.STATS, JSON.stringify(stats));
}

// 经验值和等级系统
export function addExperience(exp: number): UserStats {
  const stats = loadStats();
  stats.exp += exp;
  
  // 检查升级
  while (stats.exp >= stats.expToNextLevel) {
    stats.exp -= stats.expToNextLevel;
    stats.level++;
    stats.expToNextLevel = Math.round(stats.expToNextLevel * 1.2);
  }
  
  saveStats(stats);
  return stats;
}

export const EXP_REWARDS = {
  NEW_WORD: 10,        // 学习新词
  REVIEW_WORD: 5,      // 复习单词
  CORRECT_ANSWER: 15,  // 答题正确
  STREAK_BONUS: 20,    // 连续答对
  DAILY_LOGIN: 30,     // 每日登录
};

// 学习会话管理
export function loadSessions(): StudySession[] {
  const data = localStorage.getItem(STORAGE_KEYS.SESSIONS);
  return data ? JSON.parse(data) : [];
}

export function saveSession(session: StudySession): void {
  const sessions = loadSessions();
  sessions.push(session);
  localStorage.setItem(STORAGE_KEYS.SESSIONS, JSON.stringify(sessions));
}

// 连续天数管理
export function updateStreak(): number {
  const stats = loadStats();
  const today = new Date().toISOString().split('T')[0];
  const yesterday = new Date(Date.now() - 86400000).toISOString().split('T')[0];
  
  if (stats.lastStudyDate === today) {
    return stats.streakDays;
  }
  
  if (stats.lastStudyDate === yesterday) {
    stats.streakDays++;
  } else {
    stats.streakDays = 1;
  }
  
  stats.lastStudyDate = today;
  saveStats(stats);
  return stats.streakDays;
}

// 成就系统
export interface Achievement {
  id: string;
  title: string;
  description: string;
  icon: string;
  condition: (stats: UserStats, progress: WordProgress[]) => boolean;
}

export const ACHIEVEMENTS: Achievement[] = [
  {
    id: 'first_word',
    title: '初学者',
    description: '学习第一个单词',
    icon: '🌱',
    condition: (_s, p) => p.length >= 1,
  },
  {
    id: 'ten_words',
    title: '小小学者',
    description: '学习10个单词',
    icon: '📚',
    condition: (_s, p) => p.length >= 10,
  },
  {
    id: 'fifty_words',
    title: '单词达人',
    description: '学习50个单词',
    icon: '🏆',
    condition: (_s, p) => p.length >= 50,
  },
  {
    id: 'three_day_streak',
    title: '坚持不懈',
    description: '连续学习3天',
    icon: '🔥',
    condition: (s) => s.streakDays >= 3,
  },
  {
    id: 'seven_day_streak',
    title: '学习之星',
    description: '连续学习7天',
    icon: '⭐',
    condition: (s) => s.streakDays >= 7,
  },
  {
    id: 'level_5',
    title: '升级高手',
    description: '达到5级',
    icon: '🎯',
    condition: (s) => s.level >= 5,
  },
];

export function checkAchievements(): Achievement[] {
  const stats = loadStats();
  const progress = loadProgress();
  
  const unlocked = JSON.parse(localStorage.getItem('wordMemory_achievements') || '[]');
  
  const newAchievements = ACHIEVEMENTS.filter(ach => {
    if (unlocked.includes(ach.id)) return false;
    return ach.condition(stats, progress);
  });
  
  if (newAchievements.length > 0) {
    localStorage.setItem('wordMemory_achievements', 
      JSON.stringify([...unlocked, ...newAchievements.map(a => a.id)])
    );
  }
  
  return newAchievements;
}

export function loadUnlockedAchievements(): string[] {
  return JSON.parse(localStorage.getItem('wordMemory_achievements') || '[]');
}