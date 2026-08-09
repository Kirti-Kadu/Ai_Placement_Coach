import Interview from "../models/interview.js";
import { Task } from "../models/tasks.js";
import { generateWithGroq } from "../utils/groq.js";

export const getRecommendations = async (req, res) => {
  try {
    const userId = req.user.id;

    const interviews = await Interview.find({
      userId,
    }).sort({
      createdAt: -1,
    });

    const tasks = await Task.find({
      userId,
    });

    if (interviews.length === 0) {
      return res.status(200).json({
        recommendations: [],
        message:
          "Complete an AI interview to receive personalized recommendations.",
      });
    }

    // ================================
    // COLLECT TOPIC PERFORMANCE
    // ================================

    const topicData = {};

    interviews.forEach((interview) => {
      (interview.topicPerformance || []).forEach(
        (item) => {
          if (!item.topic) return;

          if (!topicData[item.topic]) {
            topicData[item.topic] = {
              totalScore: 0,
              attempts: 0,
            };
          }

          topicData[item.topic].totalScore +=
            Number(item.score) || 0;

          topicData[item.topic].attempts += 1;
        }
      );
    });

    const topicScores = Object.entries(
      topicData
    ).map(([topic, data]) => ({
      topic,
      averageScore: Number(
        (
          data.totalScore /
          data.attempts
        ).toFixed(1)
      ),
    }));

    // Weakest topics first
    topicScores.sort(
      (a, b) =>
        a.averageScore -
        b.averageScore
    );

    const weakTopics =
      topicScores.slice(0, 5);

    // ================================
    // TASK INFORMATION
    // ================================

    const pendingTasks = tasks
      .filter((task) => !task.completed)
      .slice(0, 10)
      .map((task) => ({
        title: task.title,
        priority: task.priority,
        deadline: task.deadline,
      }));

    // ================================
    // AI PROMPT
    // ================================

    const prompt = `
You are an expert software placement mentor.

Analyze this student's preparation data.

Weak interview topics:
${JSON.stringify(weakTopics)}

Pending tasks:
${JSON.stringify(pendingTasks)}

Create 3-5 highly practical personalized recommendations.

Focus on:
- Weak interview topics
- What the student should study
- What they should practice
- What interview activity they should do next
- Prioritize the most important weakness

Keep recommendations concise and actionable.

Return ONLY valid JSON.

Format:
[
  {
    "title": "Short recommendation title",
    "topic": "Topic",
    "action": "Specific action the student should take",
    "priority": "High"
  }
]
`;

    const aiResponse =
      await generateWithGroq(prompt);

    let recommendations;

    try {
      recommendations =
        JSON.parse(aiResponse);
    } catch (error) {
      console.error(
        "Recommendation JSON Error:",
        error
      );

      return res.status(500).json({
        message:
          "AI returned invalid recommendation format",
      });
    }

    res.status(200).json({
      recommendations,
    });
  } catch (error) {
    console.error(
      "Recommendation Error:",
      error
    );

    res.status(500).json({
      message:
        "Failed to generate recommendations",
      error: error.message,
    });
  }
};