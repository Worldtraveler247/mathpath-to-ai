import { describe, expect, it } from "vitest";
import { gradeExam, gradeQuestion, type ExamAnswers } from "./exam-grading";
import type { Exam, MultipleChoiceExamQuestion, NumericExamQuestion } from "@/types/exam";

const mcQ: MultipleChoiceExamQuestion = {
  id: "mc-1",
  type: "multiple-choice",
  prompt: "Pick A",
  choices: ["A", "B"],
  correctIndex: 0,
  points: 1,
  explanation: "A is correct because.",
};

const numQ: NumericExamQuestion = {
  id: "num-1",
  type: "numeric",
  prompt: "Compute 2+2",
  correctAnswer: 4,
  tolerance: 0.001,
  points: 1,
  explanation: "Basic arithmetic.",
};

describe("gradeQuestion: multiple-choice", () => {
  it("marks correct index correct", () => {
    expect(gradeQuestion(mcQ, 0).correct).toBe(true);
  });
  it("marks wrong index wrong", () => {
    expect(gradeQuestion(mcQ, 1).correct).toBe(false);
  });
  it("marks missing answer wrong", () => {
    expect(gradeQuestion(mcQ, undefined).correct).toBe(false);
  });
});

describe("gradeQuestion: numeric", () => {
  it("accepts exact answer", () => {
    expect(gradeQuestion(numQ, 4).correct).toBe(true);
  });
  it("accepts answer within tolerance", () => {
    expect(gradeQuestion({ ...numQ, tolerance: 0.5 }, 4.4).correct).toBe(true);
  });
  it("rejects answer outside tolerance", () => {
    expect(gradeQuestion({ ...numQ, tolerance: 0.1 }, 4.5).correct).toBe(false);
  });
  it("accepts string-typed numeric input", () => {
    expect(gradeQuestion(numQ, "4").correct).toBe(true);
  });
  it("accepts negative numbers", () => {
    const q: NumericExamQuestion = { ...numQ, correctAnswer: -3 };
    expect(gradeQuestion(q, "-3").correct).toBe(true);
  });
  it("accepts scientific notation", () => {
    const q: NumericExamQuestion = { ...numQ, correctAnswer: 100 };
    expect(gradeQuestion(q, "1e2").correct).toBe(true);
  });
  it("rejects NaN / blank / non-numeric input", () => {
    expect(gradeQuestion(numQ, "abc").correct).toBe(false);
    expect(gradeQuestion(numQ, "").correct).toBe(false);
    expect(gradeQuestion(numQ, null).correct).toBe(false);
  });
});

describe("gradeExam", () => {
  const exam: Exam = {
    id: "exam-test",
    stageId: "test",
    passThreshold: 0.8,
    timeLimit: null,
    questions: [mcQ, numQ, { ...mcQ, id: "mc-2" }, { ...numQ, id: "num-2" }, { ...mcQ, id: "mc-3" }],
  };

  it("returns score = correct/total and passed=true at threshold", () => {
    const answers: ExamAnswers = {
      "mc-1": 0,
      "num-1": 4,
      "mc-2": 0,
      "num-2": 4,
      "mc-3": 0,
    };
    const result = gradeExam(exam, answers);
    expect(result.score).toBe(1);
    expect(result.passed).toBe(true);
  });

  it("fails just below threshold", () => {
    const answers: ExamAnswers = {
      "mc-1": 0,
      "num-1": 4,
      "mc-2": 0,
      "num-2": 4,
      "mc-3": 1,
    };
    const result = gradeExam(exam, answers);
    expect(result.score).toBe(0.8);
    expect(result.passed).toBe(true);
  });

  it("fails when below threshold", () => {
    const answers: ExamAnswers = {
      "mc-1": 0,
      "num-1": 4,
      "mc-2": 1,
      "num-2": 999,
      "mc-3": 1,
    };
    const result = gradeExam(exam, answers);
    expect(result.score).toBe(0.4);
    expect(result.passed).toBe(false);
  });
});
