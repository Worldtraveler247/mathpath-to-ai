"use client";

import { CURRICULUM, getStage } from "@/lib/curriculum";
import { useProgressStore } from "@/stores/useProgressStore";

const TOTAL_LESSONS = CURRICULUM.reduce(
  (acc, stage) => acc + stage.lessons.length,
  0,
);

export interface CompletionStats {
  completed: number;
  total: number;
  percent: number;
}

export function useIsLessonComplete(lessonId: string): boolean {
  return useProgressStore((s) => lessonId in s.completedLessons);
}

export function useOverallCompletion(): CompletionStats {
  const completed = useProgressStore(
    (s) => Object.keys(s.completedLessons).length,
  );
  return {
    completed,
    total: TOTAL_LESSONS,
    percent: TOTAL_LESSONS === 0 ? 0 : (completed / TOTAL_LESSONS) * 100,
  };
}

export function useStageCompletion(stageId: string): CompletionStats {
  const completed = useProgressStore((s) => {
    const stage = getStage(stageId);
    if (!stage) return 0;
    let count = 0;
    for (const lesson of stage.lessons) {
      if (lesson.id in s.completedLessons) count += 1;
    }
    return count;
  });
  const stage = getStage(stageId);
  const total = stage?.lessons.length ?? 0;
  return {
    completed,
    total,
    percent: total === 0 ? 0 : (completed / total) * 100,
  };
}

export function useHasHydrated(): boolean {
  return useProgressStore((s) => s.hasHydrated);
}
