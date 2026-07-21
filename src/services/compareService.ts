import { GoogleGenAI } from '@google/genai';
import { db } from '../firebase';
import { collection, addDoc, serverTimestamp, query, where, getDocs, orderBy } from 'firebase/firestore';

const ai = new GoogleGenAI({ apiKey: import.meta.env.VITE_GEMINI_API_KEY || '' });

export interface FoodItem {
  id: number;
  name: string;
  category: string;
  cals: string;
  protein: string;
  carbs: string;
  fat: string;
  fiber: string;
  sugar: string;
  sodium: string;
  vitamins: string;
  price: string;
  score: string;
  img: string;
}

export const generateComparisonInsight = async (food1: FoodItem, food2: FoodItem, userGoal: string = 'General Health'): Promise<string> => {
  try {
    const prompt = `You are an AI Nutritionist. Compare "${food1.name}" and "${food2.name}".
    Food 1: ${food1.cals} cals, ${food1.protein} protein, ${food1.carbs} carbs, ${food1.fat} fat.
    Food 2: ${food2.cals} cals, ${food2.protein} protein, ${food2.carbs} carbs, ${food2.fat} fat.
    The user's primary goal is: ${userGoal}.
    Provide a concise, 2-sentence summary explaining which food is better for their specific goal and why. Do not use markdown or bullet points.`;

    const chat = ai.chats.create({
      model: 'gemini-2.5-flash',
      config: { temperature: 0.7 }
    });

    const res = await chat.sendMessage({ message: prompt });
    return res.text || "Both are excellent choices depending on your macros.";
  } catch (error) {
    console.error("Comparison AI Error:", error);
    return "Unable to generate AI comparison at this time.";
  }
};

export const saveComparison = async (userId: string, food1: FoodItem, food2: FoodItem, insight: string) => {
  try {
    await addDoc(collection(db, 'foodComparisons'), {
      userId,
      food1Name: food1.name,
      food2Name: food2.name,
      insight,
      timestamp: serverTimestamp()
    });
  } catch (error) {
    console.error("Error saving comparison:", error);
  }
};

export const getComparisonHistory = async (userId: string) => {
  try {
    const q = query(
      collection(db, 'foodComparisons'), 
      where('userId', '==', userId),
      orderBy('timestamp', 'desc')
    );
    const snap = await getDocs(q);
    return snap.docs.map(doc => ({ id: doc.id, ...doc.data() }));
  } catch (error) {
    console.error("Error fetching comparison history:", error);
    return [];
  }
};
