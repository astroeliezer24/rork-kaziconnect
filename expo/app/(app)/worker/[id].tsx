import React, { useEffect, useState } from "react";
import {
  StyleSheet,
  View,
  Text,
  ScrollView,
  Image,
  TouchableOpacity,
  ActivityIndicator,
} from "react-native";
import { useLocalSearchParams, useRouter, Stack } from "expo-router";
import { SafeAreaView } from "react-native-safe-area-context";
import { Star, MapPin, Phone, Mail, Calendar, ArrowLeft, Share2, MessageCircle, Shield, Briefcase } from "lucide-react-native";
import Colors from "@/constants/colors";
import { useTheme } from "@/context/ThemeContext";
import { useWorkerStore } from "@/store/workerStore";
import { useServiceStore } from "@/store/serviceStore";
import Button from "@/components/Button";
import ServiceCard from "@/components/ServiceCard";
import { Worker } from "@/types/worker";
import { Service } from "@/types/service";

export default function WorkerProfileScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();
  const { theme } = useTheme();
  const colors = Colors[theme];
  
  const { fetchWorkerById, isLoading: isLoadingWorker } = useWorkerStore();
  const { fetchServicesByWorker, isLoading: isLoadingServices } = useServiceStore();
  
  const [worker, setWorker] = useState<Worker | null>(null);
  const [services, setServices] = useState<Service[]>([]);
  
  const isLoading = isLoadingWorker || isLoadingServices;

  useEffect(() => {
    if (id) {
      loadWorkerDetails();
    }
  }, [id]);

  const loadWorkerDetails = async () => {
    const workerData = await fetchWorkerById(id);
    if (workerData) {
      setWorker(workerData);
      const workerServices = await fetchServicesByWorker(id);
      setServices(workerServices);
    }
  };

  const handleContact = () => {
    // In a real app, implement contact functionality
    alert("Contact functionality would go here");
  };

  const handleShare = () => {
    // In a real app, implement sharing functionality
    alert("Share functionality would go here");
  };

  if (isLoading) {
    return (
      <View style={[styles.loadingContainer, { backgroundColor: colors.background }]}>
        <ActivityIndicator size="large" color={colors.tint} />
      </View>
    );
  }

  if (!worker) {
    return (
      <View style={[styles.loadingContainer, { backgroundColor: colors.background }]}>
        <Text style={{ color: colors.text }}>Worker not found</Text>
      </View>
    );
  }

  return (
    <>
      <Stack.Screen
        options={{
          headerShown: true,
          headerTitle: "",
          headerTransparent: true,
          headerLeft: () => (
            <TouchableOpacity
              style={[styles.headerButton, { backgroundColor: colors.background + "CC" }]}
              onPress={() => router.back()}
            >
              <ArrowLeft size={20} color={colors.text} />
            </TouchableOpacity>
          ),
          headerRight: () => (
            <TouchableOpacity
              style={[styles.headerButton, { backgroundColor: colors.background + "CC" }]}
              onPress={handleShare}
            >
              <Share2 size={20} color={colors.text} />
            </TouchableOpacity>
          ),
        }}
      />
      
      <ScrollView
        style={[styles.container, { backgroundColor: colors.background }]}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.profileHeader}>
          <View style={styles.coverImageContainer}>
            <Image
              source={{ uri: "https://images.unsplash.com/photo-1621905251189-08b45d6a269e?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80" }}
              style={styles.coverImage}
            />
          </View>
          
          <View style={styles.profileImageContainer}>
            <Image
              source={{ uri: worker.avatarUrl }}
              style={styles.profileImage}
            />
          </View>
        </View>
        
        <View style={styles.content}>
          <View style={styles.profileInfo}>
            <Text style={[styles.name, { color: colors.text }]}>
              {worker.name}
            </Text>
            <Text style={[styles.profession, { color: colors.placeholder }]}>
              {worker.profession}
            </Text>
            
            <View style={styles.ratingContainer}>
              <Star size={16} color={colors.accent} fill={colors.accent} />
              <Text style={[styles.rating, { color: colors.text }]}>
                {worker.rating.toFixed(1)}
              </Text>
              <Text style={[styles.reviewCount, { color: colors.placeholder }]}>
                ({worker.reviewCount} reviews)
              </Text>
            </View>
            
            <View style={styles.verifiedContainer}>
              <Shield size={16} color={worker.verified ? colors.success : colors.placeholder} />
              <Text
                style={[
                  styles.verifiedText,
                  { color: worker.verified ? colors.success : colors.placeholder },
                ]}
              >
                {worker.verified ? "Verified Professional" : "Unverified"}
              </Text>
            </View>
          </View>
          
          <View style={styles.statsContainer}>
            <View style={styles.statItem}>
              <Text style={[styles.statValue, { color: colors.text }]}>
                {worker.jobsCompleted}
              </Text>
              <Text style={[styles.statLabel, { color: colors.placeholder }]}>
                Jobs
              </Text>
            </View>
            
            <View style={styles.statItem}>
              <Text style={[styles.statValue, { color: colors.text }]}>
                {worker.yearsExperience}
              </Text>
              <Text style={[styles.statLabel, { color: colors.placeholder }]}>
                Years Exp.
              </Text>
            </View>
            
            <View style={styles.statItem}>
              <Text style={[styles.statValue, { color: colors.text }]}>
                {worker.responseRate}%
              </Text>
              <Text style={[styles.statLabel, { color: colors.placeholder }]}>
                Response
              </Text>
            </View>
          </View>
          
          <View style={styles.section}>
            <Text style={[styles.sectionTitle, { color: colors.text }]}>
              About
            </Text>
            <Text style={[styles.bio, { color: colors.text }]}>
              {worker.bio}
            </Text>
          </View>
          
          <View style={styles.section}>
            <Text style={[styles.sectionTitle, { color: colors.text }]}>
              Contact Information
            </Text>
            <View style={styles.contactInfo}>
              <View style={styles.contactItem}>
                <MapPin size={20} color={colors.tint} />
                <Text style={[styles.contactText, { color: colors.text }]}>
                  {worker.location}
                </Text>
              </View>
              <View style={styles.contactItem}>
                <Phone size={20} color={colors.tint} />
                <Text style={[styles.contactText, { color: colors.text }]}>
                  +254 712 345 678
                </Text>
              </View>
              <View style={styles.contactItem}>
                <Mail size={20} color={colors.tint} />
                <Text style={[styles.contactText, { color: colors.text }]}>
                  {worker.name.toLowerCase().replace(" ", ".")}@example.com
                </Text>
              </View>
            </View>
          </View>
          
          <View style={styles.section}>
            <Text style={[styles.sectionTitle, { color: colors.text }]}>
              Services Offered
            </Text>
            <View style={styles.servicesContainer}>
              {services.map(service => (
                <ServiceCard key={service.id} service={service} />
              ))}
            </View>
          </View>
          
          <View style={styles.section}>
            <Text style={[styles.sectionTitle, { color: colors.text }]}>
              Reviews
            </Text>
            <View style={styles.reviewSummary}>
              <View style={styles.reviewRating}>
                <Text style={[styles.reviewRatingValue, { color: colors.text }]}>
                  {worker.rating.toFixed(1)}
                </Text>
                <View style={styles.starsContainer}>
                  {[1, 2, 3, 4, 5].map(star => (
                    <Star
                      key={star}
                      size={16}
                      color={colors.accent}
                      fill={star <= Math.round(worker.rating) ? colors.accent : "transparent"}
                    />
                  ))}
                </View>
                <Text style={[styles.reviewRatingCount, { color: colors.placeholder }]}>
                  Based on {worker.reviewCount} reviews
                </Text>
              </View>
            </View>
            
            {/* Mock reviews */}
            <View style={[styles.reviewItem, { borderBottomColor: colors.border }]}>
              <View style={styles.reviewHeader}>
                <Image
                  source={{ uri: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80" }}
                  style={styles.reviewerImage}
                />
                <View style={styles.reviewerInfo}>
                  <Text style={[styles.reviewerName, { color: colors.text }]}>
                    Jane Doe
                  </Text>
                  <View style={styles.reviewDateContainer}>
                    <Calendar size={12} color={colors.placeholder} />
                    <Text style={[styles.reviewDate, { color: colors.placeholder }]}>
                      June 15, 2023
                    </Text>
                  </View>
                </View>
                <View style={styles.reviewRatingSmall}>
                  <Star size={14} color={colors.accent} fill={colors.accent} />
                  <Text style={[styles.reviewRatingSmallText, { color: colors.text }]}>
                    5.0
                  </Text>
                </View>
              </View>
              <Text style={[styles.reviewText, { color: colors.text }]}>
                Excellent service! Very professional and completed the job quickly. Would definitely hire again.
              </Text>
            </View>
            
            <View style={styles.reviewItem}>
              <View style={styles.reviewHeader}>
                <Image
                  source={{ uri: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80" }}
                  style={styles.reviewerImage}
                />
                <View style={styles.reviewerInfo}>
                  <Text style={[styles.reviewerName, { color: colors.text }]}>
                    John Smith
                  </Text>
                  <View style={styles.reviewDateContainer}>
                    <Calendar size={12} color={colors.placeholder} />
                    <Text style={[styles.reviewDate, { color: colors.placeholder }]}>
                      May 28, 2023
                    </Text>
                  </View>
                </View>
                <View style={styles.reviewRatingSmall}>
                  <Star size={14} color={colors.accent} fill={colors.accent} />
                  <Text style={[styles.reviewRatingSmallText, { color: colors.text }]}>
                    4.5
                  </Text>
                </View>
              </View>
              <Text style={[styles.reviewText, { color: colors.text }]}>
                Great work overall. Arrived on time and was very knowledgeable. The only small issue was that it took a bit longer than expected.
              </Text>
            </View>
            
            <TouchableOpacity style={styles.viewAllButton}>
              <Text style={[styles.viewAllText, { color: colors.tint }]}>
                View All Reviews
              </Text>
            </TouchableOpacity>
          </View>
        </View>
      </ScrollView>
      
      <SafeAreaView edges={["bottom"]} style={styles.bottomBarContainer}>
        <View
          style={[
            styles.bottomBar,
            { backgroundColor: colors.background, borderTopColor: colors.border },
          ]}
        >
          <Button
            title="Message"
            onPress={handleContact}
            variant="outline"
            size="medium"
            style={[styles.messageButton, { borderColor: colors.tint }]}
            textStyle={{ color: colors.tint }}
            leftIcon={<MessageCircle size={20} color={colors.tint} />}
          />
          <Button
            title="Contact Now"
            onPress={handleContact}
            variant="primary"
            size="medium"
            style={styles.contactButton}
          />
        </View>
      </SafeAreaView>
    </>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  headerButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: "center",
    justifyContent: "center",
    marginHorizontal: 8,
  },
  profileHeader: {
    height: 200,
    position: "relative",
  },
  coverImageContainer: {
    height: 150,
    overflow: "hidden",
  },
  coverImage: {
    width: "100%",
    height: "100%",
    resizeMode: "cover",
  },
  profileImageContainer: {
    position: "absolute",
    bottom: 0,
    left: 24,
    borderRadius: 50,
    borderWidth: 4,
    borderColor: "#FFFFFF",
    elevation: 4,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
  },
  profileImage: {
    width: 100,
    height: 100,
    borderRadius: 50,
  },
  content: {
    padding: 16,
    paddingTop: 8,
  },
  profileInfo: {
    marginLeft: 110,
    marginBottom: 24,
  },
  name: {
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 4,
  },
  profession: {
    fontSize: 16,
    marginBottom: 8,
  },
  ratingContainer: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 8,
  },
  rating: {
    fontSize: 16,
    fontWeight: "600",
    marginLeft: 4,
  },
  reviewCount: {
    fontSize: 14,
    marginLeft: 4,
  },
  verifiedContainer: {
    flexDirection: "row",
    alignItems: "center",
  },
  verifiedText: {
    fontSize: 14,
    marginLeft: 4,
  },
  statsContainer: {
    flexDirection: "row",
    justifyContent: "space-around",
    marginBottom: 24,
    paddingVertical: 16,
    borderTopWidth: 1,
    borderBottomWidth: 1,
    borderColor: "#EEEEEE",
  },
  statItem: {
    alignItems: "center",
  },
  statValue: {
    fontSize: 20,
    fontWeight: "bold",
    marginBottom: 4,
  },
  statLabel: {
    fontSize: 14,
  },
  section: {
    marginBottom: 24,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: "600",
    marginBottom: 16,
  },
  bio: {
    fontSize: 16,
    lineHeight: 24,
  },
  contactInfo: {
    marginBottom: 8,
  },
  contactItem: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 12,
  },
  contactText: {
    fontSize: 16,
    marginLeft: 12,
  },
  servicesContainer: {
    marginTop: 8,
  },
  reviewSummary: {
    alignItems: "center",
    marginBottom: 24,
  },
  reviewRating: {
    alignItems: "center",
  },
  reviewRatingValue: {
    fontSize: 48,
    fontWeight: "bold",
    marginBottom: 8,
  },
  starsContainer: {
    flexDirection: "row",
    marginBottom: 8,
  },
  reviewRatingCount: {
    fontSize: 14,
  },
  reviewItem: {
    marginBottom: 16,
    paddingBottom: 16,
    borderBottomWidth: 1,
  },
  reviewHeader: {
    flexDirection: "row",
    marginBottom: 8,
  },
  reviewerImage: {
    width: 40,
    height: 40,
    borderRadius: 20,
    marginRight: 12,
  },
  reviewerInfo: {
    flex: 1,
  },
  reviewerName: {
    fontSize: 16,
    fontWeight: "500",
    marginBottom: 4,
  },
  reviewDateContainer: {
    flexDirection: "row",
    alignItems: "center",
  },
  reviewDate: {
    fontSize: 12,
    marginLeft: 4,
  },
  reviewRatingSmall: {
    flexDirection: "row",
    alignItems: "center",
  },
  reviewRatingSmallText: {
    fontSize: 14,
    fontWeight: "500",
    marginLeft: 4,
  },
  reviewText: {
    fontSize: 14,
    lineHeight: 20,
  },
  viewAllButton: {
    alignItems: "center",
    paddingVertical: 8,
  },
  viewAllText: {
    fontSize: 16,
    fontWeight: "500",
  },
  bottomBarContainer: {
    backgroundColor: "transparent",
  },
  bottomBar: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderTopWidth: 1,
  },
  messageButton: {
    flex: 1,
    marginRight: 12,
  },
  contactButton: {
    flex: 1,
  },
});