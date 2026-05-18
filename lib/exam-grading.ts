import type { Exam, ExamResult, QuestionResult } from "@/types/exam";

export type ExamAnswers = Record<string, number | string | null | undefined>;

export function gradeQuestion(
  question: Exam["questions"][number],
  answer: number | string | null | undefined,
): QuestionResult {
  let correct = false;
  if (question.type === "multiple-choice") {
    correct = typeof answer === "number" && answer === question.correctIndex;
  } else {
    const num = typeof answer === "number" ? answer : Number(answer);
    if (Number.isFinite(num) && answer !== "" && answer !== null && answer !== undefined) {
      correct = Math.abs(num - question.correctAnswer) <= question.tolerance;
    }
  }
  return {
    id: question.id,
    correct,
    pointsEarned: correct ? question.points : 0,
    pointsPossible: question.points,
  };
}

export function gradeExam(exam: Exam, answers: ExamAnswers): ExamResult {
  const perQuestion = exam.questions.map((q) => gradeQuestion(q, answers[q.id]));
  const earned = perQuestion.reduce((acc, r) => acc + r.pointsEarned, 0);
  const possible = perQuestion.reduce((acc, r) => acc + r.pointsPossible, 0);
  const score = possible === 0 ? 0 : earned / possible;
  return {
    score,
    perQuestion,
    passed: score >= exam.passThreshold,
  };
}
