import Roadmap from "../models/roadmap.js";
import { Subject } from "../models/subject.js";
import { Task } from "../models/tasks.js";
import { generateWithGroq } from "../utils/groq.js";

export const generateRoadmap = async (req, res) => {
  try {
    console.log("Roadmap request:", req.body);

    const {
      goal,
      level,
      duration,
      preparationData,
    } = req.body;

    if (!goal || !level || !duration) {
      return res.status(400).json({
        message: "All fields are required",
      });
    }

    // ==========================================
    // GET USER'S SUBJECTS
    // ==========================================

    const subjects = await Subject.find({
      userId: req.user.id,
    });

    // ==========================================
    // GET USER'S TASKS
    // ==========================================

    const tasks = await Task.find({
      userId: req.user.id,
    });

    // ==========================================
    // PREPARATION STATISTICS
    // ==========================================

    const totalTasks = tasks.length;

    const completedTasks = tasks.filter(
      (task) => task.completed
    ).length;

    const pendingTasks =
      totalTasks - completedTasks;

    const completionPercentage =
      totalTasks === 0
        ? 0
        : Math.round(
            (completedTasks / totalTasks) * 100
          );

    // ==========================================
    // SUBJECT INFORMATION
    // ==========================================

    const subjectNames = subjects.map(
      (subject) => subject.name
    );

    // ==========================================
    // TASK INFORMATION
    // ==========================================

    const taskInformation = tasks.map((task) => ({
      title: task.title,
      priority: task.priority,
      deadline: task.deadline,
      completed: task.completed,
    }));

    // ==========================================
    // INTERVIEW INFORMATION
    // ==========================================

    const interviewCount =
      preparationData?.interviewCount || 0;

    const averageInterviewScore =
      preparationData?.averageInterviewScore || 0;

    const interviewHistory =
      preparationData?.interviewHistory || [];

    // ==========================================
    // AI PROMPT
    // ==========================================

    const prompt = `
You are an expert AI placement preparation mentor.

Create a personalized placement preparation roadmap
for the student.

========================================
STUDENT GOAL
========================================

${goal}

Current Level:
${level}

Preparation Duration:
${duration} days


========================================
CURRENT SUBJECTS
========================================

${subjectNames.length > 0
  ? subjectNames.join(", ")
  : "No subjects added yet"
}


========================================
TASK PROGRESS
========================================

Total Tasks:
${totalTasks}

Completed Tasks:
${completedTasks}

Pending Tasks:
${pendingTasks}

Completion:
${completionPercentage}%


========================================
CURRENT TASKS
========================================

${taskInformation.length > 0
  ? JSON.stringify(taskInformation, null, 2)
  : "No tasks available"}


========================================
INTERVIEW PERFORMANCE
========================================

Interviews Completed:
${interviewCount}

Average Interview Score:
${averageInterviewScore}/10

Interview History:
${JSON.stringify(interviewHistory, null, 2)}


========================================
IMPORTANT INSTRUCTIONS
========================================

Analyze ALL the information above.

Do NOT create a generic roadmap.

The roadmap must be personalized according to:

- Student's goal
- Current skill level
- Existing subjects
- Pending tasks
- Completed tasks
- Task completion percentage
- Interview performance

Identify areas where the student needs improvement.

Give higher priority to:

1. Important pending tasks
2. Weak interview areas
3. Core placement subjects
4. DSA and technical interview preparation
5. Topics related to the student's target role


========================================
ROADMAP FORMAT
========================================

Create a ${duration}-day roadmap.

Divide the roadmap into weeks.

For EVERY WEEK provide:

### Main Goal

### Technical Topics

### DSA Practice

### Interview Preparation

### Tasks To Complete

### Expected Outcome


========================================
ALSO INCLUDE
========================================

### Weak Areas

Identify the student's weakest preparation areas.

### Priority Topics

List the topics that should be studied first.

### Daily Study Strategy

Give a realistic daily study routine.

### Mock Interview Strategy

Suggest how frequently mock interviews should be taken.

### Revision Strategy

Explain how the student should revise.

### Final Placement Strategy

Give final preparation steps before placement interviews.


Make the roadmap practical and achievable.

Use clear headings and bullet points.

Do not mention that you are an AI.
`;

    console.log(
      "Generating personalized roadmap with Groq..."
    );

    // ==========================================
    // GENERATE ROADMAP
    // ==========================================

    const aiResponse =
      await generateWithGroq(prompt);

    // ==========================================
    // SAVE ROADMAP
    // ==========================================

    const roadmap = await Roadmap.create({
      userId: req.user.id,
      goal,
      level,
      duration,
      roadmap: aiResponse,
    });

    // ==========================================
    // RESPONSE
    // ==========================================

    res.status(201).json({
      ...roadmap.toObject(),

      preparationStats: {
        totalSubjects: subjects.length,
        totalTasks,
        completedTasks,
        pendingTasks,
        completionPercentage,
        interviewCount,
        averageInterviewScore,
      },
    });

  } catch (error) {
    console.error(
      "Roadmap Generation Error:",
      error
    );

    res.status(500).json({
      message: "Failed to generate roadmap",
      error: error.message,
    });
  }
};