import { notFound } from "next/navigation";
import {
  allLessons,
  getLesson,
  getStage,
  nextLesson,
} from "@/lib/curriculum";
import { readLessonMDX } from "@/lib/mdx";
import { LessonHeader } from "@/components/lesson/LessonHeader";
import { LessonInteractive } from "@/components/lesson/LessonInteractive";
import { MDXContent } from "@/components/lesson/MDXContent";
import { NextLessonHook } from "@/components/lesson/NextLessonHook";
import { StubLesson } from "@/components/lesson/StubLesson";
import { SupplementaryResources } from "@/components/lesson/SupplementaryResources";
import { VideoEmbed } from "@/components/lesson/VideoEmbed";
import { WhyItMattersCallout } from "@/components/lesson/WhyItMattersCallout";

export async function generateStaticParams() {
  return allLessons().map((lesson) => ({ lessonId: lesson.id }));
}

export const dynamicParams = false;

export default async function LessonPage({
  params,
}: {
  params: Promise<{ lessonId: string }>;
}) {
  const { lessonId } = await params;
  const lesson = getLesson(lessonId);
  if (!lesson) notFound();
  const stage = getStage(lesson.stageId);
  if (!stage) notFound();

  const mdx = await readLessonMDX(lesson.stageId, lesson.id);
  const next = nextLesson(lessonId);

  if (!mdx || mdx.frontmatter.status === "stub") {
    return <StubLesson lesson={lesson} stage={stage} />;
  }

  return (
    <article className="mx-auto max-w-3xl px-6 py-10 md:py-14">
      <LessonHeader lesson={lesson} stage={stage} />
      <WhyItMattersCallout text={lesson.whyItMatters} />
      <VideoEmbed
        url={lesson.videoUrl}
        source={lesson.videoSource}
        title={lesson.title}
      />
      <MDXContent source={mdx.content} />
      <LessonInteractive
        lessonId={lesson.id}
        problems={lesson.practiceProblems}
      />
      <NextLessonHook lesson={lesson} next={next} />
      <SupplementaryResources items={lesson.supplementary} />
    </article>
  );
}
