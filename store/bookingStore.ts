import { create } from "zustand";
import { Booking } from "@/types/booking";
import { bookings as mockBookings } from "@/mocks/bookings";

interface BookingState {
  bookings: Booking[];
  isLoading: boolean;
  error: string | null;
  fetchBookings: (userId: string, role: "client" | "worker") => Promise<Booking[]>;
  createBooking: (booking: Partial<Booking>) => Promise<Booking | null>;
  updateBookingStatus: (bookingId: string, status: Booking["status"]) => Promise<void>;
}

export const useBookingStore = create<BookingState>((set, get) => ({
  bookings: [],
  isLoading: false,
  error: null,

  fetchBookings: async (userId: string, role: "client" | "worker") => {
    set({ isLoading: true, error: null });
    try {
      // In a real app, this would be an API call
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      const userBookings = mockBookings.filter(booking =>
        role === "client"
          ? booking.clientId === userId
          : booking.workerId === userId
      );
      
      set({ bookings: userBookings, isLoading: false });
      return userBookings;
    } catch (error) {
      set({
        isLoading: false,
        error: error instanceof Error ? error.message : "Failed to fetch bookings"
      });
      return [];
    }
  },

  createBooking: async (bookingData: Partial<Booking>) => {
    set({ isLoading: true, error: null });
    try {
      // In a real app, this would be an API call
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      const newBooking: Booking = {
        id: `b${Date.now()}`,
        status: "pending",
        paymentStatus: "pending",
        createdAt: new Date().toISOString(),
        ...bookingData,
      } as Booking;
      
      set(state => ({
        bookings: [...state.bookings, newBooking],
        isLoading: false
      }));
      
      return newBooking;
    } catch (error) {
      set({
        isLoading: false,
        error: error instanceof Error ? error.message : "Failed to create booking"
      });
      return null;
    }
  },

  updateBookingStatus: async (bookingId: string, status: Booking["status"]) => {
    set({ isLoading: true, error: null });
    try {
      // In a real app, this would be an API call
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      set(state => ({
        bookings: state.bookings.map(booking =>
          booking.id === bookingId
            ? { ...booking, status }
            : booking
        ),
        isLoading: false
      }));
    } catch (error) {
      set({
        isLoading: false,
        error: error instanceof Error ? error.message : "Failed to update booking"
      });
    }
  }
}));