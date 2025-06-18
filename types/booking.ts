export interface Booking {
  id: string;
  serviceId: string;
  clientId: string;
  workerId: string;
  status: "pending" | "confirmed" | "completed" | "cancelled";
  scheduledDate: string;
  scheduledTime: string;
  totalAmount: number;
  paymentStatus: "pending" | "paid" | "refunded";
  createdAt: string;
}