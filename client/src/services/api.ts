// client/src/services/api.ts

import type { QuizResponse } from "../types/quiz";

const API_URL = import.meta.env.VITE_API_URL;

export const sendResponse = async (response: QuizResponse) => {
  try {
    const res = await fetch(`${API_URL}/api/quiz/response`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(response),
    });

    if (!res.ok) {
      const error = await res.text();
      throw new Error(error);
    }

    const data = await res.json();
    console.log("✅ Response sent:", data);
    return data;
  } catch (error) {
    console.error(" Error sending response:", error);
  }
};
