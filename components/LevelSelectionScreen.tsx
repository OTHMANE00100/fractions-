
import React from 'react';
import { useGameState } from '../context/GameStateContext';
import { LEVELS, TOTAL_QUESTIONS_PER_LEVEL, LEVEL_COLORS } from '../constants';
import BackButton from './BackButton';

interface LevelSelectionScreenProps {
  onSelectLevel: (levelId: number) => void;
  onBack: () => void;
}

const StarIcon: React.FC<{ filled: boolean; filledClassName?: string; emptyClassName?: string; }> = ({ filled, filledClassName = 'text-[#FFEB3B]', emptyClassName = 'text-gray-300' }) => (
  <svg xmlns="http://www.w3.org/2000/svg" className={`h-5 w-5 ${filled ? filledClassName : emptyClassName}`} viewBox="0 0 20 20" fill="currentColor">
    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
  </svg>
);


const LevelSelectionScreen: React.FC<LevelSelectionScreenProps> = ({ onSelectLevel, onBack }) => {
  const { levelScores } = useGameState();

  const getStars = (score: number | undefined) => {
    if (score === undefined) return 0;
    const percentage = (score / TOTAL_QUESTIONS_PER_LEVEL) * 100;
    if (percentage === 100) return 3;
    if (percentage >= 70) return 2;
    if (percentage >= 50) return 1;
    return 0;
  };

  return (
    <div className="w-full h-full flex flex-col p-4 relative">
      <BackButton onClick={onBack} />
      <h1 className="text-4xl font-display text-center text-gray-800 mb-4">Choisis un niveau</h1>
      <div className="flex-grow overflow-y-auto space-y-3 pr-2">
        {LEVELS.map(level => {
          const score = levelScores[level.id];
          const stars = getStars(score);

          const isYellowBg = level.id === 3;
          const isColoredBg = !isYellowBg;

          return (
            <button
              key={level.id}
              onClick={() => onSelectLevel(level.id)}
              style={{ backgroundColor: LEVEL_COLORS[level.id - 1] }}
              className={`w-full p-4 rounded-xl shadow-md flex items-center justify-between transition-all duration-200 transform hover:brightness-105 active:scale-[0.98]`}
            >
              <div className="text-left">
                <h2 className={`font-display text-xl ${isYellowBg ? 'text-gray-800' : 'text-white'}`}>{level.title}</h2>
                <p className={`text-sm ${isYellowBg ? 'text-gray-600' : 'text-gray-100'}`}>{level.description}</p>
              </div>
              <div className="flex items-center">
                  <div className="flex">
                      {[1, 2, 3].map(i => <StarIcon 
                          key={i} 
                          filled={i <= stars} 
                          filledClassName={isYellowBg ? 'text-orange-400' : 'text-[#FFEB3B]'}
                          emptyClassName={isColoredBg ? 'text-white opacity-60' : 'text-gray-300'}
                      />)}
                  </div>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
};

export default LevelSelectionScreen;