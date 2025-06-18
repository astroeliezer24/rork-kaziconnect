import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";
import AsyncStorage from "@react-native-async-storage/async-storage";

interface SearchHistoryState {
  history: string[];
  addSearch: (query: string) => void;
  clearHistory: () => void;
}

export const useSearchHistory = create<SearchHistoryState>()(
  persist(
    (set, get) => ({
      history: [],
      
      addSearch: (query: string) => {
        const trimmedQuery = query.trim();
        if (!trimmedQuery) return;
        
        set(state => ({
          history: [
            trimmedQuery,
            ...state.history.filter(item => item !== trimmedQuery),
          ].slice(0, 10),
        }));
      },
      
      clearHistory: () => {
        set({ history: [] });
      },
    }),
    {
      name: "search-history",
      storage: createJSONStorage(() => AsyncStorage),
    }
  )
);