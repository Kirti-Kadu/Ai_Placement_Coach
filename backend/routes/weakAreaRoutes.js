import express from "express";

import {
  getWeakAreas,
} from "../controllers/weakAreaController.js";

import {
  isAuthenticated,
} from "../middlewares/auth.js";

const router = express.Router();

router.get(
  "/",
  isAuthenticated,
  getWeakAreas
);

export default router;