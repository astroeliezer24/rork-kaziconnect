import { Booking } from "@/types/booking";

export const bookings: Booking[] = [
  {
    id: "b1",
    serviceId: "s1",
    clientId: "c1",
    workerId: "w1",
    status: "completed",
    scheduledDate: "2023-06-15",
    scheduledTime: "10:00 AM - 12:00 PM",
    totalAmount: 3000,
    paymentStatus: "paid",
    createdAt: "2023-06-10T08:30:00Z"
  },
  {
    id: "b2",
    serviceId: "s2",
    clientId: "c1",
    workerId: "w2",
    status: "confirmed",
    scheduledDate: "2023-07-20",
    scheduledTime: "2:00 PM - 4:00 PM",
    totalAmount: 4000,
    paymentStatus: "paid",
    createdAt: "2023-07-15T14:45:00Z"
  },
  {
    id: "b3",
    serviceId: "s3",
    clientId: "c2",
    workerId: "w3",
    status: "pending",
    scheduledDate: "2023-07-25",
    scheduledTime: "9:00 AM - 5:00 PM",
    totalAmount: 12000,
    paymentStatus: "pending",
    createdAt: "2023-07-18T10:15:00Z"
  },
  {
    id: "b4",
    serviceId: "s4",
    clientId: "c3",
    workerId: "w4",
    status: "cancelled",
    scheduledDate: "2023-07-12",
    scheduledTime: "11:00 AM - 1:00 PM",
    totalAmount: 3500,
    paymentStatus: "refunded",
    createdAt: "2023-07-05T16:20:00Z"
  },
  {
    id: "b5",
    serviceId: "s5",
    clientId: "c2",
    workerId: "w5",
    status: "completed",
    scheduledDate: "2023-07-08",
    scheduledTime: "8:00 AM - 12:00 PM",
    totalAmount: 5000,
    paymentStatus: "paid",
    createdAt: "2023-07-01T09:10:00Z"
  }
];