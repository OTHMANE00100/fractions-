
import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { GameState, GameContextType } from '../types';
import { LEVELS } from '../constants';

const GameStateContext = createContext<GameContextType | undefined>(undefined);

const defaultState: GameState = {
  unlockedLevels: LEVELS.map(l => l.id),
  levelScores: {},
  currentLevel: null,
  lastScore: null,
};

export const GameStateProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [gameState, setGameState] = useState<GameState>(() => {
    try {
      const savedState = localStorage.getItem('fractionTrainerState');
      const parsedState = savedState ? JSON.parse(savedState) : defaultState;
      // Ensure all levels are always unlocked, even if loading from an old save state
      parsedState.unlockedLevels = LEVELS.map(l => l.id);
      return parsedState;
    } catch (error) {
      console.error('Could not load game state from localStorage', error);
      return defaultState;
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem('fractionTrainerState', JSON.stringify(gameState));
    } catch (error) {
      console.error('Could not save game state to localStorage', error);
    }
  }, [gameState]);

  const updateLevelScore = (levelId: number, score: number) => {
    setGameState(prev => {
      const currentBest = prev.levelScores[levelId] || 0;
      return {
        ...prev,
        levelScores: {
          ...prev.levelScores,
          [levelId]: Math.max(currentBest, score),
        },
      };
    });
  };

  const setCurrentLevel = (levelId: number | null) => {
    setGameState(prev => ({ ...prev, currentLevel: levelId }));
  };

  const setLastScore = (score: { correct: number; total: number; timeBonus: number } | null) => {
    setGameState(prev => ({ ...prev, lastScore: score }));
  };

  const value: GameContextType = {
    ...gameState,
    updateLevelScore,
    setCurrentLevel,
    setLastScore
  };

  return <GameStateContext.Provider value={value}>{children}</GameStateContext.Provider>;
};

export const useGameState = () => {
  const context = useContext(GameStateContext);
  if (context === undefined) {
    throw new Error('useGameState must be used within a GameStateProvider');
  }
  return context;
};