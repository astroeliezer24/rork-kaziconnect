import React from "react";
import { StyleSheet, Text, View, Image, TouchableOpacity } from "react-native";
import { useRouter } from "expo-router";
import { Star, MapPin, Clock } from "lucide-react-native";
import Colors from "@/constants/colors";
import { useTheme } from "@/context/ThemeContext";
import Card from "./Card";
import { Service } from "@/types/service";

interface ServiceCardProps {
  service: Service;
}

export default function ServiceCard({ service }: ServiceCardProps) {
  const router = useRouter();
  const { theme } = useTheme();
  const colors = Colors[theme];

  const handlePress = () => {
    router.push(`/service/${service.id}`);
  };

  return (
    <TouchableOpacity activeOpacity={0.9} onPress={handlePress}>
      <Card style={styles.card}>
        <Image source={{ uri: service.imageUrl }} style={styles.image} />
        <View style={styles.content}>
          <View style={styles.header}>
            <Text style={[styles.title, { color: colors.text }]} numberOfLines={1}>
              {service.title}
            </Text>
            <View style={styles.ratingContainer}>
              <Star size={14} color={colors.accent} fill={colors.accent} />
              <Text style={[styles.rating, { color: colors.text }]}>
                {service.rating.toFixed(1)}
              </Text>
            </View>
          </View>
          
          <Text style={[styles.category, { color: colors.placeholder }]}>
            {service.category}
          </Text>
          
          <View style={styles.footer}>
            <View style={styles.infoItem}>
              <MapPin size={14} color={colors.placeholder} />
              <Text style={[styles.infoText, { color: colors.placeholder }]} numberOfLines={1}>
                {service.location}
              </Text>
            </View>
            
            <View style={styles.infoItem}>
              <Clock size={14} color={colors.placeholder} />
              <Text style={[styles.infoText, { color: colors.placeholder }]}>
                {service.availableTime}
              </Text>
            </View>
          </View>
          
          <View style={styles.priceContainer}>
            <Text style={[styles.price, { color: colors.tint }]}>
              KSh {service.price.toLocaleString()}
            </Text>
            <Text style={[styles.priceUnit, { color: colors.placeholder }]}>
              {service.priceUnit}
            </Text>
          </View>
        </View>
      </Card>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    padding: 0,
    overflow: "hidden",
    marginHorizontal: 16,
    marginVertical: 8,
  },
  image: {
    width: "100%",
    height: 160,
    resizeMode: "cover",
  },
  content: {
    padding: 16,
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 4,
  },
  title: {
    fontSize: 16,
    fontWeight: "600",
    flex: 1,
    marginRight: 8,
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
  category: {
    fontSize: 14,
    marginBottom: 8,
  },
  footer: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 12,
  },
  infoItem: {
    flexDirection: "row",
    alignItems: "center",
    flex: 1,
    marginRight: 8,
  },
  infoText: {
    fontSize: 12,
    marginLeft: 4,
  },
  priceContainer: {
    flexDirection: "row",
    alignItems: "baseline",
  },
  price: {
    fontSize: 18,
    fontWeight: "700",
  },
  priceUnit: {
    fontSize: 14,
    marginLeft: 4,
  },
});