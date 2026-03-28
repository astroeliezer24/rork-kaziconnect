import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";
import AsyncStorage from "@react-native-async-storage/async-storage";

interface RecentSearch {
  id: string;
  query: string;
  timestamp: number;
  type: "service" | "worker" | "category";
}

interface RecentSearchesState {
  searches: RecentSearch[];
  addSearch: (search: Omit<RecentSearch, "id" | "timestamp">) => void;
  removeSearch: (id: string) => void;
  clearSearches: () => void;
}

export const useRecentSearches = create<RecentSearchesState>()(
  persist(
    (set, get) => ({
      searches: [],
      
      addSearch: (search) => {
        set(state => ({
          searches: [
            {
              ...search,
              id: Date.now().toString(),
              timestamp: Date.now(),
            },
            ...state.searches,
          ].slice(0, 20),
        }));
      },
      
      removeSearch: (id) => {
        set(state => ({
          searches: state.searches.filter(search => search.id !== id),
        }));
      },
      
      clearSearches: () => {
        set({ searches: [] });
      },
    }),
    {
      name: "recent-searches",
      storage: createJSONStorage(() => AsyncStorage),
    }
  )
);