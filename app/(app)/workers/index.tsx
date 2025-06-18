import React, { useState } from "react";
import { StyleSheet, View, Text, FlatList, ActivityIndicator } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Filter } from "lucide-react-native";
import Colors from "@/constants/colors";
import { useTheme } from "@/context/ThemeContext";
import { useWorkerStore } from "@/store/workerStore";
import WorkerCard from "@/components/WorkerCard";
import Input from "@/components/Input";

export default function WorkersScreen() {
  const { theme } = useTheme();
  const colors = Colors[theme];
  const { workers, isLoading, searchWorkers } = useWorkerStore();
  
  const [searchQuery, setSearchQuery] = useState("");
  const [filteredWorkers, setFilteredWorkers] = useState(workers);

  const handleSearch = async (query: string) => {
    setSearchQuery(query);
    if (query.trim()) {
      const results = await searchWorkers(query);
      setFilteredWorkers(results);
    } else {
      setFilteredWorkers(workers);
    }
  };

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]}>
      <View style={styles.header}>
        <Text style={[styles.title, { color: colors.text }]}>All Workers</Text>
        <Filter size={24} color={colors.text} />
      </View>
      
      <Input
        placeholder="Search workers..."
        value={searchQuery}
        onChangeText={handleSearch}
        containerStyle={styles.searchInput}
      />
      
      {isLoading ? (
        <ActivityIndicator size="large" color={colors.tint} />
      ) : (
        <FlatList
          data={filteredWorkers}
          renderItem={({ item }) => <WorkerCard worker={item} />}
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