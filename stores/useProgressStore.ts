import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";
import { applyStreak, todayISO } from "@/lib/progress";
import type {
  LessonCompletion,
  StageMasteryState,
  StreakState,
  UserProgress,
} from "@/types/progress";

interface ProgressActions {
  markLessonComplete: (lessonId: string, score?: number) => void;
  setCurrentLesson: (lessonId: string) => void;
  recordExamAttempt: (stageId: string, score: number, passed: boolean) => void;
  markVideoStarted: (lessonId: string) => void;
  loadProgress: (progress: UserProgress) => void;
  resetAll: () => void;
}

interface InternalActions {
  _setHydrated: () => void;
}

export interface ProgressStore
  extends UserProgress,
    ProgressActions,
    InternalActions {
  hasHydrated: boolean;
}

const INITIAL_STATE: UserProgress = {
  completedLessons: {},
  currentLessonId: null,
  streak: { current: 0, longest: 0, lastActiveDate: "" },
  stageMastery: {},
  videoStarted: {},
};

export const useProgressStore = create<ProgressStore>()(
  persist(
    (set) => ({
      ...INITIAL_STATE,
      hasHydrated: false,
      _setHydrated: () => set({ hasHydrated: true }),
      markLessonComplete: (lessonId, score) => {
        const today = todayISO();
        set((state) => {
          if (lessonId in state.completedLessons) return state;
          const completion: LessonCompletion =
            score !== undefined
              ? { completedAt: today, score }
              : { completedAt: today };
          return {
            completedLessons: {
              ...state.completedLessons,
              [lessonId]: completion,
            },
            streak: applyStreak(state.streak, today),
          };
        });
      },
      setCurrentLesson: (lessonId) => {
        set((state) =>
          state.currentLessonId === lessonId
            ? state
            : { currentLessonId: lessonId },
        );
      },
      recordExamAttempt: (stageId, score, passed) => {
        const today = todayISO();
        set((state) => {
          const prev = state.stageMastery[stageId];
          const next: StageMasteryState = {
            attempts: (prev?.attempts ?? 0) + 1,
            bestScore: Math.max(prev?.bestScore ?? 0, score),
            passed: (prev?.passed ?? false) || passed,
          };
          return {
            stageMastery: { ...state.stageMastery, [stageId]: next },
            streak: applyStreak(state.streak, today),
          };
        });
      },
      markVideoStarted: (lessonId) => {
        set((state) => {
          if (state.videoStarted[lessonId]) return state;
          return {
            videoStarted: { ...state.videoStarted, [lessonId]: true },
          };
        });
      },
      loadProgress: (progress) =>
        set({
          completedLessons: progress.completedLessons,
          currentLessonId: progress.currentLessonId,
          streak: progress.streak,
          stageMastery: progress.stageMastery,
          videoStarted: progress.videoStarted,
        }),
      resetAll: () => set({ ...INITIAL_STATE }),
    }),
    {
      name: "mathpath-progress-v1",
      version: 1,
      storage: createJSONStorage(() => localStorage),
      partialize: (state): UserProgress => ({
        completedLessons: state.completedLessons,
        currentLessonId: state.currentLessonId,
        streak: state.streak,
        stageMastery: state.stageMastery,
        videoStarted: state.videoStarted,
      }),
      onRehydrateStorage: () => (state) => {
        state?._setHydrated();
      },
    },
  ),
);
