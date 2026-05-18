"use client";

import { Check, X } from "lucide-react";
import { cn } from "@/lib/utils";
import { ProblemText } from "@/components/shared/Math";
import type { ExamQuestion as ExamQ } from "@/types/exam";

interface Props {
  question: ExamQ;
  index: number;
  answer: number | string | null | undefined;
  onAnswer?: (value: number | string) => void;
  readOnly?: boolean;
  isCorrect?: boolean;
}

export function ExamQuestion({
  question,
  index,
  answer,
  onAnswer,
  readOnly = false,
  isCorrect,
}: Props) {
  return (
    <li
      className={cn(
        "rounded-lg border border-border bg-card/40 p-5",
        readOnly && isCorrect === true && "border-success/40",
        readOnly && isCorrect === false && "border-destructive/40",
      )}
    >
      <div className="mb-3 flex items-center gap-3">
        <span className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
          Question {index + 1}
        </span>
        {readOnly && isCorrect === true ? (
          <span className="inline-flex items-center gap-1 text-xs font-medium text-success">
            <Check className="h-3 w-3" />
            Correct
          </span>
        ) : null}
        {readOnly && isCorrect === false ? (
          <span className="inline-flex items-center gap-1 text-xs font-medium text-destructive">
            <X className="h-3 w-3" />
            Incorrect
          </span>
        ) : null}
      </div>

      <p className="leading-relaxed">
        <ProblemText text={question.prompt} />
      </p>

      {question.type === "multiple-choice" ? (
        <fieldset className="mt-4 space-y-2" disabled={readOnly}>
          <legend className="sr-only">Choose an answer</legend>
          {question.choices.map((c, i) => {
            const isSelected = answer === i;
            const isCorrectChoice =
              readOnly && i === question.correctIndex;
            const isWrongSelected =
              readOnly && isSelected && !isCorrectChoice;
            return (
              <label
                key={i}
                className={cn(
                  "flex items-start gap-2 rounded-md border border-border px-3 py-2 text-sm",
                  !readOnly && "cursor-pointer hover:bg-accent",
                  !readOnly && isSelected && "border-primary bg-primary/5",
                  isCorrectChoice && "border-success bg-success/10",
                  isWrongSelected && "border-destructive bg-destructive/10",
                )}
              >
                <input
                  type="radio"
                  name={`exam-q-${question.id}`}
                  checked={isSelected}
                  onChange={() => onAnswer?.(i)}
                  disabled={readOnly}
                  className="mt-0.5"
                />
                <span>
                  <ProblemText text={c} />
                </span>
              </label>
            );
          })}
        </fieldset>
      ) : (
        <div className="mt-4">
          <label
            className="block text-xs text-muted-foreground"
            htmlFor={`exam-num-${question.id}`}
          >
            Your answer (numeric)
          </label>
          <input
            id={`exam-num-${question.id}`}
            type="text"
            inputMode="decimal"
            value={answer == null ? "" : String(answer)}
            onChange={(e) => onAnswer?.(e.target.value)}
            disabled={readOnly}
            className="mt-1 w-32 rounded-md border border-input bg-background px-3 py-1.5 text-sm focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary disabled:opacity-60"
          />
          {readOnly ? (
            <p className="mt-1 text-xs text-muted-foreground">
              Correct answer:{" "}
              <span className="font-medium text-foreground">
                {question.correctAnswer}
              </span>
              {question.tolerance > 0 ? (
                <span> (±{question.tolerance})</span>
              ) : null}
            </p>
          ) : null}
        </div>
      )}

      {readOnly ? (
        <div className="mt-4 rounded-md border border-border bg-muted/30 p-3 text-sm leading-relaxed">
          <span className="font-medium text-foreground">Why:</span>{" "}
          <ProblemText text={question.explanation} />
        </div>
      ) : null}
    </li>
  );
}
