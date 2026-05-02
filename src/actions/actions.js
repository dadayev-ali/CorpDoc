"use server";
import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({
  apiKey: process.env.GOOGLE_API_KEY,
});

export async function getAiResponse(prompt) {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: prompt,
    });

    if (!response || !response.text) {
      throw new Error("AI-dan düzgün cavab alınmadı.");
    }

    return {
      success: true,
      text: response.text,
    };
  } catch (error) {
    console.error("AI API Xətası:", error);

    return {
      success: false,
      error: error.message || "Bilinməyən xəta baş verdi",
    };
  }
}
