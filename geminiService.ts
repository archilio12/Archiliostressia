
import { GoogleGenAI, Type } from "@google/genai";
import { AssessmentData } from "./types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export async function getPersonalizedRecommendations(data: AssessmentData) {
  const prompt = `En tant qu'expert en gestion du stress pour Archiliostressia, génère des recommandations personnalisées basées sur les données suivantes :
  - Niveau de stress actuel : ${data.stressLevel}
  - Contexte : ${data.context}
  - Symptômes : ${data.mainSymptoms.join(', ')}

  Fournis 3 recommandations spécifiques, pratiques et immédiates. Chaque recommandation doit inclure un titre, une description détaillée de l'exercice et une durée estimée.`;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              title: { type: Type.STRING },
              description: { type: Type.STRING },
              duration: { type: Type.STRING },
              type: { type: Type.STRING, enum: ['breathing', 'exercise', 'meditation', 'advice'] }
            },
            required: ["title", "description", "duration", "type"]
          }
        }
      }
    });

    return JSON.parse(response.text || "[]");
  } catch (error) {
    console.error("Error generating recommendations:", error);
    return [];
  }
}
