import React, { useState } from "react";
import { StyleSheet, View, Text, FlatList, ActivityIndicator } from "react-native";
import { useRouter } from "expo-router";
import { SafeAreaView } from "react-native-safe-area-context";
import { Filter } from "lucide-react-native";
import Colors from "@/constants/colors";
import { useTheme } from "@/context/ThemeContext";
import { useServiceStore } from "@/store/serviceStore";
import ServiceCard from "@/components/ServiceCard";
import Input from "@/components/Input";

export default function ServicesScreen() {
  const router = useRouter();
  const { theme } = useTheme();
  const colors = Colors[theme];
  const { services, isLoading, searchServices } = useServiceStore();
  
  const [searchQuery, setSearchQuery] = useState("");
  const [filteredServices, setFilteredServices] = useState(services);

  const handleSearch = async (query: string) => {
    setSearchQuery(query);
    if (query.trim()) {
      const results = await searchServices(query);
      setFilteredServices(results);
    } else {
      setFilteredServices(services);
    }
  };

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]}>
      <View style={styles.header}>
        <Text style={[styles.title, { color: colors.text }]}>All Services</Text>
        <Filter size={24} color={colors.text} />
      </View>
      
      <Input
        placeholder="Search services..."
        value={searchQuery}
        onChangeText={handleSearch}
        containerStyle={styles.searchInput}
      />
      
      {isLoading ? (
        <ActivityIndicator size="large" color={colors.tint} />
      ) : (
        <FlatList
          data={filteredServices}
          renderItem={({ item }) => <ServiceCard service={item} />}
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
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    padding: 16,
  },
  title: {
    fontSize: 24,
    fontWeight: "bold",
  },
  searchInput: {
    marginHorizontal: 16,
    marginBottom: 16,
  },
  list: {
    padding: 16,
  },
});