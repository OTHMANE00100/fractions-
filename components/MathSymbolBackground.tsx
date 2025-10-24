
import React from 'react';

const MathSymbolBackground: React.FC = () => {
  const symbols = ['+', '−', '×', '÷', '1/2', '3/4', 'x', '=', '∫', '√', 'π', 'Σ'];

  return (
    <div className="absolute inset-0 overflow-hidden" aria-hidden="true">
      <div className="absolute inset-0 flex flex-wrap gap-8 opacity-10 p-4">
        {Array.from({ length: 50 }).map((_, i) => {
          const symbol = symbols[i % symbols.length];
          const size = Math.random() * 2 + 1; // 1rem to 3rem
          const top = Math.random() * 100;
          const left = Math.random() * 100;
          const rotation = Math.random() * 360;
          
          return (
            <span
              key={i}
              className="text-[#4FC3F7] font-display"
              style={{
                position: 'absolute',
                top: `${top}%`,
                left: `${left}%`,
                fontSize: `${size}rem`,
                transform: `rotate(${rotation}deg) translate(-50%, -50%)`,
                userSelect: 'none'
              }}
            >
              {symbol}
            </span>
          );
        })}
      </div>
    </div>
  );
};

export default MathSymbolBackground;
