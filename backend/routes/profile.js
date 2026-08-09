import express from "express";
import { getProfile , updateProfile} from "../controllers/profile.js";
import { isAuthenticated } from "../middlewares/auth.js";
const router = express.Router();

router.get("/", isAuthenticated, getProfile);
router.put("/", isAuthenticated, updateProfile);

export default router;