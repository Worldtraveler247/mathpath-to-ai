"use client";

import Link from "next/link";
import { useState } from "react";
import { AlertCircle, ArrowRight, RotateCcw, Trophy } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { CURRICULUM } from "@/lib/curriculum";
import type { ExamAnswers } from "@/lib/exam-grading";
import type { Exam, ExamResult as ExamResultType } from "@/types/exam";
import type { Stage } from "@/types/curriculum";
import { ExamQuestion } from "./ExamQuestion";
import { ExamRetakeDialog } from "./ExamRetakeDialog";

interface Props {
  exam: Exam;
  stage: Stage;
  answers: ExamAnswers;
  result: ExamResultType;
  onRetake: () => void;
}

export function ExamResults({ exam, stage, answers, result, onRetake }: Props) {
  const [retakeOpen, setRetakeOpen] = useState(false);
  const next = CURRICULUM.find((s) => s.order === stage.order + 1);
  const scorePercent = Math.round(result.score * 100);
  const passThresholdPercent = Math.round(exam.passThreshold * 100);
  const correctCount = result.perQuestion.filter((r) => r.correct).length;

  return (
    <div>
      <header
        className={cn(
          "mb-8 rounded-lg p-6",
          result.passed
            ? "border border-success/40 bg-success/5"
            : "border border-destructive/40 bg-destructive/5",
        )}
      >
        <div className="flex items-start gap-4">
          {result.passed ? (
            <Trophy className="mt-1 h-10 w-10 shrink-0 text-success" />
          ) : (
            <AlertCircle className="mt-1 h-10 w-10 shrink-0 text-destructive" />
          )}
          <div className="flex-1">
            <h1 className="text-2xl font-semibold tracking-tight">
              {result.passed ? "Stage cleared" : "Not quite there yet"}
            </h1>
            <p className="mt-1 text-muted-foreground">
              You scored{" "}
              <span className="font-medium text-foreground">
                {scorePercent}%
              </span>{" "}
              ({correctCount} of {exam.questions.length}). Passing is{" "}
              {passThresholdPercent}%.
            </p>
            <div className="mt-4 flex flex-wrap gap-2">
              {result.passed && next ? (
                <Button asChild>
                  <Link href={`/stage/${next.id}`}>
                    Continue to {next.title}
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
              ) : null}
              <Button
                variant={result.passed ? "outline" : "default"}
                onClick={() => setRetakeOpen(true)}
              >
                <RotateCcw className="mr-2 h-4 w-4" />
                Retake exam
              </Button>
              <Button asChild variant="ghost">
                <Link href={`/stage/${stage.id}`}>Back to stage</Link>
              </Button>
            </div>
          </div>
        </div>
      </header>

      <section>
        <h2 className="mb-3 text-sm font-medium uppercase tracking-wider text-muted-foreground">
          Review
        </h2>
        <ol className="space-y-4">
          {exam.questions.map((q, i) => {
            const r = result.perQuestion[i];
            return (
              <ExamQuestion
                key={q.id}
                question={q}
                index={i}
                answer={answers[q.id]}
                readOnly
                isCorrect={r?.correct}
              />
            );
          })}
        </ol>
      </section>

      <ExamRetakeDialog
        open={retakeOpen}
        onOpenChange={setRetakeOpen}
        onConfirm={onRetake}
      />
    </div>
  );
}
