import React, { useState, useEffect } from 'react';
import SplashScreen from './components/SplashScreen';
import HomeScreen from './components/HomeScreen';
import LevelSelectionScreen from './components/LevelSelectionScreen';
import QuizScreen from './components/QuizScreen';
import ResultsScreen from './components/ResultsScreen';
import { useGameState } from './context/GameStateContext';
import { LEVEL_COLORS } from './constants';

export type Screen = 'splash' | 'home' | 'level_select' | 'quiz' | 'results';

const App: React.FC = () => {
  const [screen, setScreen] = useState<Screen>('splash');
  const { currentLevel, setCurrentLevel, lastScore, setLastScore } = useGameState();

  useEffect(() => {
    if (screen === 'splash') {
      const timer = setTimeout(() => setScreen('home'), 2500);
      return () => clearTimeout(timer);
    }
  }, [screen]);

  const startLevel = (levelId: number) => {
    setCurrentLevel(levelId);
    setScreen('quiz');
  };

  const showResults = (score: { correct: number; total: number; timeBonus: number }) => {
    setLastScore(score);
    setScreen('results');
  };

  const navigateTo = (newScreen: Screen) => {
    setScreen(newScreen);
  };
  
  const renderScreen = () => {
    switch (screen) {
      case 'splash':
        return <SplashScreen />;
      case 'home':
        return <HomeScreen onStart={() => navigateTo('level_select')} />;
      case 'level_select':
        return <LevelSelectionScreen onSelectLevel={startLevel} onBack={() => navigateTo('home')} />;
      case 'quiz': {
        if (currentLevel === null) {
          return <LevelSelectionScreen onSelectLevel={startLevel} onBack={() => navigateTo('home')} />;
        }
        const levelColor = LEVEL_COLORS[currentLevel - 1];
        return <QuizScreen levelId={currentLevel} onQuizEnd={showResults} onBack={() => navigateTo('level_select')} levelColor={levelColor} />;
      }
      case 'results': {
        if (!lastScore || currentLevel === null) {
          return <LevelSelectionScreen onSelectLevel={startLevel} onBack={() => navigateTo('home')} />;
        }
        const levelColor = LEVEL_COLORS[currentLevel - 1];
        return (
          <ResultsScreen
            score={lastScore.correct}
            totalQuestions={lastScore.total}
            onNextLevel={() => startLevel(currentLevel! + 1)}
            onReplay={() => startLevel(currentLevel!)}
            onMenu={() => navigateTo('level_select')}
            levelColor={levelColor}
          />
        );
      }
      default:
        return <HomeScreen onStart={() => navigateTo('level_select')} />;
    }
  };

  return (
    <div className="bg-[#4FC3F7] min-h-screen text-gray-800 flex items-center justify-center p-4">
      <div className="relative w-full max-w-md h-[80vh] max-h-[700px] bg-white rounded-3xl shadow-2xl overflow-hidden">
        {renderScreen()}
      </div>
    </div>
  );
};

export default App;