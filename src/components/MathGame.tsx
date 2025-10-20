import { useState, useEffect } from 'react';
import { Plus, Minus, X } from 'lucide-react';

interface MathGameProps {
  difficulty: 'easy' | 'medium' | 'hard';
  onComplete: (score: number) => void;
}

export default function MathGame({ difficulty, onComplete }: MathGameProps) {
  const [num1, setNum1] = useState(0);
  const [num2, setNum2] = useState(0);
  const [operator, setOperator] = useState<'+' | '-' | '*'>('+');
  const [userAnswer, setUserAnswer] = useState('');
  const [correctAnswers, setCorrectAnswers] = useState(0);
  const [totalQuestions, setTotalQuestions] = useState(0);
  const [feedback, setFeedback] = useState<'correct' | 'incorrect' | null>(null);

  const questionsNeeded = difficulty === 'easy' ? 3 : difficulty === 'medium' ? 5 : 7;

  useEffect(() => {
    generateQuestion();
  }, [difficulty]);

  const generateQuestion = () => {
    let n1, n2, op: '+' | '-' | '*';

    if (difficulty === 'easy') {
      n1 = Math.floor(Math.random() * 10) + 1;
      n2 = Math.floor(Math.random() * 10) + 1;
      op = Math.random() > 0.5 ? '+' : '-';
      if (op === '-' && n2 > n1) [n1, n2] = [n2, n1];
    } else if (difficulty === 'medium') {
      n1 = Math.floor(Math.random() * 20) + 1;
      n2 = Math.floor(Math.random() * 20) + 1;
      const ops: ('+' | '-' | '*')[] = ['+', '-', '*'];
      op = ops[Math.floor(Math.random() * ops.length)];
      if (op === '-' && n2 > n1) [n1, n2] = [n2, n1];
      if (op === '*') {
        n1 = Math.floor(Math.random() * 10) + 1;
        n2 = Math.floor(Math.random() * 10) + 1;
      }
    } else {
      n1 = Math.floor(Math.random() * 50) + 1;
      n2 = Math.floor(Math.random() * 50) + 1;
      const ops: ('+' | '-' | '*')[] = ['+', '-', '*'];
      op = ops[Math.floor(Math.random() * ops.length)];
      if (op === '-' && n2 > n1) [n1, n2] = [n2, n1];
      if (op === '*') {
        n1 = Math.floor(Math.random() * 12) + 1;
        n2 = Math.floor(Math.random() * 12) + 1;
      }
    }

    setNum1(n1);
    setNum2(n2);
    setOperator(op);
    setUserAnswer('');
    setFeedback(null);
  };

  const getCorrectAnswer = () => {
    switch (operator) {
      case '+': return num1 + num2;
      case '-': return num1 - num2;
      case '*': return num1 * num2;
    }
  };

  const handleSubmit = () => {
    const correct = parseInt(userAnswer) === getCorrectAnswer();
    setFeedback(correct ? 'correct' : 'incorrect');
    
    const newTotal = totalQuestions + 1;
    const newCorrect = correct ? correctAnswers + 1 : correctAnswers;
    
    setTotalQuestions(newTotal);
    setCorrectAnswers(newCorrect);

    setTimeout(() => {
      if (newTotal >= questionsNeeded) {
        const score = Math.round((newCorrect / newTotal) * 100);
        onComplete(score);
      } else {
        generateQuestion();
      }
    }, 1000);
  };

  const getOperatorIcon = () => {
    switch (operator) {
      case '+': return <Plus className="w-12 h-12" />;
      case '-': return <Minus className="w-12 h-12" />;
      case '*': return <X className="w-12 h-12" />;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-accent-100 to-primary-100 p-4 flex flex-col items-center justify-center">
      <div className="max-w-md w-full bg-white rounded-3xl shadow-2xl p-8">
        <div className="text-center mb-8">
          <h2 className="text-3xl font-bold text-gray-800 mb-2">Math Challenge</h2>
          <div className="text-lg text-gray-600">
            Question {totalQuestions + 1} of {questionsNeeded}
          </div>
          <div className="mt-2 text-sm font-semibold text-gray-700">
            Correct: {correctAnswers}/{totalQuestions}
          </div>
        </div>

        <div className="mb-8">
          <div className="flex items-center justify-center gap-6 mb-6">
            <div className="text-6xl font-bold text-primary-600">{num1}</div>
            <div className="text-secondary-600">{getOperatorIcon()}</div>
            <div className="text-6xl font-bold text-primary-600">{num2}</div>
            <div className="text-6xl font-bold text-gray-400">=</div>
          </div>

          <input
            type="number"
            value={userAnswer}
            onChange={(e) => setUserAnswer(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && userAnswer && handleSubmit()}
            placeholder="?"
            className="w-full text-5xl font-bold text-center border-4 border-secondary-300 rounded-2xl p-4 focus:outline-none focus:border-secondary-500 transition-colors"
            autoFocus
          />
        </div>

        {feedback && (
          <div className={`text-center text-xl font-bold mb-4 ${
            feedback === 'correct' ? 'text-green-600' : 'text-red-600'
          }`}>
            {feedback === 'correct' ? '✓ Correct!' : '✗ Try the next one!'}
          </div>
        )}

        <button
          onClick={handleSubmit}
          disabled={!userAnswer || feedback !== null}
          className="w-full bg-gradient-to-r from-primary-500 to-secondary-500 text-white text-xl font-bold py-4 px-8 rounded-2xl hover:shadow-lg transform hover:scale-105 transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none"
        >
          Submit Answer
        </button>
      </div>
    </div>
  );
}
