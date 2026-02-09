import { useState, useEffect } from 'react';
import { loadStats, loadProgress, addExperience, EXP_REWARDS, updateStreak, checkAchievements } from '../utils/storage';
import { getDueWords, calculateProgressStats } from '../utils/spacedRepetition';
import { wordDatabase } from '../data/words';
import { UserStats, WordProgress } from '../types';

interface HomePageProps {
  onStartStudy: () => void;
  onStartReview: () => void;
  onViewCategories: () => void;
  onViewStats: () => void;
}

export default function HomePage({ onStartStudy, onStartReview, onViewCategories, onViewStats }: HomePageProps) {
  const [stats, setStats] = useState<UserStats>(loadStats());
  const [dueCount, setDueCount] = useState(0);
  const [progress, setProgress] = useState({ new: 0, learning: 0, mastered: 0, percentage: 0 });
  const [newAchievements, setNewAchievements] = useState<any[]>([]);

  useEffect(() => {
    const progressData = loadProgress();
    const due = getDueWords(progressData);
    setDueCount(due.length);
    setProgress(calculateProgressStats(progressData));
    
    // 更新连续天数和检查成就
    updateStreak();
    const achievements = checkAchievements();
    if (achievements.length > 0) {
      setNewAchievements(achievements);
      // 成就奖励经验
      achievements.forEach(() => addExperience(50));
      setStats(loadStats());
    }
  }, []);

  const expPercentage = (stats.exp / stats.expToNextLevel) * 100;

  return (
    <div className="max-w-md mx-auto px-4 py-6">
      {/* 成就弹窗 */}
      {newAchievements.length > 0 && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 animate-fade-in">
          <div className="bg-white rounded-3xl p-8 max-w-xs text-center animate-bounce-slow">
            <div className="text-6xl mb-4">🏆</div>
            <h2 className="text-2xl font-bold text-kid-purple mb-2">获得成就！</h2>
            {newAchievements.map(ach => (
              <div key={ach.id} className="mb-4">
                <div className="text-5xl mb-2">{ach.icon}</div>
                <div className="font-bold text-lg">{ach.title}</div>
                <div className="text-gray-600 text-sm">{ach.description}</div>
              </div>
            ))}
            <button 
              onClick={() => setNewAchievements([])}
              className="btn-primary w-full"
            >
              太棒了！
            </button>
          </div>
        </div>
      )}

      {/* 用户信息卡片 */}
      <div className="card mb-6 bg-gradient-to-r from-kid-blue to-kid-purple text-white">
        <div className="flex items-center justify-between">
          <div>
            <div className="text-sm opacity-90">等级 {stats.level}</div>
            <div className="text-2xl font-bold">单词小达人</div>
          </div>
          <div className="text-4xl">🌟</div>
        </div>
        <div className="mt-4">
          <div className="flex justify-between text-sm mb-1">
            <span>{stats.exp} / {stats.expToNextLevel} XP</span>
            <span>{stats.streakDays > 0 && `🔥 ${stats.streakDays}天`}</span>
          </div>
          <div className="bg-white/30 rounded-full h-3">
            <div 
              className="bg-white rounded-full h-3 transition-all duration-500"
              style={{ width: `${expPercentage}%` }}
            />
          </div>
        </div>
      </div>

      {/* 学习统计 */}
      <div className="grid grid-cols-3 gap-3 mb-6">
        <div className="card text-center py-4">
          <div className="text-3xl mb-1">📚</div>
          <div className="text-2xl font-bold text-kid-blue">{progress.new}</div>
          <div className="text-xs text-gray-500">新词</div>
        </div>
        <div className="card text-center py-4">
          <div className="text-3xl mb-1">📝</div>
          <div className="text-2xl font-bold text-kid-orange">{progress.learning}</div>
          <div className="text-xs text-gray-500">学习中</div>
        </div>
        <div className="card text-center py-4">
          <div className="text-3xl mb-1">✨</div>
          <div className="text-2xl font-bold text-kid-green">{progress.mastered}</div>
          <div className="text-xs text-gray-500">已掌握</div>
        </div>
      </div>

      {/* 主操作按钮 */}
      <div className="space-y-4 mb-6">
        {dueCount > 0 && (
          <button 
            onClick={onStartReview}
            className="w-full bg-gradient-to-r from-kid-green to-emerald-500 text-white font-bold py-4 px-6 rounded-2xl 
                     transform transition-all duration-200 hover:scale-[1.02] active:scale-95
                     shadow-lg hover:shadow-xl flex items-center justify-center gap-3"
          >
            <span className="text-2xl">🔄</span>
            <span>开始复习 ({dueCount}个单词待复习)</span>
          </button>
        )}
        
        <button 
          onClick={onStartStudy}
          className="w-full bg-gradient-to-r from-kid-blue to-blue-500 text-white font-bold py-4 px-6 rounded-2xl 
                   transform transition-all duration-200 hover:scale-[1.02] active:scale-95
                   shadow-lg hover:shadow-xl flex items-center justify-center gap-3"
        >
          <span className="text-2xl">📖</span>
          <span>学习新单词</span>
        </button>
      </div>

      {/* 功能菜单 */}
      <div className="grid grid-cols-2 gap-4">
        <button 
          onClick={onViewCategories}
          className="card text-center py-6 hover:shadow-xl transition-shadow"
        >
          <div className="text-4xl mb-2">🗂️</div>
          <div className="font-bold text-gray-700">分类学习</div>
          <div className="text-xs text-gray-500">按主题浏览</div>
        </button>
        
        <button 
          onClick={onViewStats}
          className="card text-center py-6 hover:shadow-xl transition-shadow"
        >
          <div className="text-4xl mb-2">📊</div>
          <div className="font-bold text-gray-700">学习统计</div>
          <div className="text-xs text-gray-500">查看进度</div>
        </button>
      </div>

      {/* 学习进度 */}
      <div className="card mt-6">
        <div className="flex items-center justify-between mb-3">
          <span className="font-bold text-gray-700">总进度</span>
          <span className="text-kid-blue font-bold">{progress.percentage}%</span>
        </div>
        <div className="bg-gray-200 rounded-full h-4">
          <div 
            className="bg-gradient-to-r from-kid-blue to-kid-purple rounded-full h-4 transition-all duration-1000"
            style={{ width: `${progress.percentage}%` }}
          />
        </div>
        <div className="text-center text-sm text-gray-500 mt-2">
          已学习 {loadProgress().length} / {wordDatabase.length} 个单词
        </div>
      </div>
    </div>
  );
}