export type Operation = '+' | '-' | '×' | '÷';

export interface Fraction {
  numerator: number;
  denominator: number;
}

export interface Question {
  id: number;
  type: 'fraction' | 'equation' | 'problem';
  questionText:
    | string
    | { part1: Fraction; operation: Operation; part2: Fraction }
    | { part1: Fraction; op1: Operation; part2: Fraction; op2: Operation; part3: Fraction }
    | { equation: string };
  options: string[];
  correctAnswer: string;
}

export interface Level {
    id: number;
    title: string;
    description: string;
}

export interface GameState {
    unlockedLevels: number[];
    levelScores: { [key: number]: number };
    currentLevel: number | null;
    lastScore: { correct: number; total: number; timeBonus: number } | null;
}
  
export interface GameContextType extends GameState {
    updateLevelScore: (levelId: number, score: number) => void;
    setCurrentLevel: (levelId: number | null) => void;
    setLastScore: (score: { correct: number; total: number; timeBonus: number } | null) => void;
}
