"use client";

import { Progress } from "@/components/ui/progress";
import { useHasHydrated, useStageCompletion } from "@/hooks/useProgress";
import type { Stage } from "@/types/curriculum";

interface Props {
  stage: Stage;
}

export function StageHeaderStats({ stage }: Props) {
  const hasHydrated = useHasHydrated();
  const { completed, total, percent } = useStageCompletion(stage.id);
  const displayPercent = hasHydrated ? percent : 0;
  const displayCompleted = hasHydrated ? completed : 0;

  return (
    <div>
      <div className="mb-1.5 flex items-baseline justify-between text-xs text-muted-foreground">
        <span>{stage.lessons.length} lessons · ~{stage.estimatedWeeks} weeks</span>
        <span className="tabular-nums">
          <span className="font-medium text-foreground">
            {displayCompleted}/{total}
          </span>{" "}
          complete · {Math.round(displayPercent)}%
        </span>
      </div>
      <Progress value={displayPercent} className="h-1.5" />
    </div>
  );
}
