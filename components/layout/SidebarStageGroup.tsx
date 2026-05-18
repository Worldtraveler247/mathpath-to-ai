"use client";

import Link from "next/link";
import { useState } from "react";
import { Check, ChevronRight, Lock } from "lucide-react";
import { cn } from "@/lib/utils";
import { Progress } from "@/components/ui/progress";
import { useHasHydrated, useStageCompletion } from "@/hooks/useProgress";
import { useStageMastery } from "@/hooks/useStageMastery";
import { useProgressStore } from "@/stores/useProgressStore";
import type { Stage } from "@/types/curriculum";

interface Props {
  stage: Stage;
}

export function SidebarStageGroup({ stage }: Props) {
  const hasHydrated = useHasHydrated();
  const { completed, total, percent } = useStageCompletion(stage.id);
  const mastery = useStageMastery(stage.id);
  const isLocked = hasHydrated && !mastery.unlocked;

  const [open, setOpen] = useState(stage.order === 1);

  return (
    <div className="mb-3">
      <button
        type="button"
        onClick={() => setOpen(!open)}
        aria-expanded={open}
        className={cn(
          "group flex w-full items-center gap-2 rounded-md px-3 py-2 text-left text-sm font-medium transition-colors hover:bg-accent hover:text-accent-foreground",
          isLocked && "opacity-60",
        )}
        title={mastery.reason ?? undefined}
      >
        <ChevronRight
          className={cn(
            "h-3.5 w-3.5 shrink-0 text-muted-foreground transition-transform",
            open && "rotate-90",
          )}
        />
        {isLocked ? <Lock className="h-3 w-3 text-muted-foreground" /> : null}
        <span className="flex-1 truncate">
          <span className="text-muted-foreground">{stage.order}.</span>{" "}
          {stage.title}
        </span>
        <span className="text-xs text-muted-foreground tabular-nums">
          {completed}/{total}
        </span>
      </button>
      <div className="mx-3 mt-1">
        <Progress value={percent} className="h-1" />
      </div>
      {open ? (
        <ul className="mt-2 space-y-0.5 pl-9">
          {stage.lessons.map((lesson) => (
            <LessonRow key={lesson.id} lessonId={lesson.id} title={lesson.title} />
          ))}
          <li>
            <Link
              href={`/stage/${stage.id}`}
              className="block rounded-md px-2 py-1.5 text-xs font-medium text-primary hover:bg-accent"
            >
              Stage overview →
            </Link>
          </li>
        </ul>
      ) : null}
    </div>
  );
}

function LessonRow({ lessonId, title }: { lessonId: string; title: string }) {
  const isComplete = useProgressStore((s) => lessonId in s.completedLessons);
  const hasHydrated = useHasHydrated();
  const showCheck = hasHydrated && isComplete;
  return (
    <li>
      <Link
        href={`/lesson/${lessonId}`}
        className="group flex items-center gap-2 truncate rounded-md px-2 py-1.5 text-sm text-muted-foreground transition-colors hover:bg-accent hover:text-foreground"
      >
        {showCheck ? (
          <Check className="h-3 w-3 shrink-0 text-success" />
        ) : (
          <span className="h-3 w-3 shrink-0" aria-hidden />
        )}
        <span className="truncate">{title}</span>
      </Link>
    </li>
  );
}
