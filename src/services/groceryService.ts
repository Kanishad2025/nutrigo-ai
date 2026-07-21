import { db } from '../firebase';
import { collection, doc, setDoc, getDoc } from 'firebase/firestore';
import { type WeeklyPlan } from './plannerService';

export interface GroceryItem {
  id: string;
  name: string;
  category: 'Vegetables' | 'Fruits' | 'Protein' | 'Dairy' | 'Grains' | 'Snacks' | 'Spices' | 'Other';
  quantity: string;
  priceEstimate: number;
  checked: boolean;
}

export interface GroceryList {
  userId: string;
  items: GroceryItem[];
  totalEstimate: number;
}

export const generateGroceryList = async (plan: WeeklyPlan): Promise<GroceryList> => {
  // Aggregate meals to generate a grocery list
  // In a real app, AI would parse the ingredients of every meal. 
  // We'll generate a dummy list based on the meals.
  
  const items: GroceryItem[] = [
    { id: '1', name: 'Chicken Breast', category: 'Protein', quantity: '2 lbs', priceEstimate: 12.00, checked: false },
    { id: '2', name: 'Fresh Salmon', category: 'Protein', quantity: '1 lb', priceEstimate: 18.00, checked: false },
    { id: '3', name: 'Avocados', category: 'Vegetables', quantity: '4 count', priceEstimate: 5.50, checked: false },
    { id: '4', name: 'Quinoa', category: 'Grains', quantity: '1 bag', priceEstimate: 4.99, checked: false },
    { id: '5', name: 'Greek Yogurt', category: 'Dairy', quantity: '1 tub', priceEstimate: 6.50, checked: false },
    { id: '6', name: 'Mixed Berries', category: 'Fruits', quantity: '2 boxes', priceEstimate: 8.99, checked: false },
    { id: '7', name: 'Almonds', category: 'Snacks', quantity: '1 bag', priceEstimate: 9.99, checked: false },
    { id: '8', name: 'Olive Oil', category: 'Other', quantity: '1 bottle', priceEstimate: 14.50, checked: false },
  ];

  const totalEstimate = items.reduce((acc, curr) => acc + curr.priceEstimate, 0);

  return { userId: plan.userId, items, totalEstimate };
};

export const saveGroceryList = async (userId: string, list: GroceryList) => {
  try {
    await setDoc(doc(db, 'groceryLists', userId), list);
  } catch (error) {
    console.error("Error saving groceries:", error);
  }
};

export const loadGroceryList = async (userId: string): Promise<GroceryList | null> => {
  try {
    const snap = await getDoc(doc(db, 'groceryLists', userId));
    if (snap.exists()) {
      return snap.data() as GroceryList;
    }
    return null;
  } catch (error) {
    console.error("Error loading groceries:", error);
    return null;
  }
};
