// client/src/App.tsx

import { useEffect, useRef, useState } from "react";
import "./App.css";
import { quizData } from "./data/quizData";
import  QuizPopup from "./components/QuizPopup";
import type { QuizResponse } from "./types/quiz";
import { sendResponse } from "./services/api"; // client/src/services/api.ts

function App() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [currentQuizIndex, setCurrentQuizIndex] = useState<number | null>(null);
  const [_responses, setResponses] = useState<QuizResponse[]>([]);
  const [pausedAt, setPausedAt] = useState<number[]>([]);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const handleTimeUpdate = () => {
      const percent = (video.currentTime / video.duration) * 100;

      if (percent >= 25 && !pausedAt.includes(25)) {
        pauseAndShowQuiz(0, 25);
      } else if (percent >= 50 && !pausedAt.includes(50)) {
        pauseAndShowQuiz(1, 50);
      } else if (percent >= 75 && !pausedAt.includes(75)) {
        pauseAndShowQuiz(2, 75);
      }
    };

    video.addEventListener("timeupdate", handleTimeUpdate);
    return () => video.removeEventListener("timeupdate", handleTimeUpdate);
  }, [pausedAt]);

  const pauseAndShowQuiz = (index: number, percent: number) => {
    const video = videoRef.current;
    if (!video) return;
    video.pause();
    setCurrentQuizIndex(index);
    setPausedAt((prev) => [...prev, percent]);
  };

  const handleAnswerSubmit = (selected: string) => {
    if (currentQuizIndex === null) return;

    const question = quizData[currentQuizIndex];
    const isCorrect = selected === question.correctAnswer;

    const response: QuizResponse = {
      questionId: question.id,
      selectedOption: selected,
      isCorrect,
      timestamp: videoRef.current?.currentTime || 0,
    };

    setResponses((prev) => [...prev, response]);
    sendResponse(response); // Send response to backend
    setCurrentQuizIndex(null);
    videoRef.current?.play();
  };

  return (
    <div style={{ textAlign: "center", marginTop: 20 }}>
      <h1>Strictly Typed Video Quiz Player</h1>
      <video ref={videoRef} width="600" controls>
        <source src="https://www.w3schools.com/html/mov_bbb.mp4" type="video/mp4" />
        Your browser does not support HTML video.
      </video>

      {currentQuizIndex !== null && (
        <div className="popup">
          <QuizPopup question={quizData[currentQuizIndex]} onSubmit={handleAnswerSubmit} />
        </div>
      )}
    </div>
  );
}

export default App;
