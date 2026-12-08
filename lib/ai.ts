
import { GoogleGenAI, Type } from "@google/genai";

export const generateOfferCopy = async (shopName: string, category: string) => {
  try {
    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
    // Use gemini-3-flash-preview for basic text tasks like copy generation
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `Generate a catchy, high-energy marketing title and description for a local shop offer. 
      Shop: ${shopName}
      Category: ${category}
      Style: Bold, energetic, high-contrast, 'pop' culture vibes.`,
      config: {
        responseMimeType: "application/json",
        // Use responseSchema to ensure the model returns a valid JSON object with specific fields
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            title: {
              type: Type.STRING,
              description: 'A short, punchy marketing title.',
            },
            description: {
              type: Type.STRING,
              description: 'A creative and energetic description of the offer.',
            },
          },
          propertyOrdering: ["title", "description"],
        },
      }
    });
    
    // The .text property directly returns the string output from GenerateContentResponse
    const jsonStr = (response.text || "").trim();
    if (!jsonStr) {
      throw new Error("Model returned an empty response.");
    }
    return JSON.parse(jsonStr);
  } catch (error) {
    console.error("AI Generation failed:", error);
    return {
      title: "AMAZING DEAL ALERT!",
      description: "Come visit us today for something special you won't want to miss!"
    };
  }
};
