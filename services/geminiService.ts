
import { GoogleGenAI, Type } from "@google/genai";

// Always use named parameter for apiKey and assume it is available in environment
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export class GeminiService {
  async generateItinerary(tripTitle: string, location: string, duration: string) {
    try {
      const response = await ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: `Generate a detailed day-by-day travel itinerary for a trip titled "${tripTitle}" in ${location} lasting ${duration}. Focus on local Algerian culture and authentic experiences. Format as a list of days with bullet points for activities.`,
        config: {
          temperature: 0.7,
        },
      });
      // Correctly access .text property from GenerateContentResponse
      return response.text;
    } catch (error) {
      console.error("Gemini Error:", error);
      return "Unable to generate itinerary at this time. Please try again later.";
    }
  }

  async getQuickTravelTips(location: string) {
    try {
      const response = await ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: `Give me 3 essential travel tips for a tourist visiting ${location}, Algeria. Keep them concise and helpful.`,
        config: {
          responseMimeType: "application/json",
          responseSchema: {
            type: Type.ARRAY,
            items: {
              type: Type.STRING
            }
          }
        }
      });
      // Property text returns the extracted string output
      const jsonStr = response.text?.trim() || "[]";
      return JSON.parse(jsonStr);
    } catch (error) {
      return ["Always carry cash", "Respect local traditions", "Drink bottled water"];
    }
  }
}

export const geminiService = new GeminiService();
