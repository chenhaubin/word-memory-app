import { useState, useEffect } from 'react';
import HomePage from './pages/HomePage';
import StudyPage from './pages/StudyPage';
import ReviewPage from './pages/ReviewPage';
import StatsPage from './pages/StatsPage';
import { initSpeech } from './utils/speech';

type Page = 'home' | 'study' | 'review' | 'stats';

function App() {
  const [currentPage, setCurrentPage] = useState<Page>('home');

  useEffect(() => {
    // 初始化语音合成
    initSpeech();
  }, []);

  const renderPage = () => {
    switch (currentPage) {
      case 'home':
        return (
          <HomePage
            onStartStudy={() => setCurrentPage('study')}
            onStartReview={() => setCurrentPage('review')}
            onViewCategories={() => setCurrentPage('study')}
            onViewStats={() => setCurrentPage('stats')}
          />
        );
      case 'study':
        return <StudyPage onBack={() => setCurrentPage('home')} />;
      case 'review':
        return <ReviewPage onBack={() => setCurrentPage('home')} />;
      case 'stats':
        return <StatsPage onBack={() => setCurrentPage('home')} />;
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-purple-50">
      {/* 顶部导航栏 */}
      <header className="bg-white shadow-sm sticky top-0 z-10">
        <div className="max-w-md mx-auto px-4 py-3 flex items-center justify-between">
          <div className="flex items-center">
            <div className="text-3xl mr-2">🧠</div>
            <div>
              <div className="font-bold text-lg text-gray-800">脑科学记单词</div>
              <div className="text-xs text-gray-500">快乐学英语</div>
            </div>
          </div>
          
          {currentPage !== 'home' && (
            <button 
              onClick={() => setCurrentPage('home')}
              className="text-gray-500 hover:text-gray-700"
            >
              首页
            </button>
          )}
        </div>
      </header>

      {/* 页面内容 */}
      <main className="pb-8">
        {renderPage()}
      </main>

      {/* 底部导航 */}
      <nav className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200">
        <div className="max-w-md mx-auto flex justify-around py-2">
          <button
            onClick={() => setCurrentPage('home')}
            className={`flex flex-col items-center px-4 py-2 rounded-xl transition-colors ${
              currentPage === 'home' ? 'text-kid-blue bg-blue-50' : 'text-gray-500'
            }`}
          >
            <span className="text-xl">🏠</span>
            <span className="text-xs">首页</span>
          </button>
          
          <button
            onClick={() => setCurrentPage('study')}
            className={`flex flex-col items-center px-4 py-2 rounded-xl transition-colors ${
              currentPage === 'study' ? 'text-kid-green bg-green-50' : 'text-gray-500'
            }`}
          >
            <span className="text-xl">📖</span>
            <span className="text-xs">学习</span>
          </button>
          
          <button
            onClick={() => setCurrentPage('review')}
            className={`flex flex-col items-center px-4 py-2 rounded-xl transition-colors ${
              currentPage === 'review' ? 'text-kid-purple bg-purple-50' : 'text-gray-500'
            }`}
          >
            <span className="text-xl">🔄</span>
            <span className="text-xs">复习</span>
          </button>
          
          <button
            onClick={() => setCurrentPage('stats')}
            className={`flex flex-col items-center px-4 py-2 rounded-xl transition-colors ${
              currentPage === 'stats' ? 'text-kid-orange bg-orange-50' : 'text-gray-500'
            }`}
          >
            <span className="text-xl">📊</span>
            <span className="text-xs">统计</span>
          </button>
        </div>
      </nav>

      {/* 底部留白，避免内容被导航栏遮挡 */}
      <div className="h-20"></div>
    </div>
  );
}

export default App;