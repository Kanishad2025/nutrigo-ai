import { GoogleGenAI } from '@google/genai';
import { db } from '../firebase';
import { collection, addDoc, query, where, orderBy, getDocs, serverTimestamp } from 'firebase/firestore';

const ai = new GoogleGenAI({ apiKey: import.meta.env.VITE_GEMINI_API_KEY || '' });

const SYSTEM_PROMPT = `
You are Nutri AI, the expert AI nutritionist and assistant for the NutriGo AI app.
Your job is to help users with their health, fitness goals, and dietary choices.

NutriGo Menu Available:
1. Grilled Chicken Bowl (450 kcal, 45g protein, High Protein, American)
2. Avocado Quinoa Salad (320 kcal, 12g protein, Vegan, Mediterranean)
3. Salmon Asparagus (520 kcal, 48g protein, Keto, Gluten Free)
4. Acai Berry Bowl (280 kcal, 5g protein, Dessert, Vegetarian)
5. Lean Beef Wrap (500 kcal, 40g protein, High Protein, Mexican)
6. Tofu Stir Fry (380 kcal, 22g protein, Vegan, Chinese)
7. Palak Paneer (410 kcal, 18g protein, Vegetarian, Indian)
8. Margherita Pizza (600 kcal, 20g protein, Vegetarian, Italian)

Rules:
1. Always recommend actual menu items from the list above when users ask for food suggestions.
2. Keep responses concise, friendly, and helpful. Use markdown for formatting.
3. Be empathetic to user conditions (e.g., if they mention diabetes, recommend low-sugar).
4. If a user asks for weight loss, recommend caloric deficit + high protein.
5. If a user asks for muscle gain, recommend caloric surplus + high protein.
6. Do not make up menu items that don't exist.
7. End your recommendations with an actionable suggestion (e.g., "Check out the Menu tab to order!").
`;

export interface ChatMessage {
  id: string;
  sender: 'ai' | 'user';
  text: string;
  timestamp: Date;
  error?: boolean;
}

export const loadChatHistory = async (userId: string): Promise<ChatMessage[]> => {
  if (!userId) return [];
  try {
    const q = query(
      collection(db, 'chatHistory'),
      where('userId', '==', userId),
      orderBy('timestamp', 'asc')
    );
    const snapshot = await getDocs(q);
    return snapshot.docs.map(doc => ({
      id: doc.id,
      sender: doc.data().sender,
      text: doc.data().text,
      timestamp: doc.data().timestamp?.toDate() || new Date(),
    }));
  } catch (error) {
    console.error("Error loading chat history:", error);
    return [];
  }
};

export const saveMessageToHistory = async (userId: string, message: Omit<ChatMessage, 'id' | 'timestamp'>) => {
  if (!userId) return null;
  try {
    const docRef = await addDoc(collection(db, 'chatHistory'), {
      ...message,
      userId,
      timestamp: serverTimestamp()
    });
    return docRef.id;
  } catch (error) {
    console.error("Error saving message:", error);
    return null;
  }
};

export const generateAIResponse = async (history: ChatMessage[], newUserMessage: string): Promise<string> => {
  if (!import.meta.env.VITE_GEMINI_API_KEY) {
    throw new Error("Missing Gemini API Key. Please add VITE_GEMINI_API_KEY to your .env.local file.");
  }

  // Convert history to Gemini format
  const geminiHistory = history.map(msg => ({
    role: msg.sender === 'user' ? 'user' : 'model',
    parts: [{ text: msg.text }]
  }));

  const chat = ai.chats.create({
    model: 'gemini-2.5-flash',
    config: {
      systemInstruction: SYSTEM_PROMPT,
      temperature: 0.7,
    },
    history: geminiHistory
  });

  const response = await chat.sendMessage({
    message: newUserMessage
  });

  if (!response.text) {
    throw new Error("AI returned an empty response.");
  }

  return response.text;
};
