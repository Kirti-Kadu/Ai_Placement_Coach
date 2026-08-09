import express from "express";

import {
  generateInterview,
  evaluateAnswer,
  saveInterview,
} from "../controllers/interviewController.js";

import { isAuthenticated } from "../middlewares/auth.js";

const router = express.Router();

router.post(
  "/generate",
  generateInterview
);

router.post(
  "/evaluate",
  evaluateAnswer
);

router.post(
  "/save",
  isAuthenticated,
  saveInterview
);

export default router;