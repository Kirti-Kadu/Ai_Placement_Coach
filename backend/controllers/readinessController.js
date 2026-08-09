import { Subject } from "../models/subject.js";
import { Task } from "../models/tasks.js";
import Interview from "../models/interview.js";

export const getReadinessScore = async (req, res) => {
  try {
    const userId = req.user.id;

    // ==========================================
    // GET USER SUBJECTS
    // ==========================================

    const subjects = await Subject.find({
      userId,
    });

    // ==========================================
    // GET USER TASKS
    // ==========================================

    const tasks = await Task.find({
      userId,
    });

    const totalTasks = tasks.length;

    const completedTasks = tasks.filter(
      (task) => task.completed
    ).length;

    // ==========================================
    // TASK PROGRESS
    // ==========================================

    const taskProgress =
      totalTasks === 0
        ? 0
        : Math.round(
            (completedTasks / totalTasks) * 100
          );

    // ==========================================
    // INTERVIEW DATA
    // ==========================================

    /*
      We are reading the interview history
      saved by InterviewCoach.
    */

    const interviewHistory =
  await Interview.find({
    userId,
  }).sort({
    createdAt: -1,
  });

    const interviewCount =
  interviewHistory.length;

let averageInterviewScore = 0;

if (interviewCount > 0) {
  const totalInterviewScore =
    interviewHistory.reduce(
      (total, interview) =>
        total + Number(interview.score || 0),
      0
    );

  averageInterviewScore =
    totalInterviewScore /
    interviewCount;
}

const interviewPerformance =
  Math.round(
    averageInterviewScore * 10
  );

    // ==========================================
    // SUBJECT COVERAGE
    // ==========================================

    /*
      More subjects means broader preparation.
      We cap this at 10 subjects.
    */

    const subjectCoverage = Math.min(
      subjects.length * 10,
      100
    );

    // ==========================================
    // CONSISTENCY
    // ==========================================

    let consistency = 0;

    if (interviewCount >= 5) {
      consistency = 100;
    } else {
      consistency = interviewCount * 20;
    }

    // ==========================================
    // FINAL SCORE
    // ==========================================

    const readinessScore = Math.round(
      taskProgress * 0.4 +
      interviewPerformance * 0.35 +
      subjectCoverage * 0.15 +
      consistency * 0.1
    );

    // ==========================================
    // PERFORMANCE LEVEL
    // ==========================================

    let level;
    let message;
    let color;

    if (readinessScore >= 80) {
      level = "Excellent";
      message =
        "You are highly prepared. Focus on advanced topics and mock interviews.";
      color = "green";
    } else if (readinessScore >= 60) {
      level = "Good";
      message =
        "Good progress. Strengthen your weak areas and continue practicing.";
      color = "blue";
    } else if (readinessScore >= 40) {
      level = "Developing";
      message =
        "You are making progress. Focus on consistency and fundamentals.";
      color = "orange";
    } else {
      level = "Needs Improvement";
      message =
        "Build a consistent preparation routine and complete your pending tasks.";
      color = "red";
    }

    // ==========================================
    // RESPONSE
    // ==========================================

    res.status(200).json({
      readinessScore,

      level,

      message,

      color,

      breakdown: {
        taskProgress,
        interviewPerformance,
        subjectCoverage,
        consistency,
      },

      statistics: {
        totalSubjects: subjects.length,
        totalTasks,
        completedTasks,
        pendingTasks:
          totalTasks - completedTasks,
        interviewCount,
        averageInterviewScore:
          Number(averageInterviewScore.toFixed(1)),
      },
    });
  } catch (error) {
    console.error(
      "Readiness Score Error:",
      error
    );

    res.status(500).json({
      message:
        "Failed to calculate readiness score",
      error: error.message,
    });
  }
};