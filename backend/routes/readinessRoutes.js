import express from "express";
import { getReadinessScore } from "../controllers/readinessController.js";
import {
  isAuthenticated,
} from "../middlewares/auth.js";

const router = express.Router();

router.get("/", isAuthenticated,getReadinessScore);

export default router;