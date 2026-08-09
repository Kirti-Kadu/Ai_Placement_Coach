import express from "express";

import { generateRoadmap } from "../controllers/roadmap.js";
import { isAuthenticated } from "../middlewares/auth.js";

const router = express.Router();

router.post(
  "/generate",
  isAuthenticated,
  generateRoadmap
);

export default router;