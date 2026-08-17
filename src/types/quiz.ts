import { QuestionItem } from "./questions";

export type QuizMode = "config" | "active" | "results";

export interface UserAnswerRecord {
  selectedMcqOption?: number;
  writtenAnswer?: string;
  selfMarked?: "mastered" | "needs_review";
}

export type UserAnswersMap = Record<string, UserAnswerRecord>;

export interface QuizScoreSummary {
  mcqCorrect: number;
  mcqTotal: number;
  mcqPercentage: number;
  writtenCount: number;
  writtenSelfReviewedCount: number;
}

export interface QuizEngineProps {
  questions: QuestionItem[];
  onResetConfig?: () => void;
}
