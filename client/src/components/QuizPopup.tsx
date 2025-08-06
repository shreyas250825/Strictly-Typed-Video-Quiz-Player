// client/src/components/QuizPopup.tsx

import React from "react";
import type { QuizQuestion } from "../types/quiz.ts";

interface Props {
  question: QuizQuestion;
  onSubmit: (selected: string) => void;
}

const QuizPopup: React.FC<Props> = ({ question, onSubmit }) => {
  return (
    <div style={{ backgroundColor: "white", padding: 20, borderRadius: 10 }}>
      <h3>{question.question}</h3>
      {question.options.map((opt) => (
        <button key={opt} onClick={() => onSubmit(opt)} style={{ display: "block", margin: "10px 0" }}>
          {opt}
        </button>
      ))}
    </div>
  );
};

export default QuizPopup;
