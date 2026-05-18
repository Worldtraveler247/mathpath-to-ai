"use client";

import { Flame } from "lucide-react";
import { useStreak } from "@/hooks/useStreak";

export function StreakBadge() {
  const streak = useStreak();
  return (
    <span
      className="inline-flex items-center gap-1 tabular-nums"
      title={
        streak.longest > 0
          ? `Longest streak: ${streak.longest} days`
          : "Mark a lesson complete to start a streak"
      }
    >
      <Flame
        className={
          streak.current > 0 ? "h-3.5 w-3.5 text-warning" : "h-3.5 w-3.5 text-muted-foreground"
        }
      />
      <span className="font-medium text-foreground">{streak.current}</span>
      <span>day streak</span>
    </span>
  );
}
