import { create } from 'zustand';
import { auth } from '../firebase';
import type { User } from 'firebase/auth';
import { signOut, onAuthStateChanged } from 'firebase/auth';

interface AuthState {
  user: User | null;
  isLoading: boolean;
  setUser: (user: User | null) => void;
  logout: () => Promise<void>;
  initAuthListener: () => void;
}

export const useAuthStore = create<AuthState>((set) => ({
  user: null,
  isLoading: true,
  setUser: (user) => set({ user, isLoading: false }),
  logout: async () => {
    try {
      await signOut(auth);
      set({ user: null });
    } catch (error) {
      console.error('Logout failed:', error);
    }
  },
  initAuthListener: () => {
    onAuthStateChanged(auth, (user) => {
      set({ user, isLoading: false });
    });
  }
}));
