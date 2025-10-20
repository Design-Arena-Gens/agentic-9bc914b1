import { useState, useEffect } from 'react';
import { Lock, Clock, Sparkles } from 'lucide-react';

interface AppBlockedScreenProps {
  appName: string;
  timeRemaining: number;
  onPlayGame: () => void;
}

export default function AppBlockedScreen({ appName, timeRemaining, onPlayGame }: AppBlockedScreenProps) {
  const [progress, setProgress] = useState(0);
  
  useEffect(() => {
    setProgress((timeRemaining / 60) * 100);
  }, [timeRemaining]);

  const minutes = Math.floor(timeRemaining / 60);
  const seconds = timeRemaining % 60;

  const motivationalMessages = [
    "Time for a brain break! 🧠",
    "Let's play a fun game! 🎮",
    "Ready to unlock? Play a game! ⭐",
    "Game time = unlock time! 🎯"
  ];

  const randomMessage = motivationalMessages[Math.floor(Math.random() * motivationalMessages.length)];

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary-100 via-secondary-100 to-accent-100 flex items-center justify-center p-4">
      <div className="max-w-md w-full bg-white rounded-3xl shadow-2xl p-8 text-center">
        <div className="mb-6">
          <div className="inline-flex items-center justify-center w-24 h-24 bg-primary-500 rounded-full mb-4 animate-pulse">
            <Lock className="w-12 h-12 text-white" />
          </div>
          <h1 className="text-3xl font-bold text-gray-800 mb-2">{appName} is Locked</h1>
          <p className="text-lg text-gray-600">{randomMessage}</p>
        </div>

        <div className="mb-8">
          <div className="flex items-center justify-center gap-2 mb-4">
            <Clock className="w-6 h-6 text-secondary-500" />
            <span className="text-4xl font-bold text-gray-800">
              {minutes}:{seconds.toString().padStart(2, '0')}
            </span>
          </div>
          
          <div className="w-full bg-gray-200 rounded-full h-6 overflow-hidden">
            <div 
              className="h-full bg-gradient-to-r from-primary-500 via-secondary-500 to-accent-500 rounded-full transition-all duration-500"
              style={{ width: `${progress}%` }}
            />
          </div>
          <p className="text-sm text-gray-500 mt-2">Time until next game required</p>
        </div>

        <button
          onClick={onPlayGame}
          className="w-full bg-gradient-to-r from-primary-500 to-secondary-500 text-white text-xl font-bold py-4 px-8 rounded-2xl hover:shadow-lg transform hover:scale-105 transition-all duration-200 flex items-center justify-center gap-2"
        >
          <Sparkles className="w-6 h-6" />
          Play Game to Unlock
          <Sparkles className="w-6 h-6" />
        </button>

        <div className="mt-6 flex justify-center gap-2">
          {[...Array(3)].map((_, i) => (
            <div
              key={i}
              className="w-3 h-3 bg-accent-400 rounded-full animate-bounce"
              style={{ animationDelay: `${i * 0.2}s` }}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
