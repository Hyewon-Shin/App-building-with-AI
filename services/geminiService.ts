
import { GoogleGenAI } from "@google/genai";
import { CoupleData, GenerationResult } from "../types";

export const generateCoupleImage = async (data: CoupleData): Promise<GenerationResult | null> => {
  // Ensure the API key is present
  if (!process.env.API_KEY) {
    throw new Error("API Key is missing");
  }

  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  
  const prompt = `A beautiful, highly detailed ${data.style} showing two people as a loving couple. 
  Person 1: ${data.person1}. 
  Person 2: ${data.person2}. 
  They are holding hands or hugging, looking happy and in love. Romantic atmosphere, high resolution, artistic lighting.`;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash-image',
      contents: {
        parts: [{ text: prompt }],
      },
      config: {
        imageConfig: {
          aspectRatio: "1:1"
        }
      }
    });

    // Iterate through parts to find the image
    if (response.candidates && response.candidates[0].content.parts) {
      for (const part of response.candidates[0].content.parts) {
        if (part.inlineData) {
          const base64EncodeString = part.inlineData.data;
          return {
            imageUrl: `data:image/png;base64,${base64EncodeString}`,
            prompt: prompt
          };
        }
      }
    }
    
    return null;
  } catch (error) {
    console.error("Gemini API Error:", error);
    throw error;
  }
};
