"use client";

import { previousStage } from "@/lib/curriculum";
import { useProgressStore } from "@/stores/useProgressStore";

export interface StageMastery {
  unlocked: boolean;
  reason: string | null;
  bestScore: number;
  attempts: number;
  passed: boolean;
}

export function useStageMastery(stageId: string): StageMastery {
  const prev = previousStage(stageId);
  const prereqPassed = useProgressStore((s) =>
    prev ? s.stageMastery[prev.id]?.passed === true : true,
  );
  const own = useProgressStore((s) => s.stageMastery[stageId]);

  const unlocked = !prev || prereqPassed;
  return {
    unlocked,
    reason: unlocked
      ? null
      : `Pass the ${prev?.title ?? "previous"} mastery exam to unlock this stage.`,
    bestScore: own?.bestScore ?? 0,
    attempts: own?.attempts ?? 0,
    passed: own?.passed ?? false,
  };
}
