import { useState, useEffect } from 'react';
import { Menu } from 'lucide-react';
import AppBlockedScreen from './components/AppBlockedScreen';
import GameSelection from './components/GameSelection';
import MemoryGame from './components/MemoryGame';
import PatternGame from './components/PatternGame';
import MathGame from './components/MathGame';
import CelebrationScreen from './components/CelebrationScreen';
import ParentDashboard from './components/ParentDashboard';
import { App as AppType, Game, Settings } from './types';

type Screen = 'home' | 'blocked' | 'gameSelection' | 'game' | 'celebration' | 'dashboard';

function App() {
  const [currentScreen, setCurrentScreen] = useState<Screen>('home');
  const [selectedGame, setSelectedGame] = useState<Game | null>(null);
  const [gameScore, setGameScore] = useState(0);
  const [timeRemaining, setTimeRemaining] = useState(60);
  
  const [apps, setApps] = useState<AppType[]>([
    { id: '1', name: 'YouTube', icon: '📺', isBlocked: false, timeLimit: 30, timeUsed: 25 },
    { id: '2', name: 'TikTok', icon: '🎵', isBlocked: false, timeLimit: 20, timeUsed: 18 },
    { id: '3', name: 'Instagram', icon: '📷', isBlocked: false, timeLimit: 25, timeUsed: 20 },
    { id: '4', name: 'Games', icon: '🎮', isBlocked: false, timeLimit: 40, timeUsed: 35 },
  ]);

  const [settings, setSettings] = useState<Settings>({
    fontSize: 'medium',
    highContrast: false,
    voiceOver: false,
    parentPin: '1234',
  });

  useEffect(() => {
    if (currentScreen === 'blocked') {
      const timer = setInterval(() => {
        setTimeRemaining((prev) => {
          if (prev <= 1) {
            clearInterval(timer);
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
      
      return () => clearInterval(timer);
    }
  }, [currentScreen]);

  useEffect(() => {
    const root = document.documentElement;
    const fontSizes = { small: '14px', medium: '16px', large: '20px' };
    root.style.setProperty('--font-size', fontSizes[settings.fontSize]);
    
    if (settings.highContrast) {
      root.classList.add('high-contrast');
    } else {
      root.classList.remove('high-contrast');
    }
  }, [settings]);

  const handleUpdateApp = (appId: string, updates: Partial<AppType>) => {
    setApps(apps.map(app => app.id === appId ? { ...app, ...updates } : app));
  };

  const handleUpdateSettings = (updates: Partial<Settings>) => {
    setSettings({ ...settings, ...updates });
  };

  const handleGameComplete = (score: number) => {
    setGameScore(score);
    setCurrentScreen('celebration');
  };

  const handleCelebrationComplete = () => {
    setCurrentScreen('home');
    setSelectedGame(null);
    setTimeRemaining(60);
  };

  const handleSelectGame = (game: Game) => {
    setSelectedGame(game);
    setCurrentScreen('game');
  };

  if (currentScreen === 'dashboard') {
    return (
      <ParentDashboard
        apps={apps}
        settings={settings}
        onUpdateApp={handleUpdateApp}
        onUpdateSettings={handleUpdateSettings}
        onBack={() => setCurrentScreen('home')}
      />
    );
  }

  if (currentScreen === 'blocked') {
    return (
      <AppBlockedScreen
        appName="Your Apps"
        timeRemaining={timeRemaining}
        onPlayGame={() => setCurrentScreen('gameSelection')}
      />
    );
  }

  if (currentScreen === 'gameSelection') {
    return <GameSelection onSelectGame={handleSelectGame} />;
  }

  if (currentScreen === 'game' && selectedGame) {
    if (selectedGame.type === 'memory') {
      return <MemoryGame difficulty={selectedGame.difficulty} onComplete={handleGameComplete} />;
    }
    if (selectedGame.type === 'pattern') {
      return <PatternGame difficulty={selectedGame.difficulty} onComplete={handleGameComplete} />;
    }
    if (selectedGame.type === 'math') {
      return <MathGame difficulty={selectedGame.difficulty} onComplete={handleGameComplete} />;
    }
  }

  if (currentScreen === 'celebration') {
    return <CelebrationScreen score={gameScore} onContinue={handleCelebrationComplete} />;
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary-100 via-secondary-100 to-accent-100">
      <div className="container mx-auto p-4">
        <div className="flex justify-between items-center mb-8 pt-4">
          <h1 className="text-4xl font-bold text-gray-800">FocusKids 🎯</h1>
          <button
            onClick={() => setCurrentScreen('dashboard')}
            className="p-3 bg-white rounded-full shadow-lg hover:shadow-xl transition-shadow"
          >
            <Menu className="w-6 h-6 text-gray-700" />
          </button>
        </div>

        <div className="max-w-4xl mx-auto">
          <div className="bg-white rounded-3xl shadow-xl p-8 mb-6">
            <h2 className="text-3xl font-bold text-gray-800 mb-6 text-center">
              Welcome! 👋
            </h2>
            <p className="text-xl text-gray-600 text-center mb-8">
              Complete fun brain games to unlock your favorite apps!
            </p>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
              {apps.map((app) => (
                <div
                  key={app.id}
                  className={`border-2 rounded-2xl p-4 transition-all ${
                    app.isBlocked
                      ? 'border-red-300 bg-red-50'
                      : 'border-green-300 bg-green-50'
                  }`}
                >
                  <div className="flex items-center gap-3 mb-3">
                    <div className="text-4xl">{app.icon}</div>
                    <div className="flex-1">
                      <h3 className="text-xl font-bold text-gray-800">{app.name}</h3>
                      <p className="text-sm text-gray-600">
                        {app.timeUsed} / {app.timeLimit} min
                      </p>
                    </div>
                    <div className={`px-3 py-1 rounded-full text-sm font-semibold ${
                      app.isBlocked
                        ? 'bg-red-200 text-red-800'
                        : 'bg-green-200 text-green-800'
                    }`}>
                      {app.isBlocked ? '🔒 Locked' : '✓ Open'}
                    </div>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-3">
                    <div
                      className={`h-full rounded-full transition-all ${
                        app.isBlocked
                          ? 'bg-gradient-to-r from-red-400 to-red-600'
                          : 'bg-gradient-to-r from-green-400 to-green-600'
                      }`}
                      style={{ width: `${(app.timeUsed / app.timeLimit) * 100}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
              <button
                onClick={() => setCurrentScreen('gameSelection')}
                className="flex-1 bg-gradient-to-r from-primary-500 to-secondary-500 text-white text-xl font-bold py-4 px-8 rounded-2xl hover:shadow-lg transform hover:scale-105 transition-all duration-200"
              >
                🎮 Play Games
              </button>
              <button
                onClick={() => setCurrentScreen('blocked')}
                className="flex-1 bg-gradient-to-r from-accent-500 to-primary-500 text-white text-xl font-bold py-4 px-8 rounded-2xl hover:shadow-lg transform hover:scale-105 transition-all duration-200"
              >
                🔒 See Blocked Screen
              </button>
            </div>
          </div>

          <div className="bg-white rounded-3xl shadow-xl p-6 text-center">
            <p className="text-gray-600 text-lg">
              💡 <strong>Tip:</strong> Complete games to earn more time on your favorite apps!
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;
