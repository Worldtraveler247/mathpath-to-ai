"use client";

import { PracticeProblem } from "./PracticeProblem";
import type { Problem } from "@/types/curriculum";

interface Props {
  problems: Problem[];
  solved: Set<string>;
  onSolved: (problemId: string) => void;
}

export function PracticeProblemSet({ problems, solved, onSolved }: Props) {
  if (problems.length === 0) {
    return (
      <section className="my-8 rounded-lg border border-dashed border-border bg-muted/20 p-6 text-center text-sm text-muted-foreground">
        Practice problems are being authored for this lesson.
      </section>
    );
  }
  return (
    <section className="my-8">
      <div className="mb-4 flex items-baseline justify-between">
        <h2 className="text-lg font-semibold tracking-tight">Practice</h2>
        <span className="text-xs text-muted-foreground tabular-nums">
          {solved.size}/{problems.length} solved
        </span>
      </div>
      <ol className="space-y-4">
        {problems.map((problem, i) => (
          <PracticeProblem
            key={problem.id}
            problem={problem}
            index={i}
            onSolved={onSolved}
            isSolved={solved.has(problem.id)}
          />
        ))}
      </ol>
    </section>
  );
}
