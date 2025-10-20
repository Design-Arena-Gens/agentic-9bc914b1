export interface App {
  id: string;
  name: string;
  icon: string;
  isBlocked: boolean;
  timeLimit: number;
  timeUsed: number;
}

export interface Game {
  id: string;
  name: string;
  type: 'memory' | 'pattern' | 'math';
  difficulty: 'easy' | 'medium' | 'hard';
  description: string;
  icon: string;
}

export interface GameResult {
  gameId: string;
  completed: boolean;
  score: number;
  timeSpent: number;
}

export interface Settings {
  fontSize: 'small' | 'medium' | 'large';
  highContrast: boolean;
  voiceOver: boolean;
  parentPin: string;
}

export interface UsageStats {
  date: string;
  appUsage: { [appId: string]: number };
  gamesPlayed: number;
  gamesCompleted: number;
}
