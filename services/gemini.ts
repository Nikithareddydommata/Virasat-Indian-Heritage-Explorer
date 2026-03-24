
import { GoogleGenAI, Type } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });

export const getHeritageInfo = async (query: string, location?: { latitude: number, longitude: number }) => {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: `Information about Indian heritage site: ${query}`,
      config: {
        tools: [{ googleMaps: {} }],
        toolConfig: {
          retrievalConfig: {
            latLng: location ? {
              latitude: location.latitude,
              longitude: location.longitude
            } : undefined
          }
        }
      },
    });

    const sources = response.candidates?.[0]?.groundingMetadata?.groundingChunks?.map((chunk: any) => ({
      title: chunk.maps?.title || chunk.web?.title,
      uri: chunk.maps?.uri || chunk.web?.uri
    })).filter((s: any) => s.uri) || [];

    return {
      text: response.text || "No information found.",
      sources
    };
  } catch (error) {
    console.error("Gemini Error:", error);
    return { text: "Error fetching information. Please try again.", sources: [] };
  }
};

export const translateManuscript = async (text?: string, imageData?: string) => {
  try {
    const parts: any[] = [
      { text: "Identify the language of this Indian manuscript and translate it into English. Provide historical context if possible." }
    ];

    if (text) parts.push({ text });
    if (imageData) {
      parts.push({
        inlineData: {
          mimeType: "image/jpeg",
          data: imageData
        }
      });
    }

    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: { parts }
    });

    return response.text;
  } catch (error) {
    console.error("Translation Error:", error);
    return "Failed to translate manuscript. Ensure the image is clear or the text is readable.";
  }
};
