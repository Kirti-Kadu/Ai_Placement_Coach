import Interview from "../models/interview.js";

export const getWeakAreas = async (req, res) => {
  try {
    const userId = req.user.id;

    // Get all interviews of logged-in user
    const interviews = await Interview.find({
      userId,
    });

    if (interviews.length === 0) {
      return res.status(200).json({
        weakAreas: [],
        message:
          "Complete an AI interview to identify weak areas.",
      });
    }

    // Store topic scores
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

    // Calculate average score for every topic
    const topicScores = Object.entries(
      topicData
    ).map(([topic, data]) => {
      const average =
        data.totalScore / data.attempts;

      return {
        topic,
        averageScore: Number(
          average.toFixed(1)
        ),
        attempts: data.attempts,
      };
    });

    // Sort weakest → strongest
    topicScores.sort(
      (a, b) =>
        a.averageScore - b.averageScore
    );

    // Take top 3 weakest areas
    const weakAreas =
      topicScores.slice(0, 3);

    // Generate recommendations
    const recommendations =
      weakAreas.map((area) => {
        if (area.averageScore < 5) {
          return {
            topic: area.topic,
            recommendation:
              `Focus strongly on ${area.topic} fundamentals and practice basic interview questions.`,
          };
        }

        if (area.averageScore < 7) {
          return {
            topic: area.topic,
            recommendation:
              `Revise important ${area.topic} concepts and practice more interview questions.`,
          };
        }

        return {
          topic: area.topic,
          recommendation:
            `Your ${area.topic} performance is average. Practice advanced questions to improve further.`,
        };
      });

    res.status(200).json({
      weakAreas,
      recommendations,
      allTopics: topicScores,
    });
  } catch (error) {
    console.error(
      "Weak Area Error:",
      error
    );

    res.status(500).json({
      message:
        "Failed to analyze weak areas",
      error: error.message,
    });
  }
};