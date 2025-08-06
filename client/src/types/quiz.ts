// client/src/types/quiz.ts

export interface QuizQuestion {
  id: string;
  question: string;
  options: string[];
  correctAnswer: string;
}

export interface QuizResponse {
  questionId: string;
  selectedOption: string;
  isCorrect: boolean;
  timestamp: number;
}

