import { GoogleGenAI } from "@google/genai";

console.log("KEY =", process.env.GEMINI_API_KEY);

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
});

export const generateWithGemini = async (prompt) => {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: prompt,
    });

    console.log(response);

    return response.text;
  } catch (e) {
    console.error("Gemini Error:", e);
    throw e;
  }
};