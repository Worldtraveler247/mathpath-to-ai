export interface LessonCompletion {
  completedAt: string;
  score?: number;
}

export interface StreakState {
  current: number;
  longest: number;
  lastActiveDate: string;
}

export interface StageMasteryState {
  passed: boolean;
  bestScore: number;
  attempts: number;
}

export interface UserProgress {
  completedLessons: Record<string, LessonCompletion>;
  currentLessonId: string | null;
  streak: StreakState;
  stageMastery: Record<string, StageMasteryState>;
  videoStarted: Record<string, boolean>;
}
