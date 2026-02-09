
import { GoogleGenAI, Type } from "@google/genai";
import { UserPreferences, TrainingPlan } from "../types";

export const generateSoccerPlan = async (prefs: UserPreferences): Promise<TrainingPlan> => {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });
  
  const prompt = `Eres un entrenador de fútbol profesional de élite de la UEFA. 
    Crea un plan de entrenamiento funcional detallado para un jugador con las siguientes características:
    - Posición: ${prefs.position}
    - Rango de edad: ${prefs.age}
    - Objetivo principal: ${prefs.goal}
    - Enfoque de la sesión: ${prefs.focus}

    El plan debe ser realista, seguro para la edad indicada y específico para la posición. 
    Asegúrate de que los ejercicios sean funcionales (que imiten situaciones de juego real).`;

  const response = await ai.models.generateContent({
    model: 'gemini-3-flash-preview',
    contents: prompt,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          title: { type: Type.STRING },
          description: { type: Type.STRING },
          warmup: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                name: { type: Type.STRING },
                duration: { type: Type.STRING },
                intensity: { type: Type.STRING },
                description: { type: Type.STRING },
                coachingPoints: { type: Type.ARRAY, items: { type: Type.STRING } }
              },
              required: ["name", "duration", "intensity", "description", "coachingPoints"]
            }
          },
          mainSet: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                name: { type: Type.STRING },
                duration: { type: Type.STRING },
                intensity: { type: Type.STRING },
                description: { type: Type.STRING },
                coachingPoints: { type: Type.ARRAY, items: { type: Type.STRING } }
              },
              required: ["name", "duration", "intensity", "description", "coachingPoints"]
            }
          },
          coolDown: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                name: { type: Type.STRING },
                duration: { type: Type.STRING },
                intensity: { type: Type.STRING },
                description: { type: Type.STRING },
                coachingPoints: { type: Type.ARRAY, items: { type: Type.STRING } }
              },
              required: ["name", "duration", "intensity", "description", "coachingPoints"]
            }
          },
          estimatedTotalTime: { type: Type.STRING }
        },
        required: ["title", "description", "warmup", "mainSet", "coolDown", "estimatedTotalTime"]
      }
    }
  });

  try {
    return JSON.parse(response.text || '{}') as TrainingPlan;
  } catch (error) {
    console.error("Error parsing Gemini response:", error);
    throw new Error("No se pudo generar el plan de entrenamiento. Inténtalo de nuevo.");
  }
};
