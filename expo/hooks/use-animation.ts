import { useRef } from "react";
import { Animated, Platform } from "react-native";

export function useSlideAnimation(duration = 300) {
  const slideAnim = useRef(new Animated.Value(0)).current;

  const slideIn = () => {
    if (Platform.OS === "web") return;
    
    Animated.spring(slideAnim, {
      toValue: 1,
      useNativeDriver: true,
      tension: 20,
      friction: 7,
    }).start();
  };

  const slideOut = () => {
    if (Platform.OS === "web") return;
    
    Animated.spring(slideAnim, {
      toValue: 0,
      useNativeDriver: true,
      tension: 20,
      friction: 7,
    }).start();
  };

  return {
    slideAnim,
    slideIn,
    slideOut,
  };
}

export function useFadeAnimation(duration = 300) {
  const fadeAnim = useRef(new Animated.Value(0)).current;

  const fadeIn = () => {
    if (Platform.OS === "web") return;
    
    Animated.timing(fadeAnim, {
      toValue: 1,
      duration,
      useNativeDriver: true,
    }).start();
  };

  const fadeOut = () => {
    if (Platform.OS === "web") return;
    
    Animated.timing(fadeAnim, {
      toValue: 0,
      duration,
      useNativeDriver: true,
    }).start();
  };

  return {
    fadeAnim,
    fadeIn,
    fadeOut,
  };
}

export function useScaleAnimation(duration = 300) {
  const scaleAnim = useRef(new Animated.Value(1)).current;

  const scaleTo = (value: number) => {
    if (Platform.OS === "web") return;
    
    Animated.spring(scaleAnim, {
      toValue: value,
      useNativeDriver: true,
      tension: 20,
      friction: 7,
    }).start();
  };

  return {
    scaleAnim,
    scaleTo,
  };
}