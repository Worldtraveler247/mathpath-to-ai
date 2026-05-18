import fs from "node:fs/promises";
import path from "node:path";
import matter from "gray-matter";
import type { LessonFrontmatter } from "@/types/curriculum";

const DEFAULT_FRONTMATTER: LessonFrontmatter = {
  status: "stub",
  videoPending: true,
  lastReviewed: "",
};

export interface LessonMDX {
  content: string;
  frontmatter: LessonFrontmatter;
}

export async function readLessonMDX(
  stageId: string,
  lessonId: string,
): Promise<LessonMDX | null> {
  const fullPath = path.join(
    process.cwd(),
    "content",
    "lessons",
    stageId,
    `${lessonId}.mdx`,
  );
  try {
    const raw = await fs.readFile(fullPath, "utf8");
    const { content, data } = matter(raw);
    return {
      content,
      frontmatter: { ...DEFAULT_FRONTMATTER, ...(data as Partial<LessonFrontmatter>) },
    };
  } catch (err) {
    if ((err as NodeJS.ErrnoException).code === "ENOENT") return null;
    throw err;
  }
}
