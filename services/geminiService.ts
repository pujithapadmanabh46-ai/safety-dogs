
import { GoogleGenAI, Type } from "@google/genai";
import { DogAnalysis } from '../types';

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY as string });

const analysisSchema = {
  type: Type.OBJECT,
  properties: {
    breed: {
      type: Type.STRING,
      description: "A likely breed or mix for the dog, e.g., 'German Shepherd Mix', 'Labrador Retriever'. Be concise."
    },
    condition: {
      type: Type.STRING,
      description: "A brief assessment of the dog's physical condition based on the image, e.g., 'Appears underweight', 'Visible injury on leg', 'Seems healthy'."
    },
    mood: {
      type: Type.STRING,
      description: "An assessment of the dog's likely mood from its posture and expression, e.g., 'Scared and cautious', 'Calm', 'Potentially aggressive'."
    },
  },
  required: ['breed', 'condition', 'mood']
};

export const analyzeDogImage = async (base64Image: string, mimeType: string, userDescription: string): Promise<DogAnalysis> => {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: {
        parts: [
          {
            inlineData: {
              mimeType: mimeType,
              data: base64Image,
            },
          },
          {
            text: `Analyze this image of a street dog and the user's description. The user says: "${userDescription}". Based on the visual information and the text, provide a potential breed mix, an assessment of its physical condition, and its likely mood.`,
          },
        ],
      },
      config: {
        responseMimeType: "application/json",
        responseSchema: analysisSchema,
      },
    });

    const jsonText = response.text;
    const analysisResult = JSON.parse(jsonText);
    
    // Basic validation
    if(analysisResult.breed && analysisResult.condition && analysisResult.mood) {
        return analysisResult as DogAnalysis;
    } else {
        throw new Error("Invalid analysis format from API.");
    }

  } catch (error) {
    console.error("Error analyzing dog image:", error);
    // Return a default/error state
    return {
      breed: "Analysis failed",
      condition: "Could not determine condition. Please assess in person.",
      mood: "Unknown",
    };
  }
};
