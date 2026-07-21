import { db } from '../firebase';
import { doc, getDoc, setDoc, updateDoc } from 'firebase/firestore';

export interface UserProfile {
  uid: string;
  displayName: string;
  email: string;
  phone: string;
  height: number;
  weight: number;
  age: number;
  gender: string;
  bmi: number;
  activityLevel: string;
  fitnessGoal: string;
  healthyPoints: number;
  rewardLevel: string;
  waterIntakeGoal: number;
  proteinGoal: number;
  caloriesGoal: number;
}

const defaultProfile: Omit<UserProfile, 'uid' | 'email' | 'displayName'> = {
  phone: '',
  height: 170, // cm
  weight: 70, // kg
  age: 25,
  gender: 'Not Specified',
  bmi: 24.2,
  activityLevel: 'Moderate',
  fitnessGoal: 'Maintain Weight',
  healthyPoints: 0,
  rewardLevel: 'Bronze',
  waterIntakeGoal: 2.5,
  proteinGoal: 120,
  caloriesGoal: 2000,
};

export const calculateBMI = (weightKg: number, heightCm: number): number => {
  if (heightCm === 0) return 0;
  const heightM = heightCm / 100;
  return Number((weightKg / (heightM * heightM)).toFixed(1));
};

export const getUserProfile = async (uid: string, email: string, displayName: string): Promise<UserProfile> => {
  const userRef = doc(db, 'users', uid);
  const snap = await getDoc(userRef);
  
  if (snap.exists()) {
    return snap.data() as UserProfile;
  } else {
    // Create new profile with defaults
    const newProfile: UserProfile = {
      uid,
      email,
      displayName,
      ...defaultProfile
    };
    await setDoc(userRef, newProfile);
    return newProfile;
  }
};

export const updateUserProfile = async (uid: string, data: Partial<UserProfile>): Promise<void> => {
  const userRef = doc(db, 'users', uid);
  await updateDoc(userRef, data);
};
