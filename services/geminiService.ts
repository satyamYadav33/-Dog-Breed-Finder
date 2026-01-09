
import { GoogleGenAI, Type } from "@google/genai";
import { QuizAnswer, QuizResult } from "../types";

export const getBreedRecommendations = async (answers: QuizAnswer[]): Promise<QuizResult> => {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  
  const profileString = answers.map(a => `${a.questionId}: ${a.value}`).join(', ');
  
  const response = await ai.models.generateContent({
    model: 'gemini-3-flash-preview',
    contents: `Analyze this user profile for dog breed suitability: ${profileString}. 
    Based on these preferences, recommend 3 specific dog breeds. 
    Be encouraging and detailed.`,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          summary: {
            type: Type.STRING,
            description: "A friendly 2-3 sentence summary of the user's dog-owner personality."
          },
          breeds: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                name: { type: Type.STRING },
                explanation: { type: Type.STRING, description: "Why this breed is a perfect fit for this specific user." },
                traits: { 
                  type: Type.ARRAY, 
                  items: { type: Type.STRING },
                  description: "3 key adjectives describing the breed."
                },
                energyLevel: { type: Type.STRING, enum: ['Low', 'Moderate', 'High'] },
                size: { type: Type.STRING, enum: ['Small', 'Medium', 'Large'] }
              },
              required: ["name", "explanation", "traits", "energyLevel", "size"]
            }
          }
        },
        required: ["summary", "breeds"]
      }
    }
  });

  try {
    const result = JSON.parse(response.text || '{}') as QuizResult;
    return result;
  } catch (error) {
    console.error("Failed to parse Gemini response:", error);
    throw new Error("Could not generate recommendations. Please try again.");
  }
};
