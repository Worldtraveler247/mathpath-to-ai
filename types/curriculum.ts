import type {
  SupplementarySource,
  VideoSource,
} from "@/lib/youtube";
import type { Exam } from "@/types/exam";

export type LessonStatus = "complete" | "stub";

export interface LessonFrontmatter {
  status: LessonStatus;
  videoPending: boolean;
  lastReviewed: string;
}

export type Difficulty = 1 | 2 | 3 | 4 | 5;

interface BaseProblem {
  id: string;
  prompt: string;
  hints: readonly [string, string, string];
  solution: string;
}

export interface MultipleChoiceProblem extends BaseProblem {
  type: "multiple-choice";
  choices: readonly string[];
  correctIndex: number;
}

export interface NumericProblem extends BaseProblem {
  type: "numeric";
  correctAnswer: number;
  tolerance: number;
}

export type Problem = MultipleChoiceProblem | NumericProblem;

export interface SupplementaryResource {
  title: string;
  url: string;
  source: SupplementarySource;
}

export interface Lesson {
  id: string;
  stageId: string;
  order: number;
  title: string;
  estimatedMinutes: number;
  difficulty: Difficulty;
  prerequisites: string[];
  whyItMatters: string;
  videoUrl: string | null;
  videoSource: VideoSource;
  practiceProblems: Problem[];
  nextLessonHook: string;
  supplementary: SupplementaryResource[];
  mdxPath: string;
}

export interface Stage {
  id: string;
  order: number;
  title: string;
  description: string;
  estimatedWeeks: number;
  lessons: Lesson[];
  masteryCheck: Exam | null;
}
