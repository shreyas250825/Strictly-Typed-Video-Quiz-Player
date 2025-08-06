// server/src/routes/quizRoutes.ts

import express from "express";
import { logResponse } from "../controllers/quizController";

const router = express.Router();

router.post("/response", logResponse);

export default router;
