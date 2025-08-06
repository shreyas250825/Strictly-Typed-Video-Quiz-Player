// client/src/services/api.ts

import axios from "axios";
import type { QuizResponse } from "../types/quiz";

const API_BASE = "http://localhost:5000/api/quiz"; // change to Render URL after deploy

export const sendResponse = async (response: QuizResponse) => {
  try {
    await axios.post(`${API_BASE}/response`, response);
    console.log(" Response sent to backend");
  } catch (error) {
    console.error(" Failed to send response:", error);
  }
};
