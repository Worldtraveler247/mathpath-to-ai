"use client";

import { useOverallCompletion } from "@/hooks/useProgress";
import { StreakBadge } from "@/components/shared/StreakBadge";

export function TopBarStats() {
  const overall = useOverallCompletion();
  return (
    <div className="hidden items-center gap-4 text-xs text-muted-foreground md:flex">
      <span className="tabular-nums">
        Overall{" "}
        <span className="font-medium text-foreground">
          {Math.round(overall.percent)}%
        </span>
        <span className="ml-1 text-muted-foreground">
          ({overall.completed}/{overall.total})
        </span>
      </span>
      <span aria-hidden className="text-border">
        |
      </span>
      <StreakBadge />
    </div>
  );
}
