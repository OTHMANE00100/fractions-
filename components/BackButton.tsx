
import React from 'react';

interface BackButtonProps {
  onClick: () => void;
  className?: string;
}

const BackIcon: React.FC = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
    </svg>
);

const BackButton: React.FC<BackButtonProps> = ({ onClick, className = '' }) => {
  return (
    <button
      onClick={onClick}
      aria-label="Retour"
      className={`absolute top-4 left-4 z-20 p-2 rounded-full text-gray-500 hover:bg-gray-200/50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-[#FFA726] transition-all ${className}`}
    >
      <BackIcon />
    </button>
  );
};

export default BackButton;
