
import React from 'react';
import MathSymbolBackground from './MathSymbolBackground';

const SplashScreen: React.FC = () => {
  return (
    <div className="w-full h-full bg-[#4FC3F7] flex flex-col items-center justify-center text-white relative animate-fade-in">
      <MathSymbolBackground />
      <div className="z-10 text-center">
        <h1 className="text-5xl font-display mb-4 drop-shadow-lg">Fraction Trainer</h1>
        <p className="text-xl font-semibold">Créé par ATMANE ZARKAOUI</p>
      </div>
    </div>
  );
};

export default SplashScreen;
