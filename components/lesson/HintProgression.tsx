"use client";

import { useState } from "react";
import { Eye, Lightbulb } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ProblemText } from "@/components/shared/Math";
import type { Problem } from "@/types/curriculum";

interface Props {
  problem: Problem;
}

export function HintProgression({ problem }: Props) {
  const [hintsShown, setHintsShown] = useState(0);
  const [showSolution, setShowSolution] = useState(false);

  const remaining = problem.hints.length - hintsShown;

  return (
    <div className="mt-4 space-y-3">
      {hintsShown > 0 ? (
        <ul className="space-y-2">
          {problem.hints.slice(0, hintsShown).map((hint, i) => (
            <li
              key={i}
              className="rounded-md border border-border bg-muted/30 px-3 py-2 text-sm"
            >
              <span className="font-medium text-primary">Hint {i + 1}:</span>{" "}
              <ProblemText text={hint} />
            </li>
          ))}
        </ul>
      ) : null}

      {showSolution ? (
        <div className="rounded-md border border-success/40 bg-success/5 px-3 py-2 text-sm">
          <div className="mb-1 text-xs font-medium uppercase tracking-wider text-success">
            Solution
          </div>
          <div className="leading-relaxed">
            <ProblemText text={problem.solution} />
          </div>
        </div>
      ) : null}

      <div className="flex flex-wrap gap-2">
        {remaining > 0 ? (
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={() => setHintsShown(hintsShown + 1)}
          >
            <Lightbulb className="mr-2 h-3.5 w-3.5" />
            {hintsShown === 0
              ? `Show hint (${remaining} available)`
              : `Show next hint (${remaining} left)`}
          </Button>
        ) : null}
        {!showSolution ? (
          <Button
            type="button"
            variant="ghost"
            size="sm"
            onClick={() => setShowSolution(true)}
          >
            <Eye className="mr-2 h-3.5 w-3.5" />
            Reveal solution
          </Button>
        ) : null}
      </div>
    </div>
  );
}
