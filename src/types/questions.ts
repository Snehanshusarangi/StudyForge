export type QuestionType = "mcq" | "short" | "long" | "mixed";
export type QuestionDifficulty = "easy" | "medium" | "hard";
export type QuestionCount = 5 | 10 | 15;

export interface BaseQuestion {
  id: string;
  type: "mcq" | "short" | "long";
  question: string;
  explanation: string;
}

export interface MCQQuestion extends BaseQuestion {
  type: "mcq";
  options: [string, string, string, string];
  correctAnswerIndex: number;
}

export interface ShortAnswerQuestion extends BaseQuestion {
  type: "short";
  modelAnswer: string;
  keyPoints?: string[];
}

export interface LongAnswerQuestion extends BaseQuestion {
  type: "long";
  modelAnswer: string;
  expectedAnswerPoints: string[];
}

export type QuestionItem = MCQQuestion | ShortAnswerQuestion | LongAnswerQuestion;

export interface GenerateQuestionsRequest {
  text: string;
  type: QuestionType;
  difficulty: QuestionDifficulty;
  count: QuestionCount;
}

export interface GenerateQuestionsResponse {
  success: boolean;
  questions?: QuestionItem[];
  type?: QuestionType;
  difficulty?: QuestionDifficulty;
  count?: number;
  truncated?: boolean;
  modelUsed?: string;
  error?: string;
}
