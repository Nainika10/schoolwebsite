
import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });

export const getTutorResponse = async (userMessage: string, history: { role: 'user' | 'model', parts: { text: string }[] }[]) => {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: [
        ...history,
        { role: 'user', parts: [{ text: userMessage }] }
      ],
      config: {
        systemInstruction: `You are 'Indu', the official AI counselor for INDUS School. 
        INDUS School provides education from Play School up to 10th Class.
        Your goal is to assist parents and students with information about admissions, curriculum, and facilities.
        INDUS School is known for its balanced approach to traditional values and modern technology.
        Be polite, informative, and encouraging.`,
        temperature: 0.7,
      }
    });

    return response.text || "I'm sorry, I couldn't process that request.";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "I'm having a bit of trouble connecting right now. Please try again in a moment.";
  }
};
