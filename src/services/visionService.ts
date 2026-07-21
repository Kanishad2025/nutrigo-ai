import { GoogleGenAI } from '@google/genai';

export interface FoodAnalysisResult {
  name: string;
  confidence: number;
  calories: number;
  macros: {
    protein: number;
    carbs: number;
    fat: number;
    fiber: number;
    sugar: number;
    sodium: number;
  };
  healthScore: number;
  ingredients: string[];
  portionSize: string;
  nutritionSummary: string;
  aiRecommendation: string;
}

const API_KEY = import.meta.env.VITE_GEMINI_API_KEY;

let aiClient: GoogleGenAI | null = null;
if (API_KEY && API_KEY !== 'YOUR_GEMINI_API_KEY_HERE') {
  aiClient = new GoogleGenAI({ apiKey: API_KEY });
}

const SYSTEM_INSTRUCTION = `
You are an expert AI nutritionist and food analyzer.
Your task is to analyze the provided image of food and return a highly accurate nutritional breakdown.
If the image contains multiple foods, aggregate the total nutrition and list all items in the name and summary.
If the image does NOT contain food, you MUST return a name of "Not Food Detected" and a confidence of 0.

You must reply with ONLY a strictly valid JSON object matching this exact structure, with no markdown formatting or backticks:
{
  "name": "Name of the food(s)",
  "confidence": 95.5,
  "calories": 450,
  "macros": {
    "protein": 25,
    "carbs": 40,
    "fat": 15,
    "fiber": 8,
    "sugar": 5,
    "sodium": 600
  },
  "healthScore": 85,
  "ingredients": ["Ingredient 1", "Ingredient 2"],
  "portionSize": "1 bowl (approx 400g)",
  "nutritionSummary": "A brief 1-sentence summary of the nutritional value.",
  "aiRecommendation": "A brief 1-sentence health recommendation based on this food."
}
`;

export const analyzeFoodImage = async (base64Image: string): Promise<FoodAnalysisResult> => {
  if (!aiClient) {
    throw new Error('Gemini API key is not configured. Please add VITE_GEMINI_API_KEY to your .env.local file.');
  }

  // Remove the data URI prefix (e.g., "data:image/jpeg;base64,")
  const base64Data = base64Image.split(',')[1];
  const mimeType = base64Image.split(';')[0].split(':')[1] || 'image/jpeg';

  try {
    const response = await aiClient.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: [
        {
          role: 'user',
          parts: [
            { text: 'Analyze this food image and provide the JSON nutritional breakdown.' },
            {
              inlineData: {
                data: base64Data,
                mimeType,
              },
            },
          ],
        },
      ],
      config: {
        systemInstruction: SYSTEM_INSTRUCTION,
        temperature: 0.2,
      },
    });

    const text = response.text;
    if (!text) {
      throw new Error('No response from AI model.');
    }

    // Clean up potential markdown blocks if the model ignores the instruction
    const cleanedText = text.replace(/```json/gi, '').replace(/```/gi, '').trim();
    
    const parsedData = JSON.parse(cleanedText) as FoodAnalysisResult;
    
    if (parsedData.name === "Not Food Detected" || parsedData.confidence === 0) {
      throw new Error('No food detected in the image.');
    }

    return parsedData;
  } catch (error: any) {
    console.error('Vision AI Error:', error);
    if (error instanceof SyntaxError) {
      throw new Error('Failed to parse AI response. Please try again.');
    }
    throw error;
  }
};
