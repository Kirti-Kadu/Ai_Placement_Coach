// import OpenAI from "openai";

// const openai = new OpenAI({
//   apiKey: process.env.OPENAI_API_KEY,
// });


import Groq from "groq-sdk";
import Interview from "../models/interview.js";

const groq = new Groq({
  apiKey: process.env.GROQ_API_KEY,
});


console.log(
  "Groq key:",
  process.env.GROQ_API_KEY?.substring(0, 8)
);

export const generateInterview = async (req, res) => {
  try {
    const { role, difficulty, count } = req.body;

    const questionCount = Number(count) || 5;

    const response = await groq.chat.completions.create({
      model: "llama-3.1-8b-instant",

      messages: [
        {
          role: "system",
          content:
            "You are an expert technical interviewer helping a college student prepare for software placement interviews.",
        },
        {
          role: "user",
          content: `
Generate exactly ${questionCount} ${difficulty} technical interview questions
for a ${role} candidate.

Requirements:
- Questions should be suitable for college placement interviews.
- Cover different topics relevant to the role.
- Do not repeat questions.
- Mix conceptual, practical and problem-solving questions.
- Keep each question clear and concise.

Return ONLY a valid JSON array.
Do not include markdown.
Do not include any explanations or extra text.

Format:
[
  {
    "question": "Question 1",
    "topic": "Topic 1"
  },
  {
    "question": "Question 2",
    "topic": "Topic 2"
  }
]
`,
        },
      ],
    });

    const content = response.choices[0].message.content;

    console.log("Groq generated:", content);

    let questions;

    try {
      questions = JSON.parse(content);
    } catch (parseError) {
      console.error("JSON parsing failed:", parseError);

      return res.status(500).json({
        message: "AI returned an invalid question format",
      });
    }

    res.json({
      questions,
    });

  } catch (error) {
    console.error(error);

    res.status(500).json({
      message: "Failed to generate interview questions",
    });
  }
};


export const evaluateAnswer = async (req, res) => {
  try {
    const { question, answer } = req.body;

    if (!question || !answer) {
      return res.status(400).json({
        message: "Question and answer are required",
      });
    }

    const response = await groq.chat.completions.create({
      model: "llama-3.1-8b-instant",

      messages: [
        {
          role: "system",
          content: `
You are an expert software placement interviewer.

Evaluate the candidate's answer and return ONLY valid JSON.

The JSON must have exactly these fields:

{
  "score": 8,
  "correctness": "Correct / Partially Correct / Incorrect",
  "feedback": "Short useful feedback",
  "missingPoints": [
    "Important point 1",
    "Important point 2"
  ],
  "betterAnswer": "A concise improved answer"
}

Score must be a number from 0 to 10.
missingPoints must always be an array.
Do not use markdown.
Do not add any text outside the JSON.
`,
        },
        {
          role: "user",
          content: `
Question:
${question}

Candidate Answer:
${answer}
`,
        },
      ],
    });

    const rawResponse =
      response.choices[0].message.content;

    console.log("AI Evaluation:", rawResponse);

    const evaluation = JSON.parse(rawResponse);

    res.json(evaluation);

  } catch (error) {
    console.error("Evaluation Error:", error);

    res.status(500).json({
      message: "Failed to evaluate answer",
    });
  }
};
export const saveInterview = async (req, res) => {
  try {
    const {
      role,
      difficulty,
      score,
      topicPerformance,
    } = req.body;

    if (
      !role ||
      !difficulty ||
      score === undefined
    ) {
      return res.status(400).json({
        message:
          "Role, difficulty and score are required",
      });
    }

    const interview = await Interview.create({
      userId: req.user.id,
      role,
      difficulty,
      score: Number(score),
      topicPerformance:
        topicPerformance || [],
    });

    res.status(201).json({
      message: "Interview saved successfully",
      interview,
    });
  } catch (error) {
    console.error(
      "Save Interview Error:",
      error
    );

    res.status(500).json({
      message: "Failed to save interview",
      error: error.message,
    });
  }
};