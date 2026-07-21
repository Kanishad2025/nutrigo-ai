import { db } from '../firebase';
import { collection, doc, getDoc, getDocs, query, where, orderBy, setDoc, limit } from 'firebase/firestore';
import { type UserProfile, getUserProfile } from './userService';
import { GoogleGenAI } from '@google/genai';

const ai = new GoogleGenAI({ apiKey: import.meta.env.VITE_GEMINI_API_KEY || '' });

export interface DailyStat {
  date: string; // YYYY-MM-DD
  calories: number;
  protein: number;
  carbs: number;
  fat: number;
  water: number;
  weight: number;
  bmi: number;
  steps: number;
}

export interface DashboardData {
  profile: UserProfile;
  weeklyStats: DailyStat[];
  insights: string;
}

export const generateDummyWeeklyData = (baseWeight: number, baseBmi: number): DailyStat[] => {
  const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
  return days.map((day, i) => {
    // Generate realistic fluctuating data
    const calFluctuation = Math.floor(Math.random() * 400) - 200; // -200 to +200
    const weightFluctuation = (Math.random() * 0.4) - 0.2;
    
    return {
      date: day,
      calories: 2000 + calFluctuation,
      protein: 100 + Math.floor(Math.random() * 40),
      carbs: 200 + Math.floor(Math.random() * 50),
      fat: 60 + Math.floor(Math.random() * 20),
      water: 2.0 + (Math.random() * 1.5),
      weight: Number((baseWeight + weightFluctuation).toFixed(1)),
      bmi: Number((baseBmi + (weightFluctuation / 3)).toFixed(1)), // rough approx
      steps: 6000 + Math.floor(Math.random() * 5000),
    };
  });
};

export const logWaterIntake = async (userId: string, amount: number) => {
  try {
    const today = new Date().toLocaleDateString('en-US', { weekday: 'short' });
    const docRef = doc(db, 'healthStats', `${userId}_${today}`);
    const snap = await getDoc(docRef);
    if (snap.exists()) {
      const data = snap.data() as DailyStat;
      await setDoc(docRef, { ...data, water: data.water + amount }, { merge: true });
    }
  } catch (error) {
    console.error("Error logging water:", error);
  }
};

export const fetchDashboardData = async (uid: string, email: string, displayName: string): Promise<DashboardData> => {
  // 1. Get User Profile for goals and current stats
  const profile = await getUserProfile(uid, email, displayName);
  
  // 2. Fetch Weekly Stats from Firestore
  const statsRef = collection(db, 'healthStats');
  const q = query(statsRef, where('userId', '==', uid));
  const snapshot = await getDocs(q);
  
  let weeklyStats: DailyStat[] = [];
  
  if (snapshot.empty) {
    // Generate dummy data and save to Firestore
    weeklyStats = generateDummyWeeklyData(profile.weight, profile.bmi);
    
    for (const stat of weeklyStats) {
      const docRef = doc(db, 'healthStats', `${uid}_${stat.date}`);
      await setDoc(docRef, { ...stat, userId: uid });
    }
  } else {
    // Sort in JS instead of Firestore to avoid missing index error
    const daysOrder = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
    weeklyStats = snapshot.docs
      .map(d => d.data() as DailyStat)
      .sort((a, b) => daysOrder.indexOf(a.date) - daysOrder.indexOf(b.date));
  }

  // 3. Generate AI Insights based on weekly data
  let insights = "Keep up the great work on your health journey!";
  try {
    const statsStr = JSON.stringify(weeklyStats);
    const chat = ai.chats.create({
      model: 'gemini-2.5-flash',
      config: {
        systemInstruction: "You are a health AI. Analyze the user's weekly JSON stats and provide a 2 sentence highly encouraging insight. Focus on trends like protein intake, weight, or consistency. Do not use markdown.",
        temperature: 0.7,
      }
    });
    const res = await chat.sendMessage({ message: statsStr });
    if (res.text) insights = res.text;
  } catch (error) {
    console.error("Error generating insights:", error);
  }

  return { profile, weeklyStats, insights };
};
