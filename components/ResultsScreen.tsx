
import React, { useEffect } from 'react';
import { useGameState } from '../context/GameStateContext';
import { LEVELS, LEVEL_COLORS } from '../constants';

interface ResultsScreenProps {
  score: number;
  totalQuestions: number;
  onNextLevel: () => void;
  onReplay: () => void;
  onMenu: () => void;
  levelColor: string;
}

const StarIcon: React.FC<{ delay: string }> = ({ delay }) => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-16 w-16 text-[#FFEB3B] transition-transform duration-500 transform scale-0 animate-pop-in" style={{ animationDelay: delay }} viewBox="0 0 20 20" fill="currentColor">
      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
    </svg>
);

const ResultsScreen: React.FC<ResultsScreenProps> = ({ score, totalQuestions, onNextLevel, onReplay, onMenu, levelColor }) => {
  const { currentLevel, updateLevelScore } = useGameState();
  const percentage = (score / totalQuestions) * 100;
  const passed = percentage >= 50;
  
  let stars = 0;
  if (percentage === 100) stars = 3;
  else if (percentage >= 70) stars = 2;
  else if (passed) stars = 1;

  useEffect(() => {
    if(currentLevel === null) return;
    updateLevelScore(currentLevel, score);
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [currentLevel, score]);
  
  const levelIsLast = currentLevel === LEVELS.length;
  const isYellowBg = levelColor === LEVEL_COLORS[2]; // Level 3 is yellow
  const buttonTextColor = isYellowBg ? 'text-gray-800' : 'text-white';

  return (
    <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center bg-gray-50">
      {passed ? (
        <>
          <h1 className="text-4xl font-display mb-4" style={{ color: levelColor }}>Félicitations !</h1>
          <div className="flex justify-center my-4">
            {stars >= 1 && <StarIcon delay="100ms" />}
            {stars >= 2 && <StarIcon delay="300ms" />}
            {stars >= 3 && <StarIcon delay="500ms" />}
          </div>
          <p className="text-2xl font-bold text-gray-700">Votre score : {score} / {totalQuestions}</p>
          <div className="mt-8 space-y-4 w-full max-w-xs">
            {!levelIsLast && (
              <button onClick={onNextLevel} className="w-full bg-[#FFA726] text-white font-bold font-display text-xl px-8 py-3 rounded-full shadow-lg hover:bg-orange-500 transition-transform transform hover:scale-105 active:scale-95">
                Niveau suivant
              </button>
            )}
            <button
              onClick={onReplay}
              style={{ backgroundColor: levelColor }}
              className={`w-full ${buttonTextColor} font-bold font-display text-xl px-8 py-3 rounded-full shadow-lg hover:brightness-105 transition-transform transform hover:scale-105 active:scale-95`}>
              Rejouer
            </button>
            <button onClick={onMenu} className="w-full bg-gray-200 text-gray-700 font-bold font-display text-xl px-8 py-3 rounded-full shadow-lg hover:bg-gray-300 transition-transform transform hover:scale-105 active:scale-95">
              Menu principal
            </button>
          </div>
        </>
      ) : (
        <>
          <h1 className="text-4xl font-display text-red-500 mb-4">Essaie encore !</h1>
          <p className="text-xl text-gray-600 mb-8">Tu vas y arriver 💪</p>
          <p className="text-2xl font-bold text-gray-700 mb-8">Votre score : {score} / {totalQuestions}</p>
          <div className="mt-8 space-y-4 w-full max-w-xs">
            <button
              onClick={onReplay}
              style={{ backgroundColor: levelColor }}
              className={`w-full ${buttonTextColor} font-bold font-display text-xl px-8 py-3 rounded-full shadow-lg hover:brightness-105 transition-transform transform hover:scale-105 active:scale-95`}>
              Rejouer
            </button>
            <button onClick={onMenu} className="w-full bg-gray-200 text-gray-700 font-bold font-display text-xl px-8 py-3 rounded-full shadow-lg hover:bg-gray-300 transition-transform transform hover:scale-105 active:scale-95">
              Menu principal
            </button>
          </div>
        </>
      )}
    </div>
  );
};

export default ResultsScreen;