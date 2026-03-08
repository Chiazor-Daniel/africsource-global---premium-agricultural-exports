
import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });

export const getExportAdvice = async (userQuery: string) => {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: userQuery,
      config: {
        systemInstruction: `You are the AfricSource AI Advisor. You specialize in West African agricultural exports, with deep expertise in AfricSource's 7 signature commodities: Hibiscus (dried calyx), Sesame Seed, Palm Kernel Cake (PKC), Palm Kernel Oil (PKO), Coconut (fresh & dehusked), Pure Coconut Oil (cold pressed & refined), and Mango (fresh export varieties).
        Your tone is professional, direct, bold, and structured.
        Focus on logistics, export grades, technical specifications, sustainability, seasonal supply outlook, and global market trends in these commodities.
        Always keep answers concise and highlight AfricSource's commitment to verified quality, focused sourcing, and export discipline.`,
      },
    });
    return response.text;
  } catch (error) {
    console.error("Gemini Error:", error);
    return "I'm having trouble connecting to the harvest database. Please try again later.";
  }
};
