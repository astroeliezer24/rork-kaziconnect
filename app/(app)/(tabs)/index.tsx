import React, { useEffect, useState } from "react";
import { StyleSheet, View, Text, ScrollView, RefreshControl, TouchableOpacity } from "react-native";
import { useRouter } from "expo-router";
import { MapPin, Search } from "lucide-react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import Colors from "@/constants/colors";
import { useTheme } from "@/context/ThemeContext";
import { useAuthStore } from "@/store/authStore";
import { useServiceStore } from "@/store/serviceStore";
import { useWorkerStore } from "@/store/workerStore";
import { getCategories } from "@/mocks/categories";
import ServiceCard from "@/components/ServiceCard";
import WorkerCard from "@/components/WorkerCard";
import CategoryCard from "@/components/CategoryCard";
import Input from "@/components/Input";

export default function HomeScreen() {
  const router = useRouter();
  const { theme } = useTheme();
  const colors = Colors[theme];
  const user = useAuthStore(state => state.user);
  const { services, featuredServices, popularServices, fetchServices } = useServiceStore();
  const { topRatedWorkers, fetchWorkers } = useWorkerStore();
  
  const [refreshing, setRefreshing] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  
  const categories = getCategories(theme);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    await Promise.all([fetchServices(), fetchWorkers()]);
  };

  const handleRefresh = async () => {
    setRefreshing(true);
    await loadData();
    setRefreshing(false);
  };

  const handleSearch = () => {
    if (searchQuery.trim()) {
      router.push({
        pathname: "/search",
        params: { query: searchQuery }
      });
    }
  };

  const handleViewAllServices = () => {
    router.push("/services");
  };

  const handleViewAllWorkers = () => {
    router.push("/workers");
  };

  const handleViewAllCategories = () => {
    router.push("/categories");
  };

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]} edges={["top"]}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={handleRefresh} />
        }
      >
        <View style={styles.header}>
          <View>
            <Text style={[styles.greeting, { color: colors.text }]}>
              Hello, {user?.name?.split(" ")[0] || "Guest"}
            </Text>
            <View style={styles.locationContainer}>
              <MapPin size={16} color={colors.placeholder} />
              <Text style={[styles.location, { color: colors.placeholder }]}>
                {user?.location || "Nairobi, Kenya"}
              </Text>
            </View>
          </View>
        </View>
        
        <View style={styles.searchContainer}>
          <Input
            placeholder="Search for services or workers..."
            value={searchQuery}
            onChangeText={setSearchQuery}
            containerStyle={styles.searchInputContainer}
            leftIcon={<Search size={20} color={colors.placeholder} />}
            onSubmitEditing={handleSearch}
          />
        </View>
        
        {/* Categories Section */}
        <View style={styles.sectionHeader}>
          <Text style={[styles.sectionTitle, { color: colors.text }]}>
            Categories
          </Text>
          <TouchableOpacity onPress={handleViewAllCategories}>
            <Text style={[styles.viewAll, { color: colors.tint }]}>View All</Text>
          </TouchableOpacity>
        </View>
        
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.categoriesContainer}
        >
          {categories.slice(0, 8).map(category => (
            <CategoryCard key={category.id} category={category} />
          ))}
        </ScrollView>
        
        {/* Featured Services Section */}
        <View style={styles.sectionHeader}>
          <Text style={[styles.sectionTitle, { color: colors.text }]}>
            Featured Services
          </Text>
          <TouchableOpacity onPress={handleViewAllServices}>
            <Text style={[styles.viewAll, { color: colors.tint }]}>View All</Text>
          </TouchableOpacity>
        </View>
        
        <View style={styles.servicesContainer}>
          {featuredServices.map(service => (
            <ServiceCard key={service.id} service={service} />
          ))}
        </View>
        
        {/* Top Rated Workers Section */}
        <View style={styles.sectionHeader}>
          <Text style={[styles.sectionTitle, { color: colors.text }]}>
            Top Rated Workers
          </Text>
          <TouchableOpacity onPress={handleViewAllWorkers}>
            <Text style={[styles.viewAll, { color: colors.tint }]}>View All</Text>
          </TouchableOpacity>
        </View>
        
        <View style={styles.workersContainer}>
          {topRatedWorkers.map(worker => (
            <WorkerCard key={worker.id} worker={worker} />
          ))}
        </View>
        
        {/* Popular Services Section */}
        <View style={styles.sectionHeader}>
          <Text style={[styles.sectionTitle, { color: colors.text }]}>
            Popular Services
          </Text>
          <TouchableOpacity onPress={handleViewAllServices}>
            <Text style={[styles.viewAll, { color: colors.tint }]}>View All</Text>
          </TouchableOpacity>
        </View>
        
        <View style={styles.servicesContainer}>
          {popularServices.map(service => (
            <ServiceCard key={service.id} service={service} />
          ))}
        </View>
        
        <View style={styles.footer} />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 16,
    paddingTop: 16,
    paddingBottom: 8,
  },
  greeting: {
    fontSize: 20,
    fontWeight: "bold",
    marginBottom: 4,
  },
  locationContainer: {
    flexDirection: "row",
    alignItems: "center",
  },
  location: {
    fontSize: 14,
    marginLeft: 4,
  },
  searchContainer: {
    paddingHorizontal: 16,
    marginBottom: 16,
  },
  searchInputContainer: {
    marginBottom: 0,
  },
  sectionHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 16,
    marginTop: 24,
    marginBottom: 16,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: "600",
  },
  viewAll: {
    fontSize: 14,
    fontWeight: "500",
  },
  categoriesContainer: {
    paddingHorizontal: 8,
    paddingBottom: 8,
  },
  servicesContainer: {
    marginBottom: 8,
  },
  workersContainer: {
    marginBottom: 8,
  },
  footer: {
    height: 24,
  },
});