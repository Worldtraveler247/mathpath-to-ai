import Link from "next/link";
import { ArrowLeft, Construction } from "lucide-react";
import { Button } from "@/components/ui/button";
import type { Lesson, Stage } from "@/types/curriculum";
import { LessonHeader } from "./LessonHeader";

interface Props {
  lesson: Lesson;
  stage: Stage;
}

export function StubLesson({ lesson, stage }: Props) {
  return (
    <article className="mx-auto max-w-3xl px-6 py-10 md:py-14">
      <LessonHeader lesson={lesson} stage={stage} />
      <div className="my-10 rounded-lg border border-dashed border-border bg-muted/20 p-10 text-center">
        <Construction className="mx-auto mb-4 h-10 w-10 text-muted-foreground" />
        <h2 className="text-xl font-semibold">Coming soon</h2>
        <p className="mx-auto mt-2 max-w-md text-sm text-muted-foreground">
          This lesson is on the build list. The curriculum architecture is live
          — content is being authored in stage order. The topic, source, and
          where it fits in the path are locked in.
        </p>
        <div className="mt-6">
          <Button asChild variant="outline" size="sm">
            <Link href={`/stage/${stage.id}`}>
              <ArrowLeft className="mr-2 h-3.5 w-3.5" />
              Back to {stage.title}
            </Link>
          </Button>
        </div>
      </div>
    </article>
  );
}
