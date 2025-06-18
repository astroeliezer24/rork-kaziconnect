import React from "react";
import {
  StyleSheet,
  View,
  Text,
  Image,
  ScrollView,
  TouchableOpacity,
  Alert,
  Platform,
  Animated,
  ActivityIndicator,
} from "react-native";
import { useRouter } from "expo-router";
import { SafeAreaView } from "react-native-safe-area-context";
import {
  Settings,
  LogOut,
  Star,
  MapPin,
  Phone,
  Mail,
  Shield,
  Calendar,
  DollarSign,
  Camera,
} from "lucide-react-native";
import Colors from "@/constants/colors";
import { useTheme } from "@/context/ThemeContext";
import { useAuthStore } from "@/store/authStore";
import Button from "@/components/Button";
import Card from "@/components/Card";
import { useScaleAnimation } from "@/hooks/use-animation";

// Rest of the file remains the same...