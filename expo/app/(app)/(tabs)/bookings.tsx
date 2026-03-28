import React, { useEffect, useState } from "react";
import { StyleSheet, View, Text, FlatList, ActivityIndicator } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import Colors from "@/constants/colors";
import { useTheme } from "@/context/ThemeContext";
import { useAuthStore } from "@/store/authStore";
import { useBookingStore } from "@/store/bookingStore";
import { Booking } from "@/types/booking";

export default function BookingsScreen() {
  const { theme } = useTheme();
  const colors = Colors[theme];
  const user = useAuthStore(state => state.user);
  const { fetchBookings, isLoading } = useBookingStore();
  const [bookings, setBookings] = useState<Booking[]>([]);

  useEffect(() => {
    if (user) {
      loadBookings();
    }
  }, [user]);

  const loadBookings = async () => {
    if (!user) return;
    const role = user.role === "worker" ? "worker" : "client";
    const userBookings = await fetchBookings(user.id, role);
    setBookings(userBookings);
  };

  if (isLoading) {
    return (
      <View style={[styles.container, { backgroundColor: colors.background }]}>
        <ActivityIndicator size="large" color={colors.tint} />
      </View>
    );
  }

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]}>
      <View style={styles.header}>
        <Text style={[styles.title, { color: colors.text }]}>My Bookings</Text>
      </View>

      <FlatList
        data={bookings}
        keyExtractor={item => item.id}
        renderItem={({ item }) => (
          <View style={[styles.bookingCard, { backgroundColor: colors.card }]}>
            <Text style={[styles.bookingTitle, { color: colors.text }]}>
              Booking #{item.id}
            </Text>
            <Text style={[styles.bookingDetail, { color: colors.placeholder }]}>
              Date: {item.scheduledDate}
            </Text>
            <Text style={[styles.bookingDetail, { color: colors.placeholder }]}>
              Time: {item.scheduledTime}
            </Text>
            <Text style={[styles.bookingDetail, { color: colors.placeholder }]}>
              Amount: KSh {item.totalAmount.toLocaleString()}
            </Text>
            <View style={styles.statusContainer}>
              <Text
                style={[
                  styles.status,
                  {
                    backgroundColor:
                      item.status === "completed"
                        ? colors.success + "20"
                        : item.status === "cancelled"
                        ? colors.error + "20"
                        : colors.warning + "20",
                    color:
                      item.status === "completed"
                        ? colors.success
                        : item.status === "cancelled"
                        ? colors.error
                        : colors.warning,
                  },
                ]}
              >
                {item.status.toUpperCase()}
              </Text>
            </View>
          </View>
        )}
        contentContainerStyle={styles.list}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    padding: 16,
  },
  title: {
    fontSize: 24,
    fontWeight: "bold",
  },
  list: {
    padding: 16,
  },
  bookingCard: {
    padding: 16,
    borderRadius: 12,
    marginBottom: 16,
  },
  bookingTitle: {
    fontSize: 18,
    fontWeight: "600",
    marginBottom: 8,
  },
  bookingDetail: {
    fontSize: 14,
    marginBottom: 4,
  },
  statusContainer: {
    marginTop: 8,
  },
  status: {
    alignSelf: "flex-start",
    paddingVertical: 4,
    paddingHorizontal: 8,
    borderRadius: 4,
    fontSize: 12,
    fontWeight: "500",
  },
});