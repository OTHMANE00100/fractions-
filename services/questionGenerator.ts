import { Question, Fraction, Operation } from '../types';

// --- Helper Functions ---

const gcd = (a: number, b: number): number => (b === 0 ? a : gcd(b, a % b));

const simplify = (fraction: Fraction): Fraction => {
  if (fraction.denominator === 0) {
    // This case should be avoided by the generator logic, but as a safeguard:
    return { numerator: fraction.numerator, denominator: 0 };
  }
  const commonDivisor = gcd(Math.abs(fraction.numerator), Math.abs(fraction.denominator));
  const denSign = fraction.denominator < 0 ? -1 : 1;
  return {
    numerator: (fraction.numerator / commonDivisor) * denSign,
    denominator: (fraction.denominator / commonDivisor) * denSign,
  };
};

const formatFraction = (f: Fraction): string => 
  f.denominator === 1 ? `${f.numerator}` : `${f.numerator}/${f.denominator}`;

const createRandomFraction = (maxNum = 10, maxDen = 10): Fraction => {
  let den = Math.floor(Math.random() * (maxDen - 1)) + 2;
  let num = Math.floor(Math.random() * (maxNum - 1)) + 1;
  return simplify({ numerator: num, denominator: den });
};

const performOperation = (f1: Fraction, op: Operation, f2: Fraction): Fraction => {
  let result: Fraction;
  switch (op) {
    case '+':
      result = { numerator: f1.numerator * f2.denominator + f2.numerator * f1.denominator, denominator: f1.denominator * f2.denominator };
      break;
    case '-':
      result = { numerator: f1.numerator * f2.denominator - f2.numerator * f1.denominator, denominator: f1.denominator * f2.denominator };
      break;
    case '×':
      result = { numerator: f1.numerator * f2.numerator, denominator: f1.denominator * f2.denominator };
      break;
    case '÷':
      // Avoid division by zero fraction
      if (f2.numerator === 0) return { numerator: 1, denominator: 1 };
      result = { numerator: f1.numerator * f2.denominator, denominator: f1.denominator * f2.numerator };
      break;
  }
  return simplify(result);
};


// --- Question Generation Logic ---

const generateMultiOperationQuestion = (id: number): Question => {
  const f1 = createRandomFraction(8, 8);
  const f2 = createRandomFraction(8, 8);
  const f3 = createRandomFraction(8, 8);

  const operations: Operation[] = ['+', '-', '×', '÷'];
  let op1_idx = Math.floor(Math.random() * 4);
  let op2_idx = Math.floor(Math.random() * 4);
  // Ensure operations are different to make it more interesting
  while (op1_idx === op2_idx) {
    op2_idx = Math.floor(Math.random() * 4);
  }
  const op1 = operations[op1_idx];
  const op2 = operations[op2_idx];
  
  const op1_precedence = (op1 === '×' || op1 === '÷') ? 1 : 0;
  const op2_precedence = (op2 === '×' || op2 === '÷') ? 1 : 0;

  let result: Fraction;
  let distractor_no_pemdas: Fraction;

  // Calculate with PEMDAS (Order of Operations)
  if (op1_precedence < op2_precedence) {
    // e.g., f1 + f2 * f3
    const temp_res = performOperation(f2, op2, f3);
    result = performOperation(f1, op1, temp_res);
  } else {
    // e.g., f1 * f2 + f3 (or f1+f2-f3)
    const temp_res = performOperation(f1, op1, f2);
    result = performOperation(temp_res, op2, f3);
  }

  // Calculate distractor by ignoring PEMDAS (common mistake)
  const temp_res_no_pemdas = performOperation(f1, op1, f2);
  distractor_no_pemdas = performOperation(temp_res_no_pemdas, op2, f3);

  // Regenerate if result is invalid or a division by zero occurred
  if (result.denominator === 0 || (op2 === '÷' && f2.numerator === 0) || (op1 === '÷' && f2.numerator === 0 && op2_precedence > op1_precedence)) {
      return generateMultiOperationQuestion(id);
  }
  
  const correctAnswer = formatFraction(result);
  const distractors = new Set<string>();
  
  // Add the PEMDAS-error distractor
  distractors.add(formatFraction(distractor_no_pemdas));
  
  // other distractors
  distractors.add(formatFraction(performOperation(f1, op2, f2))); // mix up operations
  distractors.add(formatFraction(simplify({numerator: result.numerator + 1, denominator: result.denominator})));

  distractors.delete(correctAnswer);

  while (distractors.size < 5) {
      const randomFrac = formatFraction(createRandomFraction(30, 30));
      if (randomFrac !== correctAnswer) {
          distractors.add(randomFrac);
      }
  }

  const finalDistractors = Array.from(distractors).sort(() => Math.random() - 0.5).slice(0, 2);
  const finalOptions = [correctAnswer, ...finalDistractors].sort(() => Math.random() - 0.5);

  return {
    id,
    type: 'fraction',
    questionText: { part1: f1, op1, part2: f2, op2, part3: f3 },
    options: finalOptions,
    correctAnswer,
  };
};

const generateFractionQuestion = (level: number, id: number): Question => {
  // Level 5 has its own complex generator
  if (level === 5) {
    return generateMultiOperationQuestion(id);
  }

  const operations: Operation[] = ['+', '-', '×', '÷'];
  const operation = operations[level - 1]; // For levels 1-4

  let f1 = createRandomFraction();
  let f2 = createRandomFraction();
  
  let result: Fraction;
  if (operation === '-') {
      // Ensure result is positive for subtraction questions
      if ((f1.numerator / f1.denominator) < (f2.numerator / f2.denominator)) {
        [f1, f2] = [f2, f1];
      }
  }
  result = performOperation(f1, operation, f2);
  
  // Avoid zero or invalid answers, regenerate if necessary
  if (result.numerator === 0 || result.denominator === 0) return generateFractionQuestion(level, id); 

  const correctAnswer = formatFraction(result);
  const distractors = new Set<string>();

  // Add distractors based on common mistakes for each operation
  switch (operation) {
    case '+':
      // Mistake: Add numerators and denominators separately
      distractors.add(formatFraction(simplify({ numerator: f1.numerator + f2.numerator, denominator: f1.denominator + f2.denominator })));
      // Mistake: Multiply instead of add
      distractors.add(formatFraction(performOperation(f1, '×', f2)));
      break;
    case '-':
      // Mistake: Subtract numerators and denominators separately
      if (f1.denominator !== f2.denominator) {
        distractors.add(formatFraction({ numerator: Math.abs(f1.numerator - f2.numerator), denominator: Math.abs(f1.denominator - f2.denominator) }));
      }
      // Mistake: Add instead of subtract
      distractors.add(formatFraction(performOperation(f1, '+', f2)));
      break;
    case '×':
      // Mistake: Cross-multiply (like division)
      distractors.add(formatFraction(performOperation(f1, '÷', f2)));
      // Mistake: Add instead of multiply
      distractors.add(formatFraction(performOperation(f1, '+', f2)));
      break;
    case '÷':
      // Mistake: Multiply straight across (forgetting to invert)
      distractors.add(formatFraction(performOperation(f1, '×', f2)));
      // Mistake: Invert the first fraction instead of the second
      if (f1.numerator !== 0 && f1.numerator * f2.denominator !== 0) {
        distractors.add(formatFraction(simplify({ numerator: f1.denominator * f2.numerator, denominator: f1.numerator * f2.denominator })));
      }
      break;
  }

  // Generic distractors
  if (result.numerator !== 0) {
    distractors.add(formatFraction({ numerator: result.denominator, denominator: result.numerator }));
  }
  distractors.add(formatFraction(simplify({ numerator: result.numerator + 1, denominator: result.denominator })));
  
  // Ensure distractors are not the same as the correct answer
  distractors.delete(correctAnswer);
  
  // Fill with random distractors if not enough
  while (distractors.size < 5) {
      const randomFrac = formatFraction(createRandomFraction(20, 20));
      if (randomFrac !== correctAnswer) {
          distractors.add(randomFrac);
      }
  }
  
  // Create final options list
  const finalDistractors = Array.from(distractors).sort(() => Math.random() - 0.5).slice(0, 2);
  const finalOptions = [correctAnswer, ...finalDistractors].sort(() => Math.random() - 0.5);

  return {
    id,
    type: 'fraction',
    questionText: { part1: f1, operation, part2: f2 },
    options: finalOptions,
    correctAnswer,
  };
};

const generateEquationQuestion = (id: number): Question => {
  const a = Math.floor(Math.random() * 8) + 2; // Coeff of x
  let x = 0;
  while(x === 0) { // Ensure solution is not zero
    x = Math.floor(Math.random() * 10) - 5; 
  }
  const b = Math.floor(Math.random() * 20) - 10;
  const c = a * x + b;

  const equation = `${a}x ${b >= 0 ? '+' : '-'} ${Math.abs(b)} = ${c}`;
  const correctAnswer = `${x}`;
  const distractors = new Set<string>();
  
  // Distractors
  distractors.add(`${-x}`); // Sign error
  distractors.add(`${x + 1}`); // Off by one
  distractors.add(`${x - 1}`); // Off by one
  // Calculation error: (c+b)/a instead of (c-b)/a
  if (a !== 0) {
    distractors.add(`${Math.round((c + b) / a)}`);
  }

  // Ensure distractors are not the same as the correct answer
  distractors.delete(correctAnswer);

  // Fill up with random distractors
  while (distractors.size < 5) {
      const randomAnswer = `${x + Math.floor(Math.random() * 5) - 2}`;
      if (randomAnswer !== correctAnswer) {
          distractors.add(randomAnswer);
      }
  }

  const finalDistractors = Array.from(distractors).sort(() => Math.random() - 0.5).slice(0, 2);
  const finalOptions = [correctAnswer, ...finalDistractors].sort(() => Math.random() - 0.5);

  return {
    id,
    type: 'equation',
    questionText: { equation },
    options: finalOptions,
    correctAnswer,
  };
};

const generateProblemQuestion = (id: number): Question => {
    const problems = [
        () => {
            const items = Math.floor(Math.random() * 5) + 3;
            const price = Math.floor(Math.random() * 8) + 2;
            const extra = Math.floor(Math.random() * 5) + 1;
            const total = items * price + extra;
            const text = `J'ai acheté ${items} croissants et un jus à ${extra}€. J'ai payé ${total}€. Combien coûte un croissant ?`;
            return { text, answer: price };
        },
        () => {
            const start = Math.floor(Math.random() * 10) + 5;
            const perHour = Math.floor(Math.random() * 5) + 2;
            const hours = Math.floor(Math.random() * 4) + 2;
            const total = start + perHour * hours;
            const text = `La location d'un vélo coûte ${start}€, plus ${perHour}€ par heure. Quel est le prix total pour ${hours} heures ?`;
            return { text, answer: total };
        }
    ];

    const generator = problems[Math.floor(Math.random() * problems.length)];
    const problem = generator();
    const correctAnswer = `${problem.answer}`;
    const distractors = new Set<string>();

    distractors.add(`${problem.answer + 1}`);
    distractors.add(`${problem.answer - 1}`);
    distractors.add(`${problem.answer + 2}`);
    
    // Ensure distractors are not the same as the correct answer
    distractors.delete(correctAnswer);

    const finalDistractors = Array.from(distractors).sort(() => Math.random() - 0.5).slice(0, 2);
    const finalOptions = [correctAnswer, ...finalDistractors].sort(() => Math.random() - 0.5);

    return {
        id,
        type: 'problem',
        questionText: problem.text,
        options: finalOptions,
        correctAnswer,
    };
};

export const generateQuestionsForLevel = (levelId: number, count: number): Question[] => {
  const questions: Question[] = [];
  for (let i = 0; i < count; i++) {
    if (levelId <= 5) {
      questions.push(generateFractionQuestion(levelId, i));
    } else if (levelId === 6) {
      questions.push(generateEquationQuestion(i));
    } else if (levelId === 7) {
      questions.push(generateProblemQuestion(i));
    }
  }
  return questions;
};
