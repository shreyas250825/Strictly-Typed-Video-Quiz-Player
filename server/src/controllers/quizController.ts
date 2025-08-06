// server/src/controllers/quizController.ts

import { Request, Response } from "express";
import QuizResponse from "../models/QuizResponse";

export const logResponse = async (req: Request, res: Response) => {
  try {
    console.log("📥 Incoming quiz response:", req.body); // Add this line
    
    const { questionId, selectedOption, isCorrect, timestamp } = req.body;
    
    const newResponse = new QuizResponse({
      questionId,
      selectedOption,
      isCorrect,
      timestamp,
    });

    await newResponse.save();
    res.status(201).json({ message: "Response logged successfully" });
  } catch (error) {
    res.status(500).json({ message: "Failed to log response", error });
  }
};
