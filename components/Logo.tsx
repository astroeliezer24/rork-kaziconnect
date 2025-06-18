import React from "react";
import { StyleSheet, Text, View, Animated } from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import Colors from "@/constants/colors";
import { useTheme } from "@/context/ThemeContext";

interface LogoProps {
  size?: "small" | "medium" | "large";
  animated?: boolean;
}

export default function Logo({ size = "medium", animated = true }: LogoProps) {
  const { theme } = useTheme();
  const colors = Colors[theme];
  
  const rotateAnim = React.useRef(new Animated.Value(0)).current;
  const scaleAnim = React.useRef(new Animated.Value(1)).current;

  React.useEffect(() => {
    if (animated) {
      Animated.loop(
        Animated.sequence([
          Animated.timing(rotateAnim, {
            toValue: 1,
            duration: 2000,
            useNativeDriver: true,
          }),
          Animated.timing(rotateAnim, {
            toValue: 0,
            duration: 2000,
            useNativeDriver: true,
          }),
        ])
      ).start();

      Animated.loop(
        Animated.sequence([
          Animated.timing(scaleAnim, {
            toValue: 1.1,
            duration: 1000,
            useNativeDriver: true,
          }),
          Animated.timing(scaleAnim, {
            toValue: 1,
            duration: 1000,
            useNativeDriver: true,
          }),
        ])
      ).start();
    }
  }, [animated]);

  const spin = rotateAnim.interpolate({
    inputRange: [0, 1],
    outputRange: ["0deg", "360deg"],
  });

  const getFontSize = () => {
    switch (size) {
      case "small":
        return 18;
      case "medium":
        return 24;
      case "large":
        return 32;
    }
  };

  const getIconSize = () => {
    switch (size) {
      case "small":
        return 16;
      case "medium":
        return 20;
      case "large":
        return 28;
    }
  };

  return (
    <View style={styles.container}>
      <Animated.View
        style={[
          styles.iconWrapper,
          {
            transform: animated ? [
              { rotate: spin },
              { scale: scaleAnim }
            ] : [],
          },
        ]}
      >
        <LinearGradient
          colors={[colors.tint, colors.accent]}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={[
            styles.iconContainer,
            { width: getIconSize() * 1.5, height: getIconSize() * 1.5 },
          ]}
        >
          <Text style={[styles.icon, { fontSize: getIconSize() }]}>S</Text>
        </LinearGradient>
      </Animated.View>
      
      <View style={styles.textContainer}>
        <Text style={[styles.text, { color: colors.text, fontSize: getFontSize() }]}>
          <Text style={{ color: colors.tint }}>Skill</Text>
          <Text style={{ color: colors.accent }}>Link</Text>
        </Text>
        <Text style={[styles.tagline, { color: colors.placeholder }]}>
          Connect with skilled professionals
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "center",
  },
  iconWrapper: {
    marginRight: 8,
  },
  iconContainer: {
    borderRadius: 12,
    alignItems: "center",
    justifyContent: "center",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
    elevation: 4,
  },
  icon: {
    color: "#FFFFFF",
    fontWeight: "bold",
  },
  textContainer: {
    flexDirection: "column",
  },
  text: {
    fontWeight: "bold",
  },
  tagline: {
    fontSize: 10,
    marginTop: 2,
  },
});