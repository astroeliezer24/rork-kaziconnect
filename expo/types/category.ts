import { ReactNode } from "react";

export interface Category {
  id: string;
  name: string;
  icon: ReactNode;
  color: string;
  serviceCount: number;
}