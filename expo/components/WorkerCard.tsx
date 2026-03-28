import React from "react";
import { StyleSheet, Text, View, Image, TouchableOpacity } from "react-native";
import { useRouter } from "expo-router";
import { Star, MapPin, Briefcase } from "lucide-react-native";
import Colors from "@/constants/colors";
import { useTheme } from "@/context/ThemeContext";
import Card from "./Card";
import { Worker } from "@/types/worker";

interface WorkerCardProps {
  worker: Worker;
}

export default function WorkerCard({ worker }: WorkerCardProps) {
  const router = useRouter();
  const { theme } = useTheme();
  const colors = Colors[theme];

  const handlePress = () => {
    router.push(`/worker/${worker.id}`);
  };

  return (
    <TouchableOpacity activeOpacity={0.9} onPress={handlePress}>
      <Card style={styles.card}>
        <View style={styles.content}>
          <Image source={{ uri: worker.avatarUrl }} style={styles.avatar} />
          
          <View style={styles.info}>
            <View style={styles.header}>
              <Text style={[styles.name, { color: colors.text }]}>
                {worker.name}
              </Text>
              <View style={styles.ratingContainer}>
                <Star size={14} color={colors.accent} fill={colors.accent} />
                <Text style={[styles.rating, { color: colors.text }]}>
                  {worker.rating.toFixed(1)}
                </Text>
              </View>
            </View>
            
            <View style={styles.detailItem}>
              <Briefcase size={14} color={colors.placeholder} />
              <Text style={[styles.detailText, { color: colors.placeholder }]}>
                {worker.profession}
              </Text>
            </View>
            
            <View style={styles.detailItem}>
              <MapPin size={14} color={colors.placeholder} />
              <Text style={[styles.detailText, { color: colors.placeholder }]}>
                {worker.location}
              </Text>
            </View>
            
            <View style={styles.statsContainer}>
              <View style={styles.stat}>
                <Text style={[styles.statValue, { color: colors.text }]}>
                  {worker.jobsCompleted}
                </Text>
                <Text style={[styles.statLabel, { color: colors.placeholder }]}>
                  Jobs
                </Text>
              </View>
              
              <View style={styles.stat}>
                <Text style={[styles.statValue, { color: colors.text }]}>
                  {worker.yearsExperience}
                </Text>
                <Text style={[styles.statLabel, { color: colors.placeholder }]}>
                  Years
                </Text>
              </View>
              
              <View style={styles.stat}>
                <Text style={[styles.statValue, { color: colors.text }]}>
                  {worker.responseRate}%
                </Text>
                <Text style={[styles.statLabel, { color: colors.placeholder }]}>
                  Response
                </Text>
              </View>
            </View>
          </View>
        </View>
      </Card>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    marginHorizontal: 16,
    marginVertical: 8,
  },
  content: {
    flexDirection: "row",
  },
  avatar: {
    width: 80,
    height: 80,
    borderRadius: 40,
    marginRight: 16,
  },
  info: {
    flex: 1,
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 4,
  },
  name: {
    fontSize: 16,
    fontWeight: "600",
  },
  ratingContainer: {
    flexDirection: "row",
    alignItems: "center",
  },
  rating: {
    marginLeft: 4,
    fontSize: 14,
    fontWeight: "500",
  },
  detailItem: {
    flexDirection: "row",
    alignItems: "center",
    marginVertical: 2,
  },
  detailText: {
    fontSize: 14,
    marginLeft: 6,
  },
  statsContainer: {
    flexDirection: "row",
    marginTop: 8,
  },
  stat: {
    flex: 1,
    alignItems: "center",
  },
  statValue: {
    fontSize: 16,
    fontWeight: "600",
  },
  statLabel: {
    fontSize: 12,
  },
});