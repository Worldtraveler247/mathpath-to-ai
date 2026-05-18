"use client";

import { useState } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { gradeExam, type ExamAnswers } from "@/lib/exam-grading";
import { useProgressStore } from "@/stores/useProgressStore";
import type { Exam, ExamResult } from "@/types/exam";
import type { Stage } from "@/types/curriculum";
import { ExamQuestion } from "./ExamQuestion";
import { ExamResults } from "./ExamResults";

interface Props {
  exam: Exam;
  stage: Stage;
}

export function ExamRunner({ exam, stage }: Props) {
  const [answers, setAnswers] = useState<ExamAnswers>({});
  const [result, setResult] = useState<ExamResult | null>(null);
  const recordAttempt = useProgressStore((s) => s.recordExamAttempt);

  const allAnswered = exam.questions.every((q) => {
    const a = answers[q.id];
    if (q.type === "multiple-choice") return typeof a === "number";
    return a !== undefined && a !== null && String(a).trim() !== "";
  });

  function setAnswer(questionId: string, value: number | string) {
    setAnswers((prev) => ({ ...prev, [questionId]: value }));
  }

  function submit() {
    const r = gradeExam(exam, answers);
    setResult(r);
    recordAttempt(stage.id, r.score, r.passed);
    if (typeof window !== "undefined") {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  }

  function retake() {
    setAnswers({});
    setResult(null);
    if (typeof window !== "undefined") {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  }

  if (result) {
    return (
      <ExamResults
        exam={exam}
        stage={stage}
        answers={answers}
        result={result}
        onRetake={retake}
      />
    );
  }

  return (
    <div>
      <header className="mb-8 border-b border-border pb-6">
        <Link
          href={`/stage/${stage.id}`}
          className="text-xs text-muted-foreground hover:text-foreground"
        >
          ← Back to stage
        </Link>
        <h1 className="mt-2 text-3xl font-semibold tracking-tight md:text-4xl">
          {stage.title} — Mastery Exam
        </h1>
        <p className="mt-2 text-sm text-muted-foreground">
          {exam.questions.length} questions ·{" "}
          {Math.round(exam.passThreshold * 100)}% to pass · untimed · unlimited
          retakes
        </p>
      </header>

      <ol className="space-y-4">
        {exam.questions.map((q, i) => (
          <ExamQuestion
            key={q.id}
            question={q}
            index={i}
            answer={answers[q.id]}
            onAnswer={(v) => setAnswer(q.id, v)}
          />
        ))}
      </ol>

      <div className="mt-8 border-t border-border pt-6">
        <Button onClick={submit} disabled={!allAnswered} size="lg">
          Submit exam
        </Button>
        {!allAnswered ? (
          <p className="mt-2 text-xs text-muted-foreground">
            Answer all {exam.questions.length} questions before submitting.
          </p>
        ) : null}
      </div>
    </div>
  );
}
