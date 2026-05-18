interface BaseExamQuestion {
  id: string;
  prompt: string;
  points: number;
  explanation: string;
}

export interface MultipleChoiceExamQuestion extends BaseExamQuestion {
  type: "multiple-choice";
  choices: readonly string[];
  correctIndex: number;
}

export interface NumericExamQuestion extends BaseExamQuestion {
  type: "numeric";
  correctAnswer: number;
  tolerance: number;
}

export type ExamQuestion = MultipleChoiceExamQuestion | NumericExamQuestion;

export interface Exam {
  id: string;
  stageId: string;
  passThreshold: number;
  timeLimit: number | null;
  questions: ExamQuestion[];
}

export interface ExamAttempt {
  examId: string;
  startedAt: string;
  submittedAt: string;
  answers: Record<string, number | string>;
  score: number;
  passed: boolean;
}

export interface QuestionResult {
  id: string;
  correct: boolean;
  pointsEarned: number;
  pointsPossible: number;
}

export interface ExamResult {
  score: number;
  perQuestion: QuestionResult[];
  passed: boolean;
}
