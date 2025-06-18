import React, { useEffect, useState } from "react";
import {
  StyleSheet,
  View,
  Text,
  ScrollView,
  Image,
  TouchableOpacity,
  Dimensions,
  ActivityIndicator,
  Alert,
} from "react-native";
import { useLocalSearchParams, useRouter, Stack } from "expo-router";
import { SafeAreaView } from "react-native-safe-area-context";
import { Star, MapPin, Clock, DollarSign, Calendar, ArrowLeft, Share2, Heart } from "lucide-react-native";
import Colors from "@/constants/colors";
import { useTheme } from "@/context/ThemeContext";
import { useAuthStore } from "@/store/authStore";
import { useServiceStore } from "@/store/serviceStore";
import { useWorkerStore } from "@/store/workerStore";
import { useBookingStore } from "@/store/bookingStore";
import Button from "@/components/Button";
import Card from "@/components/Card";
import { Service } from "@/types/service";
import { Worker } from "@/types/worker";

const { width } = Dimensions.get("window");

export default function ServiceDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();
  const { theme } = useTheme();
  const colors = Colors[theme];
  
  const user = useAuthStore(state => state.user);
  const { fetchServiceById, isLoading: isLoadingService } = useServiceStore();
  const { fetchWorkerById, isLoading: isLoadingWorker } = useWorkerStore();
  const { createBooking, isLoading: isCreatingBooking } = useBookingStore();
  
  const [service, setService] = useState<Service | null>(null);
  const [worker, setWorker] = useState<Worker | null>(null);
  const [selectedDate, setSelectedDate] = useState<string | null>(null);
  const [selectedTime, setSelectedTime] = useState<string | null>(null);
  const [isBooking, setIsBooking] = useState(false);
  
  const isLoading = isLoadingService || isLoadingWorker;
  const isOwner = user?.id === worker?.id;

  useEffect(() => {
    if (id) {
      loadServiceDetails();
    }
  }, [id]);

  const loadServiceDetails = async () => {
    const serviceData = await fetchServiceById(id);
    if (serviceData) {
      setService(serviceData);
      const workerData = await fetchWorkerById(serviceData.workerId);
      if (workerData) {
        setWorker(workerData);
      }
    }
  };

  const handleBookNow = () => {
    setIsBooking(true);
  };

  const handleConfirmBooking = async () => {
    if (!user || !service || !worker) return;
    
    if (!selectedDate || !selectedTime) {
      Alert.alert("Booking Error", "Please select a date and time for your booking");
      return;
    }
    
    try {
      const booking = await createBooking({
        serviceId: service.id,
        clientId: user.id,
        workerId: worker.id,
        scheduledDate: selectedDate,
        scheduledTime: selectedTime,
        totalAmount: service.price,
      });
      
      if (booking) {
        Alert.alert(
          "Booking Successful",
          "Your booking request has been sent to the service provider",
          [
            {
              text: "View Bookings",
              onPress: () => router.push("/(app)/(tabs)/bookings"),
            },
            {
              text: "OK",
              onPress: () => setIsBooking(false),
            },
          ]
        );
      }
    } catch (error) {
      Alert.alert("Booking Error", "There was an error creating your booking. Please try again.");
    }
  };

  const handleShare = () => {
    // In a real app, implement sharing functionality
    Alert.alert("Share", "Sharing functionality would go here");
  };

  const handleFavorite = () => {
    // In a real app, implement favorite functionality
    Alert.alert("Favorite", "Favorite functionality would go here");
  };

  // Generate some mock dates for booking
  const getDates = () => {
    const dates = [];
    const today = new Date();
    
    for (let i = 1; i <= 7; i++) {
      const date = new Date(today);
      date.setDate(today.getDate() + i);
      
      const formattedDate = date.toLocaleDateString("en-US", {
        month: "short",
        day: "numeric",
      });
      
      const dayName = date.toLocaleDateString("en-US", { weekday: "short" });
      
      dates.push({
        date: formattedDate,
        day: dayName,
        full: date.toISOString().split("T")[0],
      });
    }
    
    return dates;
  };

  // Generate some mock time slots for booking
  const getTimeSlots = () => {
    return [
      "9:00 AM - 11:00 AM",
      "11:00 AM - 1:00 PM",
      "1:00 PM - 3:00 PM",
      "3:00 PM - 5:00 PM",
    ];
  };

  if (isLoading) {
    return (
      <View style={[styles.loadingContainer, { backgroundColor: colors.background }]}>
        <ActivityIndicator size="large" color={colors.tint} />
      </View>
    );
  }

  if (!service || !worker) {
    return (
      <View style={[styles.loadingContainer, { backgroundColor: colors.background }]}>
        <Text style={{ color: colors.text }}>Service not found</Text>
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
            <View style={styles.headerRightContainer}>
              <TouchableOpacity
                style={[styles.headerButton, { backgroundColor: colors.background + "CC" }]}
                onPress={handleShare}
              >
                <Share2 size={20} color={colors.text} />
              </TouchableOpacity>
              <TouchableOpacity
                style={[styles.headerButton, { backgroundColor: colors.background + "CC" }]}
                onPress={handleFavorite}
              >
                <Heart size={20} color={colors.text} />
              </TouchableOpacity>
            </View>
          ),
        }}
      />
      
      <ScrollView
        style={[styles.container, { backgroundColor: colors.background }]}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.imageContainer}>
          <ScrollView
            horizontal
            pagingEnabled
            showsHorizontalScrollIndicator={false}
          >
            {service.images.map((image, index) => (
              <Image
                key={index}
                source={{ uri: image }}
                style={styles.image}
                resizeMode="cover"
              />
            ))}
          </ScrollView>
        </View>
        
        <View style={styles.content}>
          <View style={styles.header}>
            <Text style={[styles.title, { color: colors.text }]}>
              {service.title}
            </Text>
            <View style={styles.ratingContainer}>
              <Star size={16} color={colors.accent} fill={colors.accent} />
              <Text style={[styles.rating, { color: colors.text }]}>
                {service.rating.toFixed(1)}
              </Text>
              <Text style={[styles.reviewCount, { color: colors.placeholder }]}>
                ({service.reviewCount} reviews)
              </Text>
            </View>
          </View>
          
          <View style={styles.detailsContainer}>
            <View style={styles.detailItem}>
              <MapPin size={16} color={colors.placeholder} />
              <Text style={[styles.detailText, { color: colors.text }]}>
                {service.location}
              </Text>
            </View>
            
            <View style={styles.detailItem}>
              <Clock size={16} color={colors.placeholder} />
              <Text style={[styles.detailText, { color: colors.text }]}>
                {service.availableTime}
              </Text>
            </View>
            
            <View style={styles.detailItem}>
              <DollarSign size={16} color={colors.placeholder} />
              <Text style={[styles.detailText, { color: colors.text }]}>
                KSh {service.price.toLocaleString()} {service.priceUnit}
              </Text>
            </View>
          </View>
          
          <View style={styles.section}>
            <Text style={[styles.sectionTitle, { color: colors.text }]}>
              Description
            </Text>
            <Text style={[styles.description, { color: colors.text }]}>
              {service.description}
            </Text>
          </View>
          
          <View style={styles.section}>
            <Text style={[styles.sectionTitle, { color: colors.text }]}>
              Service Provider
            </Text>
            <Card style={styles.providerCard}>
              <View style={styles.providerContent}>
                <Image
                  source={{ uri: worker.avatarUrl }}
                  style={styles.providerImage}
                />
                <View style={styles.providerInfo}>
                  <Text style={[styles.providerName, { color: colors.text }]}>
                    {worker.name}
                  </Text>
                  <Text style={[styles.providerProfession, { color: colors.placeholder }]}>
                    {worker.profession}
                  </Text>
                  <View style={styles.providerRating}>
                    <Star size={14} color={colors.accent} fill={colors.accent} />
                    <Text style={[styles.providerRatingText, { color: colors.text }]}>
                      {worker.rating.toFixed(1)} ({worker.reviewCount} reviews)
                    </Text>
                  </View>
                </View>
              </View>
              <TouchableOpacity
                style={[styles.viewProfileButton, { borderColor: colors.tint }]}
                onPress={() => router.push(`/worker/${worker.id}`)}
              >
                <Text style={[styles.viewProfileText, { color: colors.tint }]}>
                  View Profile
                </Text>
              </TouchableOpacity>
            </Card>
          </View>
          
          {isBooking && (
            <View style={styles.section}>
              <Text style={[styles.sectionTitle, { color: colors.text }]}>
                Book This Service
              </Text>
              
              <Text style={[styles.bookingLabel, { color: colors.text }]}>
                Select Date
              </Text>
              <ScrollView
                horizontal
                showsHorizontalScrollIndicator={false}
                contentContainerStyle={styles.datesContainer}
              >
                {getDates().map((date, index) => (
                  <TouchableOpacity
                    key={index}
                    style={[
                      styles.dateItem,
                      {
                        backgroundColor:
                          selectedDate === date.full
                            ? colors.tint
                            : colors.card,
                        borderColor:
                          selectedDate === date.full
                            ? colors.tint
                            : colors.border,
                      },
                    ]}
                    onPress={() => setSelectedDate(date.full)}
                  >
                    <Text
                      style={[
                        styles.dateDay,
                        {
                          color:
                            selectedDate === date.full
                              ? "#FFFFFF"
                              : colors.placeholder,
                        },
                      ]}
                    >
                      {date.day}
                    </Text>
                    <Text
                      style={[
                        styles.dateText,
                        {
                          color:
                            selectedDate === date.full
                              ? "#FFFFFF"
                              : colors.text,
                        },
                      ]}
                    >
                      {date.date}
                    </Text>
                  </TouchableOpacity>
                ))}
              </ScrollView>
              
              <Text style={[styles.bookingLabel, { color: colors.text }]}>
                Select Time
              </Text>
              <View style={styles.timeContainer}>
                {getTimeSlots().map((time, index) => (
                  <TouchableOpacity
                    key={index}
                    style={[
                      styles.timeItem,
                      {
                        backgroundColor:
                          selectedTime === time ? colors.tint : colors.card,
                        borderColor:
                          selectedTime === time ? colors.tint : colors.border,
                      },
                    ]}
                    onPress={() => setSelectedTime(time)}
                  >
                    <Clock
                      size={14}
                      color={selectedTime === time ? "#FFFFFF" : colors.placeholder}
                    />
                    <Text
                      style={[
                        styles.timeText,
                        {
                          color: selectedTime === time ? "#FFFFFF" : colors.text,
                        },
                      ]}
                    >
                      {time}
                    </Text>
                  </TouchableOpacity>
                ))}
              </View>
              
              <Button
                title="Confirm Booking"
                onPress={handleConfirmBooking}
                variant="primary"
                size="large"
                loading={isCreatingBooking}
                disabled={!selectedDate || !selectedTime}
                fullWidth
                style={styles.confirmButton}
              />
            </View>
          )}
        </View>
      </ScrollView>
      
      {!isBooking && !isOwner && (
        <SafeAreaView edges={["bottom"]} style={styles.bottomBarContainer}>
          <View
            style={[
              styles.bottomBar,
              { backgroundColor: colors.background, borderTopColor: colors.border },
            ]}
          >
            <View style={styles.priceContainer}>
              <Text style={[styles.price, { color: colors.text }]}>
                KSh {service.price.toLocaleString()}
              </Text>
              <Text style={[styles.priceUnit, { color: colors.placeholder }]}>
                {service.priceUnit}
              </Text>
            </View>
            <Button
              title="Book Now"
              onPress={handleBookNow}
              variant="primary"
              size="medium"
              style={styles.bookButton}
            />
          </View>
        </SafeAreaView>
      )}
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
  headerRightContainer: {
    flexDirection: "row",
  },
  imageContainer: {
    width,
    height: 300,
  },
  image: {
    width,
    height: 300,
  },
  content: {
    padding: 16,
  },
  header: {
    marginBottom: 16,
  },
  title: {
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 8,
  },
  ratingContainer: {
    flexDirection: "row",
    alignItems: "center",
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
  detailsContainer: {
    marginBottom: 24,
  },
  detailItem: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 8,
  },
  detailText: {
    fontSize: 16,
    marginLeft: 8,
  },
  section: {
    marginBottom: 24,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: "600",
    marginBottom: 12,
  },
  description: {
    fontSize: 16,
    lineHeight: 24,
  },
  providerCard: {
    padding: 16,
  },
  providerContent: {
    flexDirection: "row",
    marginBottom: 16,
  },
  providerImage: {
    width: 60,
    height: 60,
    borderRadius: 30,
    marginRight: 16,
  },
  providerInfo: {
    flex: 1,
  },
  providerName: {
    fontSize: 18,
    fontWeight: "600",
    marginBottom: 4,
  },
  providerProfession: {
    fontSize: 14,
    marginBottom: 4,
  },
  providerRating: {
    flexDirection: "row",
    alignItems: "center",
  },
  providerRatingText: {
    fontSize: 14,
    marginLeft: 4,
  },
  viewProfileButton: {
    alignSelf: "flex-start",
    paddingVertical: 8,
    paddingHorizontal: 16,
    borderRadius: 4,
    borderWidth: 1,
  },
  viewProfileText: {
    fontSize: 14,
    fontWeight: "500",
  },
  bookingLabel: {
    fontSize: 16,
    fontWeight: "500",
    marginBottom: 12,
  },
  datesContainer: {
    paddingBottom: 16,
  },
  dateItem: {
    width: 80,
    height: 80,
    borderRadius: 8,
    alignItems: "center",
    justifyContent: "center",
    marginRight: 12,
    borderWidth: 1,
  },
  dateDay: {
    fontSize: 14,
    marginBottom: 4,
  },
  dateText: {
    fontSize: 16,
    fontWeight: "500",
  },
  timeContainer: {
    flexDirection: "row",
    flexWrap: "wrap",
    marginBottom: 24,
  },
  timeItem: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 8,
    paddingHorizontal: 12,
    borderRadius: 8,
    marginRight: 12,
    marginBottom: 12,
    borderWidth: 1,
  },
  timeText: {
    fontSize: 14,
    marginLeft: 4,
  },
  confirmButton: {
    marginTop: 8,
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
  priceContainer: {
    flexDirection: "row",
    alignItems: "baseline",
  },
  price: {
    fontSize: 24,
    fontWeight: "bold",
  },
  priceUnit: {
    fontSize: 14,
    marginLeft: 4,
  },
  bookButton: {
    minWidth: 120,
  },
});