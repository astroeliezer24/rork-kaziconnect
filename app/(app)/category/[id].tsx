import React, { useEffect, useState } from "react";
import {
  StyleSheet,
  View,
  Text,
  FlatList,
  ActivityIndicator,
  TouchableOpacity,
  Platform,
} from "react-native";
import { useLocalSearchParams } from "expo-router";
import { SafeAreaView } from "react-native-safe-area-context";
import Colors from "@/constants/colors";
import { useTheme } from "@/context/ThemeContext";
import { useServiceStore } from "@/store/serviceStore";
import { useWorkerStore } from "@/store/workerStore";
import { getCategories } from "@/mocks/categories";
import ServiceCard from "@/components/ServiceCard";
import WorkerCard from "@/components/WorkerCard";
import { Service } from "@/types/service";
import { Worker } from "@/types/worker";

type TabType = "services" | "workers";

export default function CategoryScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { theme } = useTheme();
  const colors = Colors[theme];
  
  const { fetchServicesByCategory, isLoading: isLoadingServices } = useServiceStore();
  const { fetchWorkersByCategory, isLoading: isLoadingWorkers } = useWorkerStore();
  
  const [services, setServices] = useState<Service[]>([]);
  const [workers, setWorkers] = useState<Worker[]>([]);
  const [activeTab, setActiveTab] = useState<TabType>("services");
  
  const categories = getCategories(theme);
  const category = categories.find(cat => cat.id === id);

  useEffect(() => {
    loadCategoryData();
  }, [id]);

  const loadCategoryData = async () => {
    const [categoryServices, categoryWorkers] = await Promise.all([
      fetchServicesByCategory(id),
      fetchWorkersByCategory(id),
    ]);
    
    setServices(categoryServices);
    setWorkers(categoryWorkers);
  };

  const renderItem = ({ item }: { item: Service | Worker }) => {
    if (activeTab === "services") {
      return <ServiceCard service={item as Service} />;
    }
    return <WorkerCard worker={item as Worker} />;
  };

  if (!category) {
    return (
      <View style={[styles.container, { backgroundColor: colors.background }]}>
        <Text style={{ color: colors.text }}>Category not found</Text>
      </View>
    );
  }

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]}>
      <View style={styles.header}>
        <View
          style={[
            styles.categoryHeader,
            { backgroundColor: category.color + "20" },
          ]}
        >
          <View style={styles.iconContainer}>{category.icon}</View>
          <Text style={[styles.title, { color: colors.text }]}>
            {category.name}
          </Text>
          <Text style={[styles.count, { color: colors.placeholder }]}>
            {category.serviceCount} services available
          </Text>
        </View>
      </View>
      
      <View style={styles.tabs}>
        <TouchableOpacity
          style={[
            styles.tab,
            activeTab === "services" && {
              borderBottomColor: colors.tint,
              borderBottomWidth: 2,
            },
          ]}
          onPress={() => setActiveTab("services")}
        >
          <Text
            style={[
              styles.tabText,
              {
                color:
                  activeTab === "services" ? colors.tint : colors.placeholder,
              },
            ]}
          >
            Services
          </Text>
        </TouchableOpacity>
        
        <TouchableOpacity
          style={[
            styles.tab,
            activeTab === "workers" && {
              borderBottomColor: colors.tint,
              borderBottomWidth: 2,
            },
          ]}
          onPress={() => setActiveTab("workers")}
        >
          <Text
            style={[
              styles.tabText,
              {
                color:
                  activeTab === "workers" ? colors.tint : colors.placeholder,
              },
            ]}
          >
            Workers
          </Text>
        </TouchableOpacity>
      </View>
      
      {(isLoadingServices || isLoadingWorkers) ? (
        <ActivityIndicator size="large" color={colors.tint} />
      ) : (
        <FlatList
          data={activeTab === "services" ? services : workers}
          renderItem={renderItem}
          keyExtractor={item => item.id}
          contentContainerStyle={styles.list}
          showsVerticalScrollIndicator={false}
        />
      )}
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
  categoryHeader: {
    padding: 16,
    borderRadius: 12,
    alignItems: "center",
  },
  iconContainer: {
    marginBottom: 12,
  },
  title: {
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 8,
  },
  count: {
    fontSize: 16,
  },
  tabs: {
    flexDirection: "row",
    borderBottomWidth: 1,
    borderBottomColor: "#EEEEEE",
  },
  tab: {
    flex: 1,
    paddingVertical: 16,
    alignItems: "center",
  },
  tabText: {
    fontSize: 16,
    fontWeight: "600",
  },
  list: {
    padding: 16,
  },
});