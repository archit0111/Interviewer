export interface IUser {
  name: string;
  email: string;
  password?: string;
  authProvider: 'local' | 'google';
  avatarUrl?: string;
  role: 'user' | 'admin';
  stats: {
    sessionsCompleted: number;
    totalMinutes: number;
    averageScore: number;
    currentStreak: number;
    longestStreak: number;
    lastPracticeDate?: Date;
  };
  createdAt?: string | Date;
  updatedAt?: string | Date;
}