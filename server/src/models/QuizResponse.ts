// server/src/models/QuizResponse.ts

import mongoose from "mongoose";

const QuizResponseSchema = new mongoose.Schema({
  questionId: String,
  selectedOption: String,
  isCorrect: Boolean,
  timestamp: Number,
});

export default mongoose.model("QuizResponse", QuizResponseSchema);
