export interface User {
  id: string;
  name: string;
  email: string;
  phone: string;
  role: "client" | "worker" | "admin";
  avatarUrl: string;
  location: string;
  verified: boolean;
  createdAt: string;
}