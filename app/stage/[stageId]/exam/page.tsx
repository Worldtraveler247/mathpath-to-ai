import { notFound } from "next/navigation";
import { CURRICULUM, getStage } from "@/lib/curriculum";
import { ExamRunner } from "@/components/exam/ExamRunner";

export async function generateStaticParams() {
  return CURRICULUM.filter((s) => s.masteryCheck !== null).map((s) => ({
    stageId: s.id,
  }));
}

export const dynamicParams = false;

export default async function ExamPage({
  params,
}: {
  params: Promise<{ stageId: string }>;
}) {
  const { stageId } = await params;
  const stage = getStage(stageId);
  if (!stage || !stage.masteryCheck) notFound();
  return (
    <div className="mx-auto max-w-3xl px-6 py-10 md:py-14">
      <ExamRunner exam={stage.masteryCheck} stage={stage} />
    </div>
  );
}
