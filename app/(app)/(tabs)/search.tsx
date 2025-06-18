import React, { useState, useEffect } from "react";
import { StyleSheet, View, Text, ScrollView, TouchableOpacity, ActivityIndicator } from "react-native";
import { useLocalSearchParams } from "expo-router";
import { Search as SearchIcon, Filter } from "lucide-react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import Colors from "@/constants/colors";
import { useTheme } from "@/context/ThemeContext";
import { useServiceStore } from "@/store/serviceStore";
import { useWorkerStore } from "@/store/workerStore";
import { getCategories } from "@/mocks/categories";
import ServiceCard from "@/components/ServiceCard";
import WorkerCard from "@/components/WorkerCard";
import CategoryCard from "@/components/CategoryCard";
import Input from "@/components/Input";
import { Service } from "@/types/service";
import { Worker } from "@/types/worker";

type SearchTab = "services" | "workers";

export default function SearchScreen() {
  const params = useLocalSearchParams<{ query?: string, category?: string }>();
  const { theme } = useTheme();
  const colors = Colors[theme];
  
  const { searchServices, isLoading: isLoadingServices } = useServiceStore();
  const { searchWorkers, isLoading: isLoadingWorkers } = useWorkerStore();
  
  const [searchQuery, setSearchQuery] = useState(params.query || "");
  const [activeTab, setActiveTab] = useState<SearchTab>("services");
  const [searchResults, setSearchResults] = useState<{
    services: Service[];
    workers: Worker[];
  }>({
    services: [],
    workers: [],
  });
  
  const categories = getCategories(theme);
  const [selectedCategory, setSelectedCategory] = useState<string | null>(
    params.category || null
  );

  useEffect(() => {
    if (params.query) {
      setSearchQuery(params.query);
      handleSearch();
    }
    
    if (params.category) {
      setSelectedCategory(params.category);
    }
  }, [params.query, params.category]);

  const handleSearch = async () => {
    if (searchQuery.trim()) {
      const services = await searchServices(searchQuery);
      const workers = await searchWorkers(searchQuery);
      
      setSearchResults({
        services: services || [],
        workers: workers || [],
      });
    }
  };

  const handleCategorySelect = (categoryId: string) => {
    if (selectedCategory === categoryId) {
      setSelectedCategory(null);
    } else {
      setSelectedCategory(categoryId);
    }
  };

  const isLoading = isLoadingServices || isLoadingWorkers;

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]} edges={["top"]}>
      <View style={styles.searchContainer}>
        <Input
          placeholder="Search for services or workers..."
          value={searchQuery}
          onChangeText={setSearchQuery}
          containerStyle={styles.searchInputContainer}
          leftIcon={<SearchIcon size={20} color={colors.placeholder} />}
          onSubmitEditing={handleSearch}
        />
        
        <TouchableOpacity
          style={[styles.filterButton, { backgroundColor: colors.card, borderColor: colors.border }]}
        >
          <Filter size={20} color={colors.text} />
        </TouchableOpacity>
      </View>
      
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.categoriesContainer}
      >
        {categories.map(category => (
          <TouchableOpacity
            key={category.id}
            style={[
              styles.categoryChip,
              {
                backgroundColor:
                  selectedCategory === category.id
                    ? category.color + "20"
                    : colors.card,
                borderColor:
                  selectedCategory === category.id
                    ? category.color
                    : colors.border,
              },
            ]}
            onPress={() => handleCategorySelect(category.id)}
          >
            <View style={styles.categoryIconContainer}>{category.icon}</View>
            <Text
              style={[
                styles.categoryName,
                {
                  color:
                    selectedCategory === category.id
                      ? category.color
                      : colors.text,
                },
              ]}
            >
              {category.name}
            </Text>
          </TouchableOpacity>
        ))}
      </ScrollView>
      
      <View style={styles.tabsContainer}>
        <TouchableOpacity
          style={[
            styles.tab,
            activeTab === "services" && [
              styles.activeTab,
              { borderBottomColor: colors.tint },
            ],
          ]}
          onPress={() => setActiveTab("services")}
        >
          <Text
            style={[
              styles.tabText,
              {
                color: activeTab === "services" ? colors.tint : colors.placeholder,
              },
            ]}
          >
            Services
          </Text>
        </TouchableOpacity>
        
        <TouchableOpacity
          style={[
            styles.tab,
            activeTab === "workers" && [
              styles.activeTab,
              { borderBottomColor: colors.tint },
            ],
          ]}
          onPress={() => setActiveTab("workers")}
        >
          <Text
            style={[
              styles.tabText,
              {
                color: activeTab === "workers" ? colors.tint : colors.placeholder,
              },
            ]}
          >
            Workers
          </Text>
        </TouchableOpacity>
      </View>
      
      {isLoading ? (
        <View style={styles.loadingContainer}>
          <ActivityIndicator size="large" color={colors.tint} />
        </View>
      ) : (
        <ScrollView showsVerticalScrollIndicator={false}>
          {activeTab === "services" ? (
            searchResults.services.length > 0 ? (
              <View style={styles.resultsContainer}>
                {searchResults.services.map(service => (
                  <ServiceCard key={service.id} service={service} />
                ))}
              </View>
            ) : (
              <View style={styles.emptyContainer}>
                <Text style={[styles.emptyText, { color: colors.placeholder }]}>
                  {searchQuery
                    ? "No services found matching your search"
                    : "Search for services to get started"}
                </Text>
              </View>
            )
          ) : searchResults.workers.length > 0 ? (
            <View style={styles.resultsContainer}>
              {searchResults.workers.map(worker => (
                <WorkerCard key={worker.id} worker={worker} />
              ))}
            </View>
          ) : (
            <View style={styles.emptyContainer}>
              <Text style={[styles.emptyText, { color: colors.placeholder }]}>
                {searchQuery
                  ? "No workers found matching your search"
                  : "Search for workers to get started"}
              </Text>
            </View>
          )}
          
          <View style={styles.footer} />
        </ScrollView>
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  searchContainer: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 16,
    paddingTop: 8,
    paddingBottom: 16,
  },
  searchInputContainer: {
    flex: 1,
    marginBottom: 0,
  },
  filterButton: {
    width: 48,
    height: 48,
    borderRadius: 8,
    alignItems: "center",
    justifyContent: "center",
    marginLeft: 8,
    borderWidth: 1,
  },
  categoriesContainer: {
    paddingHorizontal: 16,
    paddingBottom: 16,
  },
  categoryChip: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 20,
    marginRight: 8,
    borderWidth: 1,
  },
  categoryIconContainer: {
    marginRight: 6,
  },
  categoryName: {
    fontSize: 14,
    fontWeight: "500",
  },
  tabsContainer: {
    flexDirection: "row",
    borderBottomWidth: 1,
    borderBottomColor: "#EEEEEE",
  },
  tab: {
    flex: 1,
    paddingVertical: 12,
    alignItems: "center",
  },
  activeTab: {
    borderBottomWidth: 2,
  },
  tabText: {
    fontSize: 16,
    fontWeight: "600",
  },
  loadingContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  resultsContainer: {
    paddingTop: 16,
  },
  emptyContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    paddingTop: 100,
    paddingHorizontal: 32,
  },
  emptyText: {
    fontSize: 16,
    textAlign: "center",
  },
  footer: {
    height: 24,
  },
});