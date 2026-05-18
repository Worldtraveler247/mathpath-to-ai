"use client";

import { useState } from "react";
import { Check, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { ProblemText } from "@/components/shared/Math";
import { HintProgression } from "./HintProgression";
import type { Problem } from "@/types/curriculum";

interface Props {
  problem: Problem;
  index: number;
  onSolved: (problemId: string) => void;
  isSolved: boolean;
}

export function PracticeProblem({ problem, index, onSolved, isSolved }: Props) {
  const [choice, setChoice] = useState<number | null>(null);
  const [numericInput, setNumericInput] = useState("");
  const [verdict, setVerdict] = useState<"correct" | "wrong" | null>(null);

  function check() {
    let correct = false;
    if (problem.type === "multiple-choice") {
      correct = choice === problem.correctIndex;
    } else {
      const parsed = Number(numericInput);
      if (Number.isFinite(parsed)) {
        correct = Math.abs(parsed - problem.correctAnswer) <= problem.tolerance;
      }
    }
    setVerdict(correct ? "correct" : "wrong");
    if (correct && !isSolved) onSolved(problem.id);
  }

  return (
    <li
      className={cn(
        "rounded-lg border border-border bg-card/40 p-5",
        isSolved && "border-success/40",
      )}
    >
      <div className="mb-3 flex items-start gap-2">
        <span className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
          Problem {index + 1}
        </span>
        {isSolved ? (
          <span className="inline-flex items-center gap-1 text-xs font-medium text-success">
            <Check className="h-3 w-3" />
            solved
          </span>
        ) : null}
      </div>

      <p className="leading-relaxed">
        <ProblemText text={problem.prompt} />
      </p>

      {problem.type === "multiple-choice" ? (
        <fieldset className="mt-4 space-y-2">
          <legend className="sr-only">Choose an answer</legend>
          {problem.choices.map((c, i) => (
            <label
              key={i}
              className={cn(
                "flex cursor-pointer items-start gap-2 rounded-md border border-border px-3 py-2 text-sm hover:bg-accent",
                choice === i && "border-primary bg-primary/5",
              )}
            >
              <input
                type="radio"
                name={`problem-${problem.id}`}
                checked={choice === i}
                onChange={() => {
                  setChoice(i);
                  setVerdict(null);
                }}
                className="mt-0.5"
              />
              <span>
                <ProblemText text={c} />
              </span>
            </label>
          ))}
        </fieldset>
      ) : (
        <div className="mt-4">
          <label className="block text-xs text-muted-foreground" htmlFor={`num-${problem.id}`}>
            Your answer (numeric)
          </label>
          <input
            id={`num-${problem.id}`}
            type="text"
            inputMode="decimal"
            value={numericInput}
            onChange={(e) => {
              setNumericInput(e.target.value);
              setVerdict(null);
            }}
            className="mt-1 w-32 rounded-md border border-input bg-background px-3 py-1.5 text-sm focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
          />
        </div>
      )}

      <div className="mt-4 flex items-center gap-3">
        <Button
          type="button"
          onClick={check}
          size="sm"
          disabled={problem.type === "multiple-choice" ? choice === null : numericInput.trim() === ""}
        >
          Check answer
        </Button>
        {verdict === "correct" ? (
          <span className="inline-flex items-center gap-1 text-sm font-medium text-success">
            <Check className="h-3.5 w-3.5" />
            Correct
          </span>
        ) : verdict === "wrong" ? (
          <span className="inline-flex items-center gap-1 text-sm font-medium text-destructive">
            <X className="h-3.5 w-3.5" />
            Not quite — try a hint
          </span>
        ) : null}
      </div>

      <HintProgression problem={problem} />
    </li>
  );
}
