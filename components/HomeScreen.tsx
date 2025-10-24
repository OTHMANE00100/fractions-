import React from 'react';
import MathSymbolBackground from './MathSymbolBackground';
import FacebookIcon from './FacebookIcon';

interface HomeScreenProps {
  onStart: () => void;
}

const HomeScreen: React.FC<HomeScreenProps> = ({ onStart }) => {
  return (
    <div className="w-full h-full flex flex-col items-center justify-center p-8 text-center relative overflow-hidden">
      <MathSymbolBackground />
      <a
        href="https://www.facebook.com/61553546210499/videos/1146787606894096"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Suivez-moi sur Facebook"
        className="group absolute top-5 left-1/2 -translate-x-1/2 flex items-center space-x-2 text-blue-600 hover:text-blue-700 transition-all transform hover:scale-105 z-20"
      >
        <FacebookIcon className="h-6 w-6 transition-colors" />
        <span className="font-semibold text-sm">Suivez-moi sur Facebook</span>
      </a>
      <div className="z-10 flex flex-col items-center">
        <h1 className="text-4xl sm:text-5xl font-display text-gray-800 drop-shadow-md mb-2">
          Fraction Trainer
        </h1>
        <p className="text-lg text-gray-600 mb-12">by ATMANE ZARKAOUI</p>
        <button
          onClick={onStart}
          className="bg-[#FFEB3B] text-gray-800 font-bold font-display text-2xl px-12 py-4 rounded-full shadow-lg hover:bg-[#FDD835] transition-transform transform hover:scale-105 active:scale-95"
        >
          Commencer l’entraînement
        </button>
      </div>
    </div>
  );
};

export default HomeScreen;