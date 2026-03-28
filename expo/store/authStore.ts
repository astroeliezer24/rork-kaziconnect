import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { User } from "@/types/user";

interface AuthState {
  user: User | null;
  token: string | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  error: string | null;
  login: (email: string, password: string) => Promise<void>;
  register: (userData: Partial<User>, password: string, role: "client" | "worker") => Promise<void>;
  logout: () => void;
  clearError: () => void;
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      user: null,
      token: null,
      isAuthenticated: false,
      isLoading: false,
      error: null,

      login: async (email, password) => {
        set({ isLoading: true, error: null });
        try {
          // In a real app, this would be an API call
          // Simulating API delay
          await new Promise((resolve) => setTimeout(resolve, 1000));
          
          // Mock successful login for demo purposes
          if (email === "client@example.com" && password === "password") {
            set({
              user: {
                id: "c1",
                name: "Jane Doe",
                email: "client@example.com",
                phone: "+254712345678",
                role: "client",
                avatarUrl: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80",
                location: "Nairobi, Kenya",
                verified: true,
                createdAt: "2022-01-15T10:30:00Z"
              },
              token: "mock-jwt-token",
              isAuthenticated: true,
              isLoading: false
            });
          } else if (email === "worker@example.com" && password === "password") {
            set({
              user: {
                id: "w1",
                name: "John Kamau",
                email: "worker@example.com",
                phone: "+254723456789",
                role: "worker",
                avatarUrl: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80",
                location: "Nairobi, Kenya",
                verified: true,
                createdAt: "2022-03-10T08:15:00Z"
              },
              token: "mock-jwt-token",
              isAuthenticated: true,
              isLoading: false
            });
          } else {
            throw new Error("Invalid email or password");
          }
        } catch (error) {
          set({
            isLoading: false,
            error: error instanceof Error ? error.message : "Login failed"
          });
        }
      },

      register: async (userData, password, role) => {
        set({ isLoading: true, error: null });
        try {
          // In a real app, this would be an API call
          // Simulating API delay
          await new Promise((resolve) => setTimeout(resolve, 1500));
          
          // Mock successful registration
          const newUser: User = {
            id: `${role === "client" ? "c" : "w"}${Date.now()}`,
            name: userData.name || "New User",
            email: userData.email || "",
            phone: userData.phone || "",
            role: role,
            avatarUrl: userData.avatarUrl || "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80",
            location: userData.location || "Nairobi, Kenya",
            verified: false,
            createdAt: new Date().toISOString()
          };
          
          set({
            user: newUser,
            token: "mock-jwt-token",
            isAuthenticated: true,
            isLoading: false
          });
        } catch (error) {
          set({
            isLoading: false,
            error: error instanceof Error ? error.message : "Registration failed"
          });
        }
      },

      logout: () => {
        set({
          user: null,
          token: null,
          isAuthenticated: false
        });
      },

      clearError: () => {
        set({ error: null });
      }
    }),
    {
      name: "skilllink-auth-storage",
      storage: createJSONStorage(() => AsyncStorage)
    }
  )
);