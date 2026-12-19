export interface IUser {
  name: string;
  email: string;
  password?: string;
  authProvider: 'local' | 'google';
  avatarUrl?: string;
  role: 'user' | 'admin';
  lastPracticeDate: string;
  stats: {
    sessionsCompleted: number;
    averageScore: number;
    avgEnglishScore: number;
    avgConfidence: number;
    currentStreak: number;
    longestStreak: number;
  }
  createdAt?: string | Date;
  updatedAt?: string | Date;
}