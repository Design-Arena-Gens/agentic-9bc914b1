import { Brain, Zap, Calculator } from 'lucide-react';
import { Game } from '@/types';

interface GameSelectionProps {
  onSelectGame: (game: Game) => void;
}

const games: Game[] = [
  {
    id: 'memory',
    name: 'Memory Match',
    type: 'memory',
    difficulty: 'easy',
    description: 'Find matching pairs of cards!',
    icon: 'brain',
  },
  {
    id: 'pattern',
    name: 'Pattern Game',
    type: 'pattern',
    difficulty: 'medium',
    description: 'Remember and repeat the pattern!',
    icon: 'zap',
  },
  {
    id: 'math',
    name: 'Math Challenge',
    type: 'math',
    difficulty: 'easy',
    description: 'Solve fun math problems!',
    icon: 'calculator',
  },
];

export default function GameSelection({ onSelectGame }: GameSelectionProps) {
  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'brain': return Brain;
      case 'zap': return Zap;
      case 'calculator': return Calculator;
      default: return Brain;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary-100 via-secondary-100 to-accent-100 p-4 flex flex-col items-center justify-center">
      <div className="max-w-4xl w-full">
        <div className="text-center mb-8">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-800 mb-4">
            Choose Your Game! 🎮
          </h1>
          <p className="text-xl text-gray-600">
            Complete a game to unlock your apps
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {games.map((game) => {
            const Icon = getIcon(game.icon);
            return (
              <button
                key={game.id}
                onClick={() => onSelectGame(game)}
                className="bg-white rounded-3xl p-8 shadow-xl hover:shadow-2xl transform hover:scale-105 transition-all duration-300 text-center group"
              >
                <div className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-br from-primary-400 to-secondary-400 rounded-full mb-4 group-hover:scale-110 transition-transform">
                  <Icon className="w-10 h-10 text-white" />
                </div>
                
                <h3 className="text-2xl font-bold text-gray-800 mb-2">
                  {game.name}
                </h3>
                
                <p className="text-gray-600 mb-4">
                  {game.description}
                </p>
                
                <div className="inline-block px-4 py-2 bg-accent-200 rounded-full text-sm font-semibold text-accent-800">
                  {game.difficulty.charAt(0).toUpperCase() + game.difficulty.slice(1)}
                </div>
              </button>
            );
          })}
        </div>

        <div className="mt-8 text-center">
          <div className="inline-flex items-center gap-2 bg-white rounded-full px-6 py-3 shadow-lg">
            <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse" />
            <span className="text-gray-700 font-semibold">Pick any game to start!</span>
          </div>
        </div>
      </div>
    </div>
  );
}
