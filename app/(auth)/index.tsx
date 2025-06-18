import React, { useEffect } from "react";
import { StyleSheet, View, Text, Image, Dimensions, Platform } from "react-native";
import { useRouter } from "expo-router";
import { LinearGradient } from "expo-linear-gradient";
import { StatusBar } from "expo-status-bar";
import Button from "@/components/Button";
import Logo from "@/components/Logo";
import { useAuthStore } from "@/store/authStore";

const { width, height } = Dimensions.get("window");

export default function WelcomeScreen() {
  const router = useRouter();
  const isAuthenticated = useAuthStore(state => state.isAuthenticated);
  
  useEffect(() => {
    if (isAuthenticated) {
      router.replace("/(app)/(tabs)");
    }
  }, [isAuthenticated]);

  const handleLogin = () => {
    router.push("/(auth)/login");
  };

  const handleSignUp = () => {
    router.push("/(auth)/register");
  };

  return (
    <View style={styles.container}>
      <StatusBar style="light" />
      
      <Image
        source={{ uri: "https://images.unsplash.com/photo-1581578731548-c64695cc6952?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80" }}
        style={styles.backgroundImage}
      />
      
      <LinearGradient
        colors={["rgba(0,0,0,0.1)", "rgba(0,0,0,0.7)", "rgba(0,0,0,0.9)"]}
        style={styles.gradient}
      />
      
      <View style={styles.content}>
        <View style={styles.logoContainer}>
          <Logo size="large" />
        </View>
        
        <View style={styles.textContainer}>
          <Text style={styles.title}>Find Skilled Workers Near You</Text>
          <Text style={styles.subtitle}>
            Connect with trusted professionals for all your service needs
          </Text>
        </View>
        
        <View style={styles.buttonContainer}>
          <Button
            title="Login"
            onPress={handleLogin}
            variant="primary"
            size="large"
            style={styles.button}
            fullWidth
          />
          <Button
            title="Create Account"
            onPress={handleSignUp}
            variant="outline"
            size="large"
            style={styles.button}
            textStyle={{ color: "#FFFFFF" }}
            fullWidth
          />
        </View>
        
        <Text style={styles.termsText}>
          By continuing, you agree to our Terms of Service and Privacy Policy
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#000",
  },
  backgroundImage: {
    position: "absolute",
    width,
    height,
    resizeMode: "cover",
  },
  gradient: {
    position: "absolute",
    left: 0,
    right: 0,
    top: 0,
    height,
  },
  content: {
    flex: 1,
    justifyContent: "flex-end",
    padding: 24,
    paddingBottom: Platform.OS === "ios" ? 50 : 24,
  },
  logoContainer: {
    position: "absolute",
    top: 60,
    left: 24,
  },
  textContainer: {
    marginBottom: 40,
  },
  title: {
    fontSize: 32,
    fontWeight: "bold",
    color: "#FFFFFF",
    marginBottom: 16,
  },
  subtitle: {
    fontSize: 18,
    color: "#FFFFFF",
    opacity: 0.8,
  },
  buttonContainer: {
    marginBottom: 24,
  },
  button: {
    marginBottom: 16,
    borderColor: "#FFFFFF",
  },
  termsText: {
    fontSize: 12,
    color: "#FFFFFF",
    opacity: 0.6,
    textAlign: "center",
  },
});