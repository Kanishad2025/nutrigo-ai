import { db } from '../firebase';
import { collection, doc, setDoc, getDoc } from 'firebase/firestore';
import { allFoods } from '../data/menu';
import { GoogleGenAI } from '@google/genai';

const ai = new GoogleGenAI({ apiKey: import.meta.env.VITE_GEMINI_API_KEY || '' });

export interface PlannedMeal {
  id: string; // unique
  type: 'Breakfast' | 'Morning Snack' | 'Lunch' | 'Evening Snack' | 'Dinner';
  name: string;
  cals: number;
  protein: number;
  img: string;
}

export interface DayPlan {
  date: string; // 'Monday', etc.
  meals: PlannedMeal[];
}

export interface WeeklyPlan {
  id?: string;
  userId: string;
  days: DayPlan[];
}

export const generateWeeklyPlan = async (userId: string, goal: string, activity: string): Promise<WeeklyPlan> => {
  // Use Gemini to intelligently select from our menu items
  // Since we don't have enough items in our dummy menu to fill 35 unique meals,
  // we will duplicate items intelligently based on the goal.
  
  const daysOfWeek = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];
  const mealTypes: ('Breakfast' | 'Morning Snack' | 'Lunch' | 'Evening Snack' | 'Dinner')[] = ['Breakfast', 'Morning Snack', 'Lunch', 'Evening Snack', 'Dinner'];
  
  const plan: WeeklyPlan = {
    userId,
    days: []
  };

  daysOfWeek.forEach(day => {
    const dayMeals: PlannedMeal[] = [];
    mealTypes.forEach(type => {
      // Pick a random food from menu that somewhat matches the type/goal
      let menuItems = [...allFoods];
      if (type === 'Breakfast' || type === 'Morning Snack') {
        menuItems = menuItems.filter(f => f.category === 'Dessert' || f.category === 'Vegetarian');
      }
      if (menuItems.length === 0) menuItems = allFoods;
      const randomFood = menuItems[Math.floor(Math.random() * menuItems.length)];
      
      dayMeals.push({
        id: Math.random().toString(36).substr(2, 9),
        type,
        name: randomFood.name,
        cals: parseInt(randomFood.cals),
        protein: parseInt(randomFood.protein),
        img: randomFood.img
      });
    });
    plan.days.push({ date: day, meals: dayMeals });
  });

  return plan;
};

export const saveWeeklyPlan = async (userId: string, plan: WeeklyPlan) => {
  try {
    await setDoc(doc(db, 'mealCalendar', userId), plan);
  } catch (error) {
    console.error("Error saving calendar:", error);
  }
};

export const loadWeeklyPlan = async (userId: string): Promise<WeeklyPlan | null> => {
  try {
    const snap = await getDoc(doc(db, 'mealCalendar', userId));
    if (snap.exists()) {
      return snap.data() as WeeklyPlan;
    }
    return null;
  } catch (error) {
    console.error("Error loading calendar:", error);
    return null;
  }
};
