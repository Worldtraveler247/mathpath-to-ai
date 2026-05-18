import Link from "next/link";
import { Clock } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import type { Lesson, Stage } from "@/types/curriculum";

interface Props {
  lesson: Lesson;
  stage: Stage;
}

function DifficultyPips({ value }: { value: number }) {
  return (
    <span
      aria-label={`Difficulty: ${value} of 5`}
      className="inline-flex gap-0.5"
    >
      {[1, 2, 3, 4, 5].map((n) => (
        <span
          key={n}
          className={cn(
            "h-1.5 w-1.5 rounded-full",
            n <= value ? "bg-primary" : "bg-muted",
          )}
        />
      ))}
    </span>
  );
}

export function LessonHeader({ lesson, stage }: Props) {
  return (
    <header className="mb-8 border-b border-border pb-6">
      <div className="mb-3 text-xs text-muted-foreground">
        <Link href={`/stage/${stage.id}`} className="hover:text-foreground">
          {stage.title}
        </Link>
        <span aria-hidden> · Lesson {lesson.order}</span>
      </div>
      <h1 className="text-3xl font-semibold tracking-tight md:text-4xl">
        {lesson.title}
      </h1>
      <div className="mt-4 flex flex-wrap items-center gap-4 text-xs text-muted-foreground">
        <span className="inline-flex items-center gap-1.5">
          <Clock className="h-3.5 w-3.5" />
          <span>{lesson.estimatedMinutes} min</span>
        </span>
        <span className="inline-flex items-center gap-1.5">
          <span>Difficulty</span>
          <DifficultyPips value={lesson.difficulty} />
        </span>
        {lesson.prerequisites.length > 0 ? (
          <span className="inline-flex items-center gap-1.5">
            <span>Prereqs:</span>
            {lesson.prerequisites.map((p) => (
              <Badge key={p} variant="outline" className="text-xs font-normal">
                {p}
              </Badge>
            ))}
          </span>
        ) : null}
      </div>
    </header>
  );
}
