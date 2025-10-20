import { useEffect } from 'react';
import { Trophy, Star, Sparkles, PartyPopper } from 'lucide-react';

interface CelebrationScreenProps {
  score: number;
  onContinue: () => void;
}

export default function CelebrationScreen({ score, onContinue }: CelebrationScreenProps) {
  useEffect(() => {
    const timer = setTimeout(() => {
      onContinue();
    }, 3000);
    
    return () => clearTimeout(timer);
  }, [onContinue]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-accent-200 via-primary-200 to-secondary-200 flex items-center justify-center p-4 relative overflow-hidden">
      <div className="absolute inset-0 overflow-hidden">
        {[...Array(20)].map((_, i) => (
          <div
            key={i}
            className="absolute animate-bounce"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 2}s`,
              animationDuration: `${2 + Math.random() * 2}s`,
            }}
          >
            <Star className="w-6 h-6 text-accent-500 fill-accent-500" />
          </div>
        ))}
      </div>

      <div className="max-w-md w-full bg-white rounded-3xl shadow-2xl p-8 text-center relative z-10 animate-scale-in">
        <div className="mb-6">
          <div className="inline-flex items-center justify-center w-32 h-32 bg-gradient-to-br from-accent-400 to-primary-500 rounded-full mb-4 animate-bounce">
            <Trophy className="w-16 h-16 text-white" />
          </div>
          
          <h1 className="text-4xl font-bold text-gray-800 mb-2">
            Amazing Job! 🎉
          </h1>
          
          <p className="text-2xl text-gray-600 mb-4">
            You scored {score} points!
          </p>
        </div>

        <div className="mb-6 flex justify-center gap-4">
          <div className="flex items-center gap-2 bg-accent-100 px-4 py-2 rounded-full">
            <Sparkles className="w-5 h-5 text-accent-600" />
            <span className="font-semibold text-accent-800">Great Work!</span>
          </div>
          <div className="flex items-center gap-2 bg-primary-100 px-4 py-2 rounded-full">
            <PartyPopper className="w-5 h-5 text-primary-600" />
            <span className="font-semibold text-primary-800">You Did It!</span>
          </div>
        </div>

        <div className="text-xl font-bold text-gray-700 mb-4">
          Your apps are now unlocked! 🔓
        </div>

        <button
          onClick={onContinue}
          className="w-full bg-gradient-to-r from-primary-500 to-secondary-500 text-white text-xl font-bold py-4 px-8 rounded-2xl hover:shadow-lg transform hover:scale-105 transition-all duration-200"
        >
          Continue
        </button>

        <div className="mt-4 text-sm text-gray-500">
          Redirecting automatically...
        </div>
      </div>

      <style>{`
        @keyframes scale-in {
          from {
            transform: scale(0.5);
            opacity: 0;
          }
          to {
            transform: scale(1);
            opacity: 1;
          }
        }
        .animate-scale-in {
          animation: scale-in 0.5s ease-out;
        }
      `}</style>
    </div>
  );
}
