import { useState, useEffect } from 'react';
import { loadProgress, loadStats, updateWordProgress, addExperience, EXP_REWARDS } from '../utils/storage';
import { getDueWords, calculateNextReview, WordProgress } from '../utils/spacedRepetition';
import { getWordById } from '../data/words';
import { speakWord, speakSentence, initSpeech } from '../utils/speech';
import { Word } from '../types';

interface ReviewPageProps {
  onBack: () => void;
}

export default function ReviewPage({ onBack }: ReviewPageProps) {
  const [dueWords, setDueWords] = useState<WordProgress[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [showAnswer, setShowAnswer] = useState(false);
  const [reviewComplete, setReviewComplete] = useState(false);
  const [stats, setStats] = useState({ correct: 0, total: 0 });
  const [currentWord, setCurrentWord] = useState<Word | null>(null);

  useEffect(() => {
    initSpeech();
    const progress = loadProgress();
    const due = getDueWords(progress);
    setDueWords(due);
    
    if (due.length > 0) {
      const word = getWordById(due[0].wordId);
      if (word) {
        setCurrentWord(word);
        speakWord(word.word);
      }
    }
  }, []);

  const handleShowAnswer = () => {
    setShowAnswer(true);
  };

  const handleRate = (quality: number) => {
    const currentProgress = dueWords[currentIndex];
    const updatedProgress = calculateNextReview(currentProgress, quality);
    updateWordProgress(updatedProgress);
    
    // 增加经验
    const exp = quality >= 3 ? EXP_REWARDS.CORRECT_ANSWER : EXP_REWARDS.REVIEW_WORD;
    addExperience(exp);
    
    setStats(prev => ({
      correct: prev.correct + (quality >= 3 ? 1 : 0),
      total: prev.total + 1
    }));
    
    if (currentIndex < dueWords.length - 1) {
      const nextIndex = currentIndex + 1;
      setCurrentIndex(nextIndex);
      const nextWord = getWordById(dueWords[nextIndex].wordId);
      if (nextWord) {
        setCurrentWord(nextWord);
        speakWord(nextWord.word);
      }
      setShowAnswer(false);
    } else {
      setReviewComplete(true);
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

  if (dueWords.length === 0) {
    return (
      <div className="max-w-md mx-auto px-4 py-8 text-center">
        <div className="text-8xl mb-6">🎊</div>
        <h2 className="text-2xl font-bold text-kid-green mb-4">太棒了！</h2>
        <p className="text-gray-600 mb-6">今天没有需要复习的单词~</p>
        
        <button onClick={onBack} className="btn-primary w-full">
          返回首页
        </button>
      </div>
    );
  }

  if (reviewComplete) {
    const accuracy = Math.round((stats.correct / stats.total) * 100);
    return (
      <div className="max-w-md mx-auto px-4 py-8 text-center">
        <div className="text-8xl mb-6 animate-bounce">🏆</div>
        <h2 className="text-3xl font-bold text-kid-purple mb-4">复习完成！</h2>
        
        <div className="card mb-6">
          <div className="grid grid-cols-2 gap-4">
            <div className="text-center">
              <div className="text-3xl font-bold text-kid-blue">{stats.total}</div>
              <div className="text-sm text-gray-500">复习单词</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-kid-green">{accuracy}%</div>
              <div className="text-sm text-gray-500">正确率</div>
            </div>
          </div>
        </div>
        
        <button onClick={onBack} className="btn-primary w-full">
          返回首页
        </button>
      </div>
    );
  }

  if (!currentWord) return null;

  const progress = dueWords[currentIndex];

  return (
    <div className="max-w-md mx-auto px-4 py-6">
      {/* 进度 */}
      <div className="flex items-center mb-6">
        <button onClick={onBack} className="text-2xl mr-4">←</button>
        <div className="flex-1 bg-gray-200 rounded-full h-3">
          <div 
            className="bg-kid-purple rounded-full h-3 transition-all"
            style={{ width: `${((currentIndex + 1) / dueWords.length) * 100}%` }}
          />
        </div>
        <span className="ml-3 text-sm text-gray-500">
          {currentIndex + 1} / {dueWords.length}
        </span>
      </div>

      {!showAnswer ? (
        // 回忆阶段
        <div className="text-center">
          <div className="card mb-8">
            <div className="text-gray-500 mb-4">请回忆这个单词的意思</div>
            
            <div 
              className="text-6xl font-bold text-kid-blue mb-4 cursor-pointer"
              onClick={handleSpeak}
            >
              {currentWord.word}
            </div>
            
            <div className="text-xl text-gray-400 mb-6">{currentWord.phonetic}</div>
            
            <button 
              onClick={handleSpeak}
              className="bg-kid-blue/10 hover:bg-kid-blue/20 text-kid-blue px-6 py-3 rounded-full 
                       flex items-center gap-2 mx-auto transition-colors"
            >
              <span className="text-xl">🔊</span>
              <span>播放发音</span>
            </button>
          </div>
          
          <button 
            onClick={handleShowAnswer}
            className="btn-primary w-full text-xl"
          >
            我想起来了！✋
          </button>
        </div>
      ) : (
        // 验证阶段
        <div>
          <div className="word-card mb-6">
            <div className="text-center mb-6">
              <div className="text-4xl font-bold text-gray-800 mb-2">{currentWord.word}</div>
              <div className="text-lg text-gray-500 mb-4">{currentWord.phonetic}</div>
              
              <div className="bg-kid-green/10 rounded-2xl py-4 px-6">
                <div className="text-3xl font-bold text-kid-green mb-2">{currentWord.translation}</div>
                <div className="text-gray-600 mb-2">{currentWord.example}</div>
                <div className="text-sm text-gray-500">{currentWord.exampleTranslation}</div>
              </div>
            </div>
          </div>

          <div className="text-center mb-4 text-gray-600">
            你记住了吗？
          </div>

          <div className="grid grid-cols-4 gap-3">
            <button 
              onClick={() => handleRate(1)}
              className="card py-4 text-center hover:bg-red-50 transition-colors"
            >
              <div className="text-2xl mb-1">😵</div>
              <div className="text-xs text-gray-600">忘记</div>
            </button>
            
            <button 
              onClick={() => handleRate(3)}
              className="card py-4 text-center hover:bg-yellow-50 transition-colors"
            >
              <div className="text-2xl mb-1">🤔</div>
              <div className="text-xs text-gray-600">模糊</div>
            </button>
            
            <button 
              onClick={() => handleRate(4)}
              className="card py-4 text-center hover:bg-blue-50 transition-colors"
            >
              <div className="text-2xl mb-1">😊</div>
              <div className="text-xs text-gray-600">记得</div>
            </button>
            
            <button 
              onClick={() => handleRate(5)}
              className="card py-4 text-center hover:bg-green-50 transition-colors"
            >
              <div className="text-2xl mb-1">🤩</div>
              <div className="text-xs text-gray-600">熟练</div>
            </button>
          </div>
        </div>
      )}
    </div>
  );
}