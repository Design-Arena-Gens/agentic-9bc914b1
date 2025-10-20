import { useState, useEffect } from 'react';
import { Smile, Frown, Heart, Star, Sun, Moon, Cloud, Zap } from 'lucide-react';

interface MemoryGameProps {
  difficulty: 'easy' | 'medium' | 'hard';
  onComplete: (score: number) => void;
}

const icons = [Smile, Frown, Heart, Star, Sun, Moon, Cloud, Zap];

interface Card {
  id: number;
  icon: typeof Smile;
  isFlipped: boolean;
  isMatched: boolean;
}

export default function MemoryGame({ difficulty, onComplete }: MemoryGameProps) {
  const [cards, setCards] = useState<Card[]>([]);
  const [flippedCards, setFlippedCards] = useState<number[]>([]);
  const [moves, setMoves] = useState(0);
  const [matches, setMatches] = useState(0);

  const gridSize = difficulty === 'easy' ? 4 : difficulty === 'medium' ? 6 : 8;
  const totalPairs = gridSize / 2;

  useEffect(() => {
    initializeGame();
  }, [difficulty]);

  const initializeGame = () => {
    const selectedIcons = icons.slice(0, totalPairs);
    const cardPairs = [...selectedIcons, ...selectedIcons];
    const shuffled = cardPairs
      .map((icon, index) => ({
        id: index,
        icon,
        isFlipped: false,
        isMatched: false,
      }))
      .sort(() => Math.random() - 0.5);
    
    setCards(shuffled);
    setFlippedCards([]);
    setMoves(0);
    setMatches(0);
  };

  const handleCardClick = (cardId: number) => {
    if (flippedCards.length === 2 || cards[cardId].isFlipped || cards[cardId].isMatched) {
      return;
    }

    const newCards = [...cards];
    newCards[cardId].isFlipped = true;
    setCards(newCards);

    const newFlippedCards = [...flippedCards, cardId];
    setFlippedCards(newFlippedCards);

    if (newFlippedCards.length === 2) {
      setMoves(moves + 1);
      const [first, second] = newFlippedCards;
      
      if (cards[first].icon === cards[second].icon) {
        setTimeout(() => {
          const updatedCards = [...cards];
          updatedCards[first].isMatched = true;
          updatedCards[second].isMatched = true;
          setCards(updatedCards);
          setFlippedCards([]);
          
          const newMatches = matches + 1;
          setMatches(newMatches);
          
          if (newMatches === totalPairs) {
            const score = Math.max(100 - moves * 5, 50);
            setTimeout(() => onComplete(score), 500);
          }
        }, 600);
      } else {
        setTimeout(() => {
          const updatedCards = [...cards];
          updatedCards[first].isFlipped = false;
          updatedCards[second].isFlipped = false;
          setCards(updatedCards);
          setFlippedCards([]);
        }, 1000);
      }
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary-100 to-secondary-100 p-4 flex flex-col items-center justify-center">
      <div className="max-w-2xl w-full">
        <div className="text-center mb-6">
          <h2 className="text-3xl font-bold text-gray-800 mb-2">Memory Match</h2>
          <div className="flex justify-center gap-6 text-lg">
            <span className="text-gray-700">Moves: <strong>{moves}</strong></span>
            <span className="text-gray-700">Matches: <strong>{matches}/{totalPairs}</strong></span>
          </div>
        </div>

        <div 
          className="grid gap-3 mx-auto"
          style={{ 
            gridTemplateColumns: `repeat(${Math.sqrt(gridSize * 2)}, minmax(0, 1fr))`,
            maxWidth: '500px'
          }}
        >
          {cards.map((card) => {
            const Icon = card.icon;
            return (
              <button
                key={card.id}
                onClick={() => handleCardClick(card.id)}
                disabled={card.isMatched}
                className={`aspect-square rounded-2xl text-white font-bold text-xl transition-all duration-300 transform hover:scale-105 ${
                  card.isFlipped || card.isMatched
                    ? 'bg-gradient-to-br from-accent-400 to-accent-600'
                    : 'bg-gradient-to-br from-primary-500 to-secondary-500'
                } ${card.isMatched ? 'opacity-50' : ''}`}
              >
                {(card.isFlipped || card.isMatched) && (
                  <Icon className="w-full h-full p-4" />
                )}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
