import { useState, useEffect } from 'react';
import { wordDatabase, categories } from '../data/words';
import type { Word } from '../types';
import { speakWord, speakSentence, initSpeech } from '../utils/speech';
import { updateWordProgress, addExperience, EXP_REWARDS } from '../utils/storage';
import { createNewProgress } from '../utils/spacedRepetition';

interface StudyPageProps {
  onBack: () => void;
}

export default function StudyPage({ onBack }: StudyPageProps) {
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [currentWord, setCurrentWord] = useState<Word | null>(null);
  const [showTranslation, setShowTranslation] = useState(false);
  const [studyComplete, setStudyComplete] = useState(false);
  const [studiedCount, setStudiedCount] = useState(0);

  useEffect(() => {
    initSpeech();
  }, []);

  const startCategoryStudy = (categoryId: string) => {
    const categoryWords = wordDatabase.filter(w => w.category === categoryId);
    if (categoryWords.length > 0) {
      setSelectedCategory(categoryId);
      setCurrentWord(categoryWords[0]);
      speakWord(categoryWords[0].word);
    }
  };

  const handleNextWord = () => {
    if (!currentWord || !selectedCategory) return;
    
    // 保存学习进度
    const progress = createNewProgress(currentWord.id);
    updateWordProgress(progress);
    
    // 增加经验
    addExperience(EXP_REWARDS.NEW_WORD);
    
    const categoryWords = wordDatabase.filter(w => w.category === selectedCategory);
    const currentIndex = categoryWords.findIndex(w => w.id === currentWord.id);
    
    if (currentIndex < categoryWords.length - 1) {
      const nextWord = categoryWords[currentIndex + 1];
      setCurrentWord(nextWord);
      setShowTranslation(false);
      setStudiedCount(prev => prev + 1);
      speakWord(nextWord.word);
    } else {
      setStudyComplete(true);
      setStudiedCount(prev => prev + 1);
    }
  };

  const handleSpeak = () => {
    if (currentWord) {
      speakWord(currentWord.word);
    }
  };

  const handleSpeakExample = () => {
    if (currentWord) {
      speakSentence(currentWord.example);
    }
  };

  if (studyComplete) {
    return (
      <div className="max-w-md mx-auto px-4 py-8 text-center">
        <div className="text-8xl mb-6 animate-bounce">🎉</div>
        <h2 className="text-3xl font-bold text-kid-purple mb-4">太棒了！</h2>
        <p className="text-gray-600 mb-6">
          你学习了 {studiedCount} 个新单词！
          <br />
          获得 {studiedCount * EXP_REWARDS.NEW_WORD} 经验值
        </p>
        
        <button onClick={onBack} className="btn-primary w-full">
          返回首页
        </button>
      </div>
    );
  }

  if (!selectedCategory) {
    return (
      <div className="max-w-md mx-auto px-4 py-6">
        <div className="flex items-center mb-6">
          <button onClick={onBack} className="text-2xl mr-4">←</button>
          <h1 className="text-2xl font-bold">选择分类</h1>
        </div>
        
        <div className="grid grid-cols-2 gap-4">
          {categories.map(cat => {
            const count = wordDatabase.filter(w => w.category === cat.id).length;
            return (
              <button
                key={cat.id}
                onClick={() => startCategoryStudy(cat.id)}
                className="card text-center py-6 hover:shadow-xl transition-all hover:scale-[1.02]"
              >
                <div className="text-5xl mb-2">{cat.icon}</div>
                <div className="font-bold text-gray-700">{cat.name}</div>
                <div className="text-sm text-gray-500">{count}个单词</div>
              </button>
            );
          })}
        </div>
      </div>
    );
  }

  if (!currentWord) return null;

  return (
    <div className="max-w-md mx-auto px-4 py-6">
      {/* 进度条 */}
      <div className="flex items-center mb-6">
        <button onClick={onBack} className="text-2xl mr-4">←</button>
        <div className="flex-1 bg-gray-200 rounded-full h-3">
          <div 
            className="bg-kid-blue rounded-full h-3 transition-all"
            style={{ 
              width: `${((studiedCount + 1) / wordDatabase.filter(w => w.category === selectedCategory).length) * 100}%` 
            }}
          />
        </div>
        <span className="ml-3 text-sm text-gray-500">
          {studiedCount + 1} / {wordDatabase.filter(w => w.category === selectedCategory).length}
        </span>
      </div>

      {/* 单词卡片 */}
      <div className="word-card mb-6">
        {/* 图片占位 */}
        <div className="bg-gradient-to-br from-kid-blue/20 to-kid-purple/20 rounded-2xl h-48 flex items-center justify-center mb-6">
          <div className="text-8xl">
            {categories.find(c => c.id === selectedCategory)?.icon}
          </div>
        </div>

        {/* 单词 */}
        <div className="text-center mb-6">
          <div 
            className="text-5xl font-bold text-gray-800 mb-2 cursor-pointer hover:text-kid-blue transition-colors"
            onClick={handleSpeak}
          >
            {currentWord.word}
          </div>
          <div className="text-xl text-gray-500 mb-4">{currentWord.phonetic}</div>
          
          <button 
            onClick={handleSpeak}
            className="bg-kid-blue/10 hover:bg-kid-blue/20 text-kid-blue px-4 py-2 rounded-full 
                     flex items-center gap-2 mx-auto transition-colors"
          >
            <span>🔊</span>
            <span>点击发音</span>
          </button>
        </div>

        {/* 翻译 - 需要点击显示 */}
        <div 
          onClick={() => setShowTranslation(true)}
          className={`text-center py-4 rounded-2xl cursor-pointer transition-all ${
            showTranslation 
              ? 'bg-kid-green/10' 
              : 'bg-gray-100 hover:bg-gray-200'
          }`}
        >
          {showTranslation ? (
            <div>
              <div className="text-2xl font-bold text-kid-green mb-2">{currentWord.translation}</div>
              <div className="text-gray-600 mb-2">{currentWord.example}</div>
              <div className="text-sm text-gray-500">{currentWord.exampleTranslation}</div>
              <button 
                onClick={(e) => {
                  e.stopPropagation();
                  handleSpeakExample();
                }}
                className="mt-3 bg-kid-green/10 hover:bg-kid-green/20 text-kid-green 
                         px-4 py-2 rounded-full flex items-center gap-2 mx-auto"
              >
                <span>🔊</span>
                <span>例句发音</span>
              </button>
            </div>
          ) : (
            <div className="text-gray-400">点击查看释义 👆</div>
          )}
        </div>
      </div>

      {/* 下一个按钮 */}
      <button 
        onClick={handleNextWord}
        className="btn-success w-full text-xl"
      >
        记住了，下一个 ✅
      </button>
    </div>
  );
}