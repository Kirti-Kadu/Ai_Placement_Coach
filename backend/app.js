import "dotenv/config";
import express, { urlencoded } from 'express';
import subjectRouter from './routes/subject.js';
import taskRouter from './routes/tasks.js';
import cors from "cors";
import authRouter from './routes/auth.js';
import profileRouter from "./routes/profile.js";
import dashboardRouter from "./routes/dashboard.js";
import roadmapRoutes from "./routes/roadmap.js";
import interviewRoutes from "./routes/interviewRoutes.js";
import readinessRoutes from "./routes/readinessRoutes.js"
import weakAreaRoutes from "./routes/weakAreaRoutes.js";
import recommendationRoutes from "./routes/recommendationRoutes.js";

// import aiTestRoutes from "./routes/aiTestRoutes.js";
// import dotenv from "dotenv";
// dotenv.config();



// config({
//   path: "./data/config.env",
// })

console.log(
  "Groq key loaded:",
  process.env.GROQ_API_KEY
    ? "YES"
    : "NO"
);

export const app = express();

app.use(
  cors({
    origin: "http://localhost:5173",
    credentials: true,
  })
);

app.use(express.json());
app.use(express.urlencoded({extended:true}));
app.use('/api/subjects',subjectRouter);
app.use('/api/tasks', taskRouter);
app.use("/api/dashboard", dashboardRouter);
app.use("/api/profile", profileRouter);
app.use('/api/auth', authRouter);
app.use("/api/roadmap", roadmapRoutes);

app.use("/api/interview", interviewRoutes);

app.use(
  "/api/readiness",
  readinessRoutes
);

app.use(
  "/api/weak-areas",
  weakAreaRoutes
);



app.use(
  "/api/recommendations",
  recommendationRoutes
);

// app.use("/api/ai", aiTestRoutes);

app.get("/", (req, res) => {
  res.send("Backend is running");
});
