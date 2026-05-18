import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { Lesson } from "@/types/curriculum";

interface Props {
  lesson: Lesson;
  next: Lesson | undefined;
}

export function NextLessonHook({ lesson, next }: Props) {
  if (!lesson.nextLessonHook && !next) return null;
  return (
    <section className="my-10 rounded-lg border border-border bg-card/50 p-6">
      <div className="mb-2 text-xs font-medium uppercase tracking-wider text-muted-foreground">
        What's next
      </div>
      {lesson.nextLessonHook ? (
        <p className="text-sm text-foreground/90">{lesson.nextLessonHook}</p>
      ) : null}
      {next ? (
        <Link
          href={`/lesson/${next.id}`}
          className="mt-4 inline-flex items-center gap-1 text-sm font-medium text-primary hover:underline"
        >
          {next.title}
          <ArrowRight className="h-3.5 w-3.5" />
        </Link>
      ) : null}
    </section>
  );
}
