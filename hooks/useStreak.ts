"use client";

import { useProgressStore } from "@/stores/useProgressStore";
import type { StreakState } from "@/types/progress";

export function useStreak(): StreakState {
  return useProgressStore((s) => s.streak);
}
