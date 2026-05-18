"use client";

import Link from "next/link";
import { Check, Clock } from "lucide-react";
import { useHasHydrated } from "@/hooks/useProgress";
import { useProgressStore } from "@/stores/useProgressStore";
import { cn } from "@/lib/utils";
import type { Lesson } from "@/types/curriculum";

interface Props {
  lesson: Lesson;
}

function DifficultyPips({ value }: { value: number }) {
  return (
    <span aria-label={`Difficulty: ${value} of 5`} className="inline-flex gap-0.5">
      {[1, 2, 3, 4, 5].map((n) => (
        <span
          key={n}
          className={cn(
            "h-1 w-1 rounded-full",
            n <= value ? "bg-primary" : "bg-muted",
          )}
        />
      ))}
    </span>
  );
}

export function StageLessonRow({ lesson }: Props) {
  const hasHydrated = useHasHydrated();
  const isComplete = useProgressStore(
    (s) => lesson.id in s.completedLessons,
  );
  const showCheck = hasHydrated && isComplete;

  return (
    <li>
      <Link
        href={`/lesson/${lesson.id}`}
        className="group flex items-center gap-3 rounded-lg border border-border bg-card/40 px-4 py-3 transition-colors hover:border-primary/50 hover:bg-accent/30"
      >
        <span
          className={cn(
            "flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-xs font-medium",
            showCheck
              ? "bg-success/20 text-success"
              : "bg-muted text-muted-foreground",
          )}
          aria-hidden
        >
          {showCheck ? <Check className="h-3 w-3" /> : lesson.order}
        </span>
        <div className="min-w-0 flex-1">
          <div className="truncate font-medium">{lesson.title}</div>
          <div className="mt-0.5 flex items-center gap-3 text-xs text-muted-foreground">
            <span className="inline-flex items-center gap-1">
              <Clock className="h-3 w-3" />
              {lesson.estimatedMinutes}m
            </span>
            <DifficultyPips value={lesson.difficulty} />
          </div>
        </div>
      </Link>
    </li>
  );
}
