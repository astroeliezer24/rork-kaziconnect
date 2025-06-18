import React from "react";
import { Tabs } from "expo-router";
import { Home, Search, Calendar, User, Plus } from "lucide-react-native";
import Colors from "@/constants/colors";
import { useTheme } from "@/context/ThemeContext";
import { useAuthStore } from "@/store/authStore";
import { TouchableOpacity, StyleSheet, View } from "react-native";

export default function TabLayout() {
  const { theme } = useTheme();
  const colors = Colors[theme];
  const user = useAuthStore(state => state.user);
  const isWorker = user?.role === "worker";

  return (
    <Tabs
      screenOptions={{
        tabBarActiveTintColor: colors.tint,
        tabBarInactiveTintColor: colors.tabIconDefault,
        tabBarStyle: {
          backgroundColor: colors.background,
          borderTopColor: colors.border,
        },
        headerStyle: {
          backgroundColor: colors.background,
        },
        headerTintColor: colors.text,
        headerShadowVisible: false,
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: "Home",
          tabBarIcon: ({ color, size }) => <Home size={size} color={color} />,
        }}
      />
      
      <Tabs.Screen
        name="search"
        options={{
          title: "Explore",
          tabBarIcon: ({ color, size }) => <Search size={size} color={color} />,
        }}
      />
      
      {isWorker && (
        <Tabs.Screen
          name="add-service"
          options={{
            title: "",
            tabBarIcon: ({ color }) => (
              <View style={styles.addButtonContainer}>
                <TouchableOpacity style={[styles.addButton, { backgroundColor: colors.tint }]}>
                  <Plus size={24} color="#FFFFFF" />
                </TouchableOpacity>
              </View>
            ),
          }}
        />
      )}
      
      <Tabs.Screen
        name="bookings"
        options={{
          title: "Bookings",
          tabBarIcon: ({ color, size }) => <Calendar size={size} color={color} />,
        }}
      />
      
      <Tabs.Screen
        name="profile"
        options={{
          title: "Profile",
          tabBarIcon: ({ color, size }) => <User size={size} color={color} />,
        }}
      />
    </Tabs>
  );
}

const styles = StyleSheet.create({
  addButtonContainer: {
    position: "absolute",
    top: -10,
    alignItems: "center",
    justifyContent: "center",
  },
  addButton: {
    width: 56,
    height: 56,
    borderRadius: 28,
    alignItems: "center",
    justifyContent: "center",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 3,
    elevation: 5,
  },
});