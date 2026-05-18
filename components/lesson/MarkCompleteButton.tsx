"use client";

import { useEffect } from "react";
import { Check, Lock } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useHasHydrated, useIsLessonComplete } from "@/hooks/useProgress";
import { useProgressStore } from "@/stores/useProgressStore";

interface Props {
  lessonId: string;
  solvedCount: number;
  minRequired: number;
}

export function MarkCompleteButton({
  lessonId,
  solvedCount,
  minRequired,
}: Props) {
  const hasHydrated = useHasHydrated();
  const isComplete = useIsLessonComplete(lessonId);
  const markComplete = useProgressStore((s) => s.markLessonComplete);
  const setCurrent = useProgressStore((s) => s.setCurrentLesson);

  useEffect(() => {
    setCurrent(lessonId);
  }, [lessonId, setCurrent]);

  const meetsThreshold = solvedCount >= minRequired;

  if (!hasHydrated) {
    return (
      <div className="my-8 border-t border-border pt-6">
        <Button size="lg" disabled aria-hidden>
          <span className="opacity-0">Mark lesson complete</span>
        </Button>
      </div>
    );
  }

  if (isComplete) {
    return (
      <div className="my-8 border-t border-border pt-6">
        <Button size="lg" variant="secondary" disabled>
          <Check className="mr-2 h-4 w-4" />
          Lesson complete
        </Button>
      </div>
    );
  }

  return (
    <div className="my-8 border-t border-border pt-6">
      <Button
        type="button"
        onClick={() => markComplete(lessonId)}
        size="lg"
        disabled={!meetsThreshold}
      >
        {meetsThreshold ? (
          "Mark lesson complete"
        ) : (
          <>
            <Lock className="mr-2 h-4 w-4" />
            Solve {minRequired - solvedCount} more to unlock
          </>
        )}
      </Button>
      {minRequired > 0 ? (
        <p className="mt-2 text-xs text-muted-foreground">
          Solve {minRequired} of {minRequired} required practice problems to mark this
          lesson complete.
        </p>
      ) : null}
    </div>
  );
}
