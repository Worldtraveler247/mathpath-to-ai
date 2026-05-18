"use client";

import { useState } from "react";
import { MarkCompleteButton } from "./MarkCompleteButton";
import { PracticeProblemSet } from "./PracticeProblemSet";
import type { Problem } from "@/types/curriculum";

interface Props {
  lessonId: string;
  problems: Problem[];
}

const MIN_REQUIRED_FLOOR = 3;

export function LessonInteractive({ lessonId, problems }: Props) {
  const [solved, setSolved] = useState<Set<string>>(new Set());

  function handleSolved(problemId: string) {
    setSolved((prev) => {
      if (prev.has(problemId)) return prev;
      const next = new Set(prev);
      next.add(problemId);
      return next;
    });
  }

  const minRequired =
    problems.length === 0 ? 0 : Math.min(MIN_REQUIRED_FLOOR, problems.length);

  return (
    <>
      <PracticeProblemSet
        problems={problems}
        solved={solved}
        onSolved={handleSolved}
      />
      <MarkCompleteButton
        lessonId={lessonId}
        solvedCount={solved.size}
        minRequired={minRequired}
      />
    </>
  );
}
