import React, { useState, useEffect, useCallback } from 'react';
import { Question, Fraction } from '../types';
import { generateQuestionsForLevel } from '../services/questionGenerator';
import { TOTAL_QUESTIONS_PER_LEVEL, TIME_PER_LEVEL_SECONDS } from '../constants';
import BackButton from './BackButton';

interface QuizScreenProps {
  levelId: number;
  onQuizEnd: (score: { correct: number; total: number; timeBonus: number }) => void;
  onBack: () => void;
  levelColor: string;
}

const FractionView: React.FC<{ fraction: Fraction }> = ({ fraction }) => (
  <span className="flex flex-col items-center leading-none">
    <span>{fraction.numerator}</span>
    <span className="border-t-4 border-gray-800 w-12 my-1"></span>
    <span>{fraction.denominator}</span>
  </span>
);

const QuestionDisplay: React.FC<{ question: Question }> = ({ question }) => {
  if (question.type === 'fraction' && typeof question.questionText === 'object') {
    // Level 5: Multi-operation questions
    if ('part3' in question.questionText) {
        const { part1, op1, part2, op2, part3 } = question.questionText;
        return (
            <div className="flex items-center justify-center text-3xl md:text-4xl font-display space-x-2 md:space-x-3">
                <FractionView fraction={part1} />
                <span className="text-5xl font-bold mx-1">{op1}</span>
                <FractionView fraction={part2} />
                <span className="text-5xl font-bold mx-1">{op2}</span>
                <FractionView fraction={part3} />
            </div>
        );
    }
    // Levels 1-4: Simple fraction questions
    if ('part1' in question.questionText) {
        const { part1, operation, part2 } = question.questionText;
        return (
            <div className="flex items-center justify-center text-4xl md:text-5xl font-display space-x-4">
                <FractionView fraction={part1} />
                <span className="text-6xl font-bold">{operation}</span>
                <FractionView fraction={part2} />
            </div>
        );
    }
  }

  if (question.type === 'equation' && typeof question.questionText === 'object' && 'equation' in question.questionText) {
      return <div className="text-4xl md:text-5xl font-display">{question.questionText.equation}</div>;
  }
  
  if (question.type === 'problem' && typeof question.questionText === 'string') {
      return <div className="text-2xl md:text-3xl text-gray-700 px-4">{question.questionText}</div>;
  }

  return <div className="text-2xl">Question loading...</div>;
};


const QuizScreen: React.FC<QuizScreenProps> = ({ levelId, onQuizEnd, onBack, levelColor }) => {
  const [questions, setQuestions] = useState<Question[]>([]);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [timeLeft, setTimeLeft] = useState(TIME_PER_LEVEL_SECONDS);
  const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null);
  const [isAnswered, setIsAnswered] = useState(false);
  const [feedback, setFeedback] = useState<{ message: string; type: 'correct' | 'incorrect' } | null>(null);

  useEffect(() => {
    setQuestions(generateQuestionsForLevel(levelId, TOTAL_QUESTIONS_PER_LEVEL));
    setCurrentQuestionIndex(0);
    setScore(0);
    setTimeLeft(TIME_PER_LEVEL_SECONDS);
    setSelectedAnswer(null);
    setIsAnswered(false);
    setFeedback(null);
  }, [levelId]);

  const endQuiz = useCallback(() => {
    const timeBonus = Math.floor(timeLeft / 10);
    onQuizEnd({ correct: score, total: TOTAL_QUESTIONS_PER_LEVEL, timeBonus: timeBonus });
  }, [onQuizEnd, score, timeLeft]);

  useEffect(() => {
    if (questions.length === 0 || isAnswered) return;
    
    if (timeLeft <= 0) {
      endQuiz();
      return;
    }

    const timer = setInterval(() => {
      setTimeLeft(prev => prev - 1);
    }, 1000);

    return () => clearInterval(timer);
  }, [timeLeft, endQuiz, questions.length, isAnswered]);

  const handleAnswer = (answer: string) => {
    if (isAnswered) return;
    
    setIsAnswered(true);
    setSelectedAnswer(answer);

    const isCorrect = answer === questions[currentQuestionIndex].correctAnswer;
    if (isCorrect) {
      setScore(prev => prev + 1);
      setFeedback({ message: 'Bonne réponse !', type: 'correct' });
    } else {
      setFeedback({ message: 'Mauvaise réponse', type: 'incorrect' });
    }

    setTimeout(() => {
      setFeedback(null);
      if (currentQuestionIndex < questions.length - 1) {
        setCurrentQuestionIndex(prev => prev + 1);
        setSelectedAnswer(null);
        setIsAnswered(false);
      } else {
        endQuiz();
      }
    }, 1200);
  };

  if (questions.length === 0) {
    return <div className="flex items-center justify-center h-full">Loading questions...</div>;
  }
  
  const currentQuestion = questions[currentQuestionIndex];

  const getButtonClass = (option: string) => {
    if (!isAnswered) {
      return 'bg-white hover:bg-gray-100';
    }
    const isCorrect = option === currentQuestion.correctAnswer;
    const isSelected = option === selectedAnswer;
    
    if (isCorrect) {
      return 'bg-green-400 text-white transform scale-105';
    }
    if (isSelected && !isCorrect) {
      return 'bg-red-400 text-white';
    }
    return 'bg-gray-200 text-gray-500';
  };

  const timerWidth = (timeLeft / TIME_PER_LEVEL_SECONDS) * 100;

  return (
    <div className="w-full h-full flex flex-col p-4 relative bg-gray-50">
      <BackButton onClick={onBack} />
      
      {/* Header */}
      <div className="flex justify-between items-center mb-4">
        <div className="text-xl font-bold">
          {currentQuestionIndex + 1} / {TOTAL_QUESTIONS_PER_LEVEL}
        </div>
        <div className="text-2xl font-bold font-mono flex items-center" style={{ color: levelColor }}>
          <span role="img" aria-label="clock" className="mr-2">⏰</span> {timeLeft}
        </div>
      </div>
      
      {/* Timer Bar */}
      <div className="w-full bg-gray-200 rounded-full h-2.5 mb-4">
        <div 
          className="h-2.5 rounded-full transition-all duration-500"
          style={{ width: `${timerWidth}%`, backgroundColor: levelColor }}
        ></div>
      </div>

      {/* Question Area */}
      <div className="flex-grow flex flex-col items-center justify-center text-center mb-2">
        <QuestionDisplay question={currentQuestion} />
      </div>

      {/* Feedback Area */}
      <div className="h-10 flex items-center justify-center mb-2">
        {feedback && (
          <div
            className={`text-xl font-bold animate-fade-in ${
              feedback.type === 'correct' ? 'text-green-500' : 'text-red-500'
            }`}
          >
            {feedback.message}
          </div>
        )}
      </div>

      {/* Options */}
      <div className="grid grid-cols-1 gap-3">
        {currentQuestion.options.map((option, index) => (
          <button
            key={index}
            onClick={() => handleAnswer(option)}
            disabled={isAnswered}
            className={`w-full p-4 rounded-xl shadow-md text-xl font-bold text-gray-800 transition-all duration-300 ${getButtonClass(option)}`}
          >
            {option}
          </button>
        ))}
      </div>
    </div>
  );
};

export default QuizScreen;