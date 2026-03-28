import { create } from "zustand";
import { Service } from "@/types/service";
import { services as mockServices } from "@/mocks/services";

interface ServiceState {
  services: Service[];
  featuredServices: Service[];
  popularServices: Service[];
  isLoading: boolean;
  error: string | null;
  fetchServices: () => Promise<void>;
  fetchServiceById: (id: string) => Promise<Service | undefined>;
  fetchServicesByCategory: (categoryId: string) => Promise<Service[]>;
  fetchServicesByWorker: (workerId: string) => Promise<Service[]>;
  searchServices: (query: string) => Promise<Service[]>;
}

export const useServiceStore = create<ServiceState>((set, get) => ({
  services: [],
  featuredServices: [],
  popularServices: [],
  isLoading: false,
  error: null,

  fetchServices: async () => {
    set({ isLoading: true, error: null });
    try {
      // In a real app, this would be an API call
      // Simulating API delay
      await new Promise((resolve) => setTimeout(resolve, 800));
      
      // Using mock data
      set({
        services: mockServices,
        featuredServices: mockServices.slice(0, 3),
        popularServices: [...mockServices].sort((a, b) => b.rating - a.rating).slice(0, 4),
        isLoading: false
      });
    } catch (error) {
      set({
        isLoading: false,
        error: error instanceof Error ? error.message : "Failed to fetch services"
      });
    }
  },

  fetchServiceById: async (id: string) => {
    set({ isLoading: true, error: null });
    try {
      // In a real app, this would be an API call
      // Simulating API delay
      await new Promise((resolve) => setTimeout(resolve, 500));
      
      const service = mockServices.find(service => service.id === id);
      set({ isLoading: false });
      return service;
    } catch (error) {
      set({
        isLoading: false,
        error: error instanceof Error ? error.message : "Failed to fetch service"
      });
    }
  },

  fetchServicesByCategory: async (categoryId: string) => {
    set({ isLoading: true, error: null });
    try {
      // In a real app, this would be an API call with proper filtering
      // Simulating API delay
      await new Promise((resolve) => setTimeout(resolve, 600));
      
      // For demo, just return services that match the category name based on the ID
      // In a real app, you'd have proper category IDs in the services
      const categoryMap: Record<string, string> = {
        "c1": "Plumbing",
        "c2": "Electrical",
        "c3": "Painting",
        "c4": "Carpentry",
        "c5": "Cleaning",
        "c6": "Gardening"
      };
      
      const categoryName = categoryMap[categoryId] || "";
      const filteredServices = mockServices.filter(
        service => service.category === categoryName
      );
      
      set({ isLoading: false });
      return filteredServices;
    } catch (error) {
      set({
        isLoading: false,
        error: error instanceof Error ? error.message : "Failed to fetch services by category"
      });
      return [];
    }
  },

  fetchServicesByWorker: async (workerId: string) => {
    set({ isLoading: true, error: null });
    try {
      // In a real app, this would be an API call
      // Simulating API delay
      await new Promise((resolve) => setTimeout(resolve, 600));
      
      const workerServices = mockServices.filter(service => service.workerId === workerId);
      set({ isLoading: false });
      return workerServices;
    } catch (error) {
      set({
        isLoading: false,
        error: error instanceof Error ? error.message : "Failed to fetch worker services"
      });
      return [];
    }
  },

  searchServices: async (query: string) => {
    set({ isLoading: true, error: null });
    try {
      // In a real app, this would be an API call
      // Simulating API delay
      await new Promise((resolve) => setTimeout(resolve, 700));
      
      const lowercaseQuery = query.toLowerCase();
      const searchResults = mockServices.filter(
        service => 
          service.title.toLowerCase().includes(lowercaseQuery) ||
          service.description.toLowerCase().includes(lowercaseQuery) ||
          service.category.toLowerCase().includes(lowercaseQuery) ||
          service.location.toLowerCase().includes(lowercaseQuery)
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