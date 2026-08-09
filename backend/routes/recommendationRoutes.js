import express from "express";

import {
  getRecommendations,
} from "../controllers/recommendationController.js";

import {
  isAuthenticated,
} from "../middlewares/auth.js";

const router = express.Router();

router.get(
  "/",
  isAuthenticated,
  getRecommendations
);

export default router;