import React from "react";
import { Wrench, Zap, Paintbrush, Hammer, Trash2, Scissors, Car, Laptop, Home, Utensils, Shirt, Leaf } from "lucide-react-native";
import Colors from "@/constants/colors";

export const getCategories = (theme: "light" | "dark") => {
  const colors = Colors[theme];
  
  return [
    {
      id: "c1",
      name: "Plumbing",
      icon: <Wrench size={20} color="#4A90E2" />,
      color: "#4A90E2",
      serviceCount: 24
    },
    {
      id: "c2",
      name: "Electrical",
      icon: <Zap size={20} color="#F5A623" />,
      color: "#F5A623",
      serviceCount: 18
    },
    {
      id: "c3",
      name: "Painting",
      icon: <Paintbrush size={20} color="#7ED321" />,
      color: "#7ED321",
      serviceCount: 15
    },
    {
      id: "c4",
      name: "Carpentry",
      icon: <Hammer size={20} color="#BD10E0" />,
      color: "#BD10E0",
      serviceCount: 12
    },
    {
      id: "c5",
      name: "Cleaning",
      icon: <Trash2 size={20} color="#50E3C2" />,
      color: "#50E3C2",
      serviceCount: 30
    },
    {
      id: "c6",
      name: "Gardening",
      icon: <Leaf size={20} color="#4CAF50" />,
      color: "#4CAF50",
      serviceCount: 10
    },
    {
      id: "c7",
      name: "Beauty",
      icon: <Scissors size={20} color="#FF5E87" />,
      color: "#FF5E87",
      serviceCount: 22
    },
    {
      id: "c8",
      name: "Auto Repair",
      icon: <Car size={20} color="#9013FE" />,
      color: "#9013FE",
      serviceCount: 14
    },
    {
      id: "c9",
      name: "Tech Support",
      icon: <Laptop size={20} color="#00BCD4" />,
      color: "#00BCD4",
      serviceCount: 16
    },
    {
      id: "c10",
      name: "Home Decor",
      icon: <Home size={20} color="#FF9800" />,
      color: "#FF9800",
      serviceCount: 8
    },
    {
      id: "c11",
      name: "Catering",
      icon: <Utensils size={20} color="#E91E63" />,
      color: "#E91E63",
      serviceCount: 11
    },
    {
      id: "c12",
      name: "Laundry",
      icon: <Shirt size={20} color="#3F51B5" />,
      color: "#3F51B5",
      serviceCount: 9
    }
  ];
};