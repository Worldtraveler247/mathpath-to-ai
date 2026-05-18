import { notFound } from "next/navigation";
import { Construction } from "lucide-react";
import { CURRICULUM, getStage } from "@/lib/curriculum";
import { MasteryExamCTA } from "@/components/stage/MasteryExamCTA";
import { StageHeader } from "@/components/stage/StageHeader";
import { StageLessonRow } from "@/components/stage/StageLessonRow";

export async function generateStaticParams() {
  return CURRICULUM.map((stage) => ({ stageId: stage.id }));
}

export const dynamicParams = false;

export default async function StagePage({
  params,
}: {
  params: Promise<{ stageId: string }>;
}) {
  const { stageId } = await params;
  const stage = getStage(stageId);
  if (!stage) notFound();

  return (
    <div className="mx-auto max-w-3xl px-6 py-10 md:py-14">
      <StageHeader stage={stage} />
      <section className="mt-8">
        <h2 className="mb-3 text-sm font-medium uppercase tracking-wider text-muted-foreground">
          Lessons
        </h2>
        <ol className="space-y-2">
          {stage.lessons.map((lesson) => (
            <StageLessonRow key={lesson.id} lesson={lesson} />
          ))}
        </ol>
      </section>

      {stage.masteryCheck ? (
        <MasteryExamCTA
          stage={stage}
          passThreshold={stage.masteryCheck.passThreshold}
        />
      ) : (
        <section className="mt-10 rounded-lg border border-dashed border-border bg-muted/20 p-6 text-sm text-muted-foreground">
          <Construction className="mb-2 inline-block h-4 w-4" /> Mastery exam
          coming in a future build phase.
        </section>
      )}
    </div>
  );
}
