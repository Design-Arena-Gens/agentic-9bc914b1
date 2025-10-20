import { useState, useEffect } from 'react';
import { Circle, Square, Triangle, Star } from 'lucide-react';

interface PatternGameProps {
  difficulty: 'easy' | 'medium' | 'hard';
  onComplete: (score: number) => void;
}

const shapes = [
  { name: 'circle', icon: Circle, color: 'bg-primary-500' },
  { name: 'square', icon: Square, color: 'bg-secondary-500' },
  { name: 'triangle', icon: Triangle, color: 'bg-accent-500' },
  { name: 'star', icon: Star, color: 'bg-pink-500' },
];

export default function PatternGame({ difficulty, onComplete }: PatternGameProps) {
  const [pattern, setPattern] = useState<number[]>([]);
  const [userPattern, setUserPattern] = useState<number[]>([]);
  const [isShowingPattern, setIsShowingPattern] = useState(false);
  const [currentStep, setCurrentStep] = useState(0);
  const [round] = useState(1);
  const [highlightedIndex, setHighlightedIndex] = useState<number | null>(null);

  const patternLength = difficulty === 'easy' ? 3 : difficulty === 'medium' ? 5 : 7;

  useEffect(() => {
    startNewRound();
  }, []);

  const startNewRound = () => {
    const newPattern = Array.from({ length: patternLength }, () => 
      Math.floor(Math.random() * shapes.length)
    );
    setPattern(newPattern);
    setUserPattern([]);
    setCurrentStep(0);
    showPattern(newPattern);
  };

  const showPattern = async (patternToShow: number[]) => {
    setIsShowingPattern(true);
    
    for (let i = 0; i < patternToShow.length; i++) {
      await new Promise(resolve => setTimeout(resolve, 800));
      setHighlightedIndex(patternToShow[i]);
      await new Promise(resolve => setTimeout(resolve, 600));
      setHighlightedIndex(null);
    }
    
    setIsShowingPattern(false);
  };

  const handleShapeClick = (shapeIndex: number) => {
    if (isShowingPattern) return;

    const newUserPattern = [...userPattern, shapeIndex];
    setUserPattern(newUserPattern);

    if (shapeIndex !== pattern[currentStep]) {
      setTimeout(() => {
        alert('Oops! Try again!');
        startNewRound();
      }, 500);
      return;
    }

    if (newUserPattern.length === pattern.length) {
      const score = Math.min(100, 50 + round * 10);
      setTimeout(() => onComplete(score), 500);
    } else {
      setCurrentStep(currentStep + 1);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-secondary-100 to-accent-100 p-4 flex flex-col items-center justify-center">
      <div className="max-w-md w-full">
        <div className="text-center mb-8">
          <h2 className="text-3xl font-bold text-gray-800 mb-2">Pattern Recognition</h2>
          <p className="text-lg text-gray-600 mb-4">
            {isShowingPattern ? 'Watch the pattern!' : 'Repeat the pattern!'}
          </p>
          <div className="text-xl font-semibold text-gray-700">
            Progress: {userPattern.length}/{pattern.length}
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4 max-w-sm mx-auto">
          {shapes.map((shape, index) => {
            const Icon = shape.icon;
            const isHighlighted = highlightedIndex === index;
            
            return (
              <button
                key={shape.name}
                onClick={() => handleShapeClick(index)}
                disabled={isShowingPattern}
                className={`aspect-square rounded-3xl ${shape.color} text-white p-8 transition-all duration-200 transform ${
                  isHighlighted ? 'scale-110 shadow-2xl' : 'hover:scale-105'
                } ${isShowingPattern ? 'cursor-not-allowed opacity-70' : ''}`}
              >
                <Icon className="w-full h-full" />
              </button>
            );
          })}
        </div>

        {!isShowingPattern && (
          <div className="mt-8 text-center">
            <button
              onClick={() => showPattern(pattern)}
              className="bg-gray-700 text-white px-6 py-3 rounded-xl font-semibold hover:bg-gray-800 transition-colors"
            >
              Show Pattern Again
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
