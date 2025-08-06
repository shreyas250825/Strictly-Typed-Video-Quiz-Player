// client/src/data/quizData.ts

import type { QuizQuestion } from "../types/quiz";

export const quizData: QuizQuestion [] = [
  {
    id: "q1",
    question: "What is the capital of France?",
    options: ["Paris", "Rome", "Berlin", "Madrid"],
    correctAnswer: "Paris",
  },
  {
    id: "q2",
    question: "Which language runs in a web browser?",
    options: ["Java", "C", "Python", "JavaScript"],
    correctAnswer: "JavaScript",
  },
  {
    id: "q3",
    question: "Which of the following is a frontend framework?",
    options: ["Django", "Flask", "React", "Laravel"],
    correctAnswer: "React",
  },
];
