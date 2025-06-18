import React, { useState } from "react";
import {
  StyleSheet,
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  Image,
  KeyboardAvoidingView,
  Platform,
  Alert,
} from "react-native";
import { useRouter } from "expo-router";
import { SafeAreaView } from "react-native-safe-area-context";
import * as ImagePicker from "expo-image-picker";
import { Camera, DollarSign, MapPin, Clock, Tag, Plus } from "lucide-react-native";
import Colors from "@/constants/colors";
import { useTheme } from "@/context/ThemeContext";
import { useAuthStore } from "@/store/authStore";
import Input from "@/components/Input";
import Button from "@/components/Button";
import { getCategories } from "@/mocks/categories";

export default function AddServiceScreen() {
  const router = useRouter();
  const { theme } = useTheme();
  const colors = Colors[theme];
  const user = useAuthStore(state => state.user);
  
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [price, setPrice] = useState("");
  const [priceUnit, setPriceUnit] = useState("per hour");
  const [location, setLocation] = useState(user?.location || "");
  const [availableTime, setAvailableTime] = useState("Mon-Fri, 9AM-5PM");
  const [category, setCategory] = useState("");
  const [images, setImages] = useState<string[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  
  const categories = getCategories(theme);
  
  const handleAddImages = async () => {
    const permissionResult = await ImagePicker.requestMediaLibraryPermissionsAsync();
    
    if (permissionResult.granted === false) {
      Alert.alert("Permission Required", "You need to grant permission to access your photos");
      return;
    }
    
    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true,
      aspect: [16, 9],
      quality: 0.8,
    });
    
    if (!result.canceled && result.assets && result.assets.length > 0) {
      setImages([...images, result.assets[0].uri]);
    }
  };

  const handleRemoveImage = (index: number) => {
    const newImages = [...images];
    newImages.splice(index, 1);
    setImages(newImages);
  };

  const handleSubmit = () => {
    setIsLoading(true);
    
    // Simulate API call
    setTimeout(() => {
      setIsLoading(false);
      Alert.alert(
        "Success",
        "Your service has been created successfully",
        [
          {
            text: "OK",
            onPress: () => router.push("/(app)/(tabs)"),
          },
        ]
      );
    }, 1500);
  };

  const isFormValid = () => {
    return (
      title.trim() !== "" &&
      description.trim() !== "" &&
      price.trim() !== "" &&
      location.trim() !== "" &&
      category.trim() !== "" &&
      images.length > 0
    );
  };

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]} edges={["top"]}>
      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === "ios" ? "padding" : undefined}
        keyboardVerticalOffset={Platform.OS === "ios" ? 64 : 0}
      >
        <ScrollView showsVerticalScrollIndicator={false}>
          <View style={styles.header}>
            <Text style={[styles.title, { color: colors.text }]}>Add New Service</Text>
            <Text style={[styles.subtitle, { color: colors.placeholder }]}>
              Create a new service listing for clients to book
            </Text>
          </View>
          
          <View style={styles.form}>
            <Input
              label="Service Title"
              placeholder="e.g., Professional Plumbing Services"
              value={title}
              onChangeText={setTitle}
            />
            
            <Input
              label="Description"
              placeholder="Describe your service in detail..."
              value={description}
              onChangeText={setDescription}
              multiline
              numberOfLines={4}
              style={styles.textArea}
            />
            
            <Text style={[styles.label, { color: colors.text }]}>Category</Text>
            <ScrollView
              horizontal
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={styles.categoriesContainer}
            >
              {categories.map(cat => (
                <TouchableOpacity
                  key={cat.id}
                  style={[
                    styles.categoryChip,
                    {
                      backgroundColor:
                        category === cat.id ? cat.color + "20" : colors.card,
                      borderColor:
                        category === cat.id ? cat.color : colors.border,
                    },
                  ]}
                  onPress={() => setCategory(cat.id)}
                >
                  <View style={styles.categoryIconContainer}>{cat.icon}</View>
                  <Text
                    style={[
                      styles.categoryName,
                      {
                        color: category === cat.id ? cat.color : colors.text,
                      },
                    ]}
                  >
                    {cat.name}
                  </Text>
                </TouchableOpacity>
              ))}
            </ScrollView>
            
            <View style={styles.priceContainer}>
              <Input
                label="Price"
                placeholder="e.g., 1500"
                value={price}
                onChangeText={setPrice}
                keyboardType="numeric"
                leftIcon={<DollarSign size={20} color={colors.placeholder} />}
                containerStyle={styles.priceInput}
              />
              
              <Input
                label="Price Unit"
                placeholder="e.g., per hour"
                value={priceUnit}
                onChangeText={setPriceUnit}
                containerStyle={styles.priceUnitInput}
              />
            </View>
            
            <Input
              label="Location"
              placeholder="e.g., Nairobi, Kenya"
              value={location}
              onChangeText={setLocation}
              leftIcon={<MapPin size={20} color={colors.placeholder} />}
            />
            
            <Input
              label="Available Times"
              placeholder="e.g., Mon-Fri, 9AM-5PM"
              value={availableTime}
              onChangeText={setAvailableTime}
              leftIcon={<Clock size={20} color={colors.placeholder} />}
            />
            
            <Text style={[styles.label, { color: colors.text }]}>Service Images</Text>
            <View style={styles.imagesContainer}>
              {images.map((image, index) => (
                <View key={index} style={styles.imageContainer}>
                  <Image source={{ uri: image }} style={styles.image} />
                  <TouchableOpacity
                    style={[styles.removeButton, { backgroundColor: colors.error }]}
                    onPress={() => handleRemoveImage(index)}
                  >
                    <Text style={styles.removeButtonText}>×</Text>
                  </TouchableOpacity>
                </View>
              ))}
              
              <TouchableOpacity
                style={[styles.addImageButton, { borderColor: colors.border }]}
                onPress={handleAddImages}
              >
                <Camera size={24} color={colors.placeholder} />
                <Text style={[styles.addImageText, { color: colors.placeholder }]}>
                  Add Image
                </Text>
              </TouchableOpacity>
            </View>
            
            <Button
              title="Create Service"
              onPress={handleSubmit}
              variant="primary"
              size="large"
              disabled={!isFormValid()}
              loading={isLoading}
              fullWidth
              style={styles.submitButton}
            />
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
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
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 16,
  },
  form: {
    padding: 16,
  },
  textArea: {
    height: 100,
    textAlignVertical: "top",
  },
  label: {
    marginBottom: 8,
    fontSize: 14,
    fontWeight: "500",
  },
  categoriesContainer: {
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
  priceContainer: {
    flexDirection: "row",
  },
  priceInput: {
    flex: 2,
    marginRight: 8,
  },
  priceUnitInput: {
    flex: 1,
  },
  imagesContainer: {
    flexDirection: "row",
    flexWrap: "wrap",
    marginBottom: 16,
  },
  imageContainer: {
    position: "relative",
    width: 100,
    height: 100,
    margin: 4,
  },
  image: {
    width: "100%",
    height: "100%",
    borderRadius: 8,
  },
  removeButton: {
    position: "absolute",
    top: -8,
    right: -8,
    width: 24,
    height: 24,
    borderRadius: 12,
    alignItems: "center",
    justifyContent: "center",
  },
  removeButtonText: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "bold",
  },
  addImageButton: {
    width: 100,
    height: 100,
    borderRadius: 8,
    borderWidth: 1,
    borderStyle: "dashed",
    alignItems: "center",
    justifyContent: "center",
    margin: 4,
  },
  addImageText: {
    marginTop: 8,
    fontSize: 12,
  },
  submitButton: {
    marginTop: 16,
    marginBottom: 32,
  },
});