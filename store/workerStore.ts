import { create } from "zustand";
import { Worker } from "@/types/worker";
import { workers as mockWorkers } from "@/mocks/workers";

interface WorkerState {
  workers: Worker[];
  topRatedWorkers: Worker[];
  isLoading: boolean;
  error: string | null;
  fetchWorkers: () => Promise<void>;
  fetchWorkerById: (id: string) => Promise<Worker | undefined>;
  fetchWorkersByCategory: (categoryId: string) => Promise<Worker[]>;
  searchWorkers: (query: string) => Promise<Worker[]>;
}

export const useWorkerStore = create<WorkerState>((set, get) => ({
  workers: [],
  topRatedWorkers: [],
  isLoading: false,
  error: null,

  fetchWorkers: async () => {
    set({ isLoading: true, error: null });
    try {
      // In a real app, this would be an API call
      // Simulating API delay
      await new Promise((resolve) => setTimeout(resolve, 800));
      
      // Using mock data
      set({
        workers: mockWorkers,
        topRatedWorkers: [...mockWorkers].sort((a, b) => b.rating - a.rating).slice(0, 4),
        isLoading: false
      });
    } catch (error) {
      set({
        isLoading: false,
        error: error instanceof Error ? error.message : "Failed to fetch workers"
      });
    }
  },

  fetchWorkerById: async (id: string) => {
    set({ isLoading: true, error: null });
    try {
      // In a real app, this would be an API call
      // Simulating API delay
      await new Promise((resolve) => setTimeout(resolve, 500));
      
      const worker = mockWorkers.find(worker => worker.id === id);
      set({ isLoading: false });
      return worker;
    } catch (error) {
      set({
        isLoading: false,
        error: error instanceof Error ? error.message : "Failed to fetch worker"
      });
    }
  },

  fetchWorkersByCategory: async (categoryId: string) => {
    set({ isLoading: true, error: null });
    try {
      // In a real app, this would be an API call with proper filtering
      // Simulating API delay
      await new Promise((resolve) => setTimeout(resolve, 600));
      
      // For demo, we'll use the worker's services to determine if they offer services in this category
      // In a real app, you'd have proper category associations
      const categoryMap: Record<string, string> = {
        "c1": "Plumbing",
        "c2": "Electrical",
        "c3": "Painting",
        "c4": "Carpentry",
        "c5": "Cleaning",
        "c6": "Gardening"
      };
      
      const categoryName = categoryMap[categoryId] || "";
      
      // This is a simplified approach - in a real app, you'd have proper relationships
      // between workers, services, and categories
      const workersInCategory = mockWorkers.filter(worker => {
        const profession = worker.profession.toLowerCase();
        return profession.includes(categoryName.toLowerCase());
      });
      
      set({ isLoading: false });
      return workersInCategory;
    } catch (error) {
      set({
        isLoading: false,
        error: error instanceof Error ? error.message : "Failed to fetch workers by category"
      });
      return [];
    }
  },

  searchWorkers: async (query: string) => {
    set({ isLoading: true, error: null });
    try {
      // In a real app, this would be an API call
      // Simulating API delay
      await new Promise((resolve) => setTimeout(resolve, 700));
      
      const lowercaseQuery = query.toLowerCase();
      const searchResults = mockWorkers.filter(
        worker => 
          worker.name.toLowerCase().includes(lowercaseQuery) ||
          worker.profession.toLowerCase().includes(lowercaseQuery) ||
          worker.bio.toLowerCase().includes(lowercaseQuery) ||
          worker.location.toLowerCase().includes(lowercaseQuery)
      );
      
      set({ isLoading: false });
      return searchResults;
    } catch (error) {
      set({
        isLoading: false,
        error: error instanceof Error ? error.message : "Search failed"
      });
      return [];
    }
  }
}));