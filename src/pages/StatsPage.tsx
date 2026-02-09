import { useState, useEffect } from 'react';
import { loadStats, loadProgress, loadSessions, loadUnlockedAchievements, ACHIEVEMENTS } from '../utils/storage';
import { calculateProgressStats } from '../utils/spacedRepetition';
import { wordDatabase } from '../data/words';
import { UserStats, WordProgress } from '../types';

interface StatsPageProps {
  onBack: () => void;
}

export default function StatsPage({ onBack }: StatsPageProps) {
  const [stats, setStats] = useState<UserStats>(loadStats());
  const [progress, setProgress] = useState(loadProgress());
  const [sessions, setSessions] = useState(loadSessions());
  const [unlockedAchievements, setUnlockedAchievements] = useState(loadUnlockedAchievements());
  const [activeTab, setActiveTab] = useState<'overview' | 'achievements' | 'history'>('overview');

  const progressStats = calculateProgressStats(progress);
  const expPercentage = (stats.exp / stats.expToNextLevel) * 100;

  // 计算本周学习情况
  const weekData = Array.from({ length: 7 }, (_, i) => {
    const date = new Date();
    date.setDate(date.getDate() - (6 - i));
    return date.toISOString().split('T')[0];
  });

  return (
    <div className="max-w-md mx-auto px-4 py-6">
      {/* 头部 */}
      <div className="flex items-center mb-6">
        <button onClick={onBack} className="text-2xl mr-4">←</button>
        <h1 className="text-2xl font-bold">学习统计</h1>
      </div>

      {/* 标签切换 */}
      <div className="flex bg-gray-100 rounded-2xl p-1 mb-6">
        {[
          { id: 'overview', label: '概览', icon: '📊' },
          { id: 'achievements', label: '成就', icon: '🏆' },
          { id: 'history', label: '历史', icon: '📅' },
        ].map(tab => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id as any)}
            className={`flex-1 py-2 px-4 rounded-xl text-sm font-medium transition-all ${
              activeTab === tab.id
                ? 'bg-white shadow-md text-kid-blue'
                : 'text-gray-500 hover:text-gray-700'
            }`}
          >
            <span className="mr-1">{tab.icon}</span>
            {tab.label}
          </button>
        ))}
      </div>

      {activeTab === 'overview' && (
        <div className="space-y-4">
          {/* 等级卡片 */}
          <div className="card bg-gradient-to-r from-kid-purple to-kid-blue text-white">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-sm opacity-90">当前等级</div>
                <div className="text-3xl font-bold">Lv.{stats.level}</div>
              </div>
              <div className="text-5xl">⭐</div>
            </div>
            <div className="mt-4">
              <div className="flex justify-between text-sm mb-1">
                <span>{stats.exp} / {stats.expToNextLevel} XP</span>
              </div>
              <div className="bg-white/30 rounded-full h-3">
                <div 
                  className="bg-white rounded-full h-3 transition-all"
                  style={{ width: `${expPercentage}%` }}
                />
              </div>
            </div>
          </div>

          {/* 统计网格 */}
          <div className="grid grid-cols-2 gap-4">
            <div className="card text-center">
              <div className="text-4xl mb-2">📚</div>
              <div className="text-3xl font-bold text-kid-blue">{progress.length}</div>
              <div className="text-sm text-gray-500">已学单词</div>
            </div>
            
            <div className="card text-center">
              <div className="text-4xl mb-2">✨</div>
              <div className="text-3xl font-bold text-kid-green">{progressStats.mastered}</div>
              <div className="text-sm text-gray-500">已掌握</div>
            </div>
            
            <div className="card text-center">
              <div className="text-4xl mb-2">🔥</div>
              <div className="text-3xl font-bold text-kid-orange">{stats.streakDays}</div>
              <div className="text-sm text-gray-500">连续天数</div>
            </div>
            
            <div className="card text-center">
              <div className="text-4xl mb-2">⏱️</div>
              <div className="text-3xl font-bold text-kid-purple">{Math.round(stats.totalStudyTime / 60)}</div>
              <div className="text-sm text-gray-500">学习分钟</div>
            </div>
          </div>

          {/* 进度条 */}
          <div className="card">
            <div className="font-bold text-gray-700 mb-3">单词掌握进度</div>
            <div className="space-y-3">
              <div>
                <div className="flex justify-between text-sm mb-1">
                  <span className="text-gray-500">新词</span>
                  <span>{progressStats.new}</span>
                </div>
                <div className="bg-gray-200 rounded-full h-2">
                  <div className="bg-gray-400 rounded-full h-2" 
                       style={{ width: `${(progressStats.new / Math.max(progress.length, 1)) * 100}%` }} />
                </div>
              </div>
              
              <div>
                <div className="flex justify-between text-sm mb-1">
                  <span className="text-gray-500">学习中</span>
                  <span>{progressStats.learning}</span>
                </div>
                <div className="bg-gray-200 rounded-full h-2">
                  <div className="bg-kid-orange rounded-full h-2" 
                       style={{ width: `${(progressStats.learning / Math.max(progress.length, 1)) * 100}%` }} />
                </div>
              </div>
              
              <div>
                <div className="flex justify-between text-sm mb-1">
                  <span className="text-gray-500">已掌握</span>
                  <span>{progressStats.mastered}</span>
                </div>
                <div className="bg-gray-200 rounded-full h-2">
                  <div className="bg-kid-green rounded-full h-2" 
                       style={{ width: `${(progressStats.mastered / Math.max(progress.length, 1)) * 100}%` }} />
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {activeTab === 'achievements' && (
        <div className="grid grid-cols-2 gap-4">
          {ACHIEVEMENTS.map(ach => {
            const unlocked = unlockedAchievements.includes(ach.id);
            return (
              <div 
                key={ach.id}
                className={`card text-center py-6 ${
                  unlocked 
                    ? 'bg-gradient-to-br from-yellow-50 to-orange-50' 
                    : 'opacity-50 grayscale'
                }`}
              >
                <div className="text-5xl mb-3">{ach.icon}</div>
                <div className="font-bold text-gray-700 mb-1">{ach.title}</div>
                <div className="text-xs text-gray-500">{ach.description}</div>
                {unlocked && (
                  <div className="mt-2 text-kid-orange text-sm font-medium">✓ 已获得</div>
                )}
              </div>
            );
          })}
        </div>
      )}

      {activeTab === 'history' && (
        <div className="space-y-3">
          {sessions.length === 0 ? (
            <div className="text-center py-8 text-gray-500">
              还没有学习记录，开始学习吧！
            </div>
          ) : (
            sessions.slice().reverse().slice(0, 10).map((session, idx) => (
              <div key={idx} className="card flex items-center justify-between">
                <div className="flex items-center">
                  <div className="text-3xl mr-4">📖</div>
                  <div>
                    <div className="font-medium">{session.date}</div>
                    <div className="text-sm text-gray-500">
                      {session.wordsStudied}个单词 · {Math.round(session.duration / 60)}分钟
                    </div>
                  </div>
                </div>
                <div className="text-kid-green font-bold">+{session.wordsMastered}</div>
              </div>
            ))
          )}
        </div>
      )}
    </div>
  );
}