import React, { useState } from "react";
import {
  View,
  Text,
  ScrollView,
  Switch,
  Alert,
  Image,
  TouchableOpacity,
} from "react-native";
import { useRouter } from "expo-router";
import * as ImagePicker from "expo-image-picker";
import { Input } from "../../../components/ui/Input";
import { Button } from "../../../components/ui/Button";
import { useThemeColor } from "../../../hooks/useThemeColor";
import { createStyles } from "../../../styles/addProduct.styles";
import axios from "axios";
import { useCartStore } from "../../../store/cartStore";

const API_URL = "http://10.223.106.112:5000/api";
const BASE_URL = "http://10.223.106.112:5000";

export default function AddProduct() {
  const router = useRouter();
  const colors = useThemeColor();
  const styles = createStyles(colors);
  const { token } = useCartStore();

  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
  const [image, setImage] = useState(null);
  const [imageUri, setImageUri] = useState(null); // Local URI for preview
  const [description, setDescription] = useState("");
  const [category, setCategory] = useState("Pizza");
  const [calories, setCalories] = useState("");
  const [isVeg, setIsVeg] = useState(true);
  const [loading, setLoading] = useState(false);

  const pickImage = async () => {
    let result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true,
      aspect: [4, 3],
      quality: 1,
    });

    if (!result.canceled) {
      setImageUri(result.assets[0].uri);
    }
  };

  const uploadFileHandler = async () => {
    if (!imageUri) return null;

    // Prepare form data
    const formData = new FormData();
    formData.append("image", {
      uri: imageUri,
      type: "image/jpeg",
      name: "product_image.jpg",
    });

    try {
      const config = {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      };

      const { data } = await axios.post(`${API_URL}/upload`, formData, config);

      return data; // Returns path like /uploads/image-123.jpg
    } catch (error) {
      console.error(error);
      throw new Error("Image upload failed");
    }
  };

  const handleSubmit = async () => {
    if (!name || !price || !imageUri) {
      Alert.alert("Error", "Please fill required fields (Name, Price, Image)");
      return;
    }

    setLoading(true);
    try {
      // 1. Upload Image
      let uploadedImagePath = "";
      try {
        uploadedImagePath = await uploadFileHandler();
      } catch (err) {
        Alert.alert("Upload Error", "Failed to upload image.");
        setLoading(false);
        return;
      }

      const fullImagePath = `${BASE_URL}${uploadedImagePath}`;

      const config = {
        headers: { Authorization: `Bearer ${token}` },
      };

      const productData = {
        name,
        price: Number(price),
        image: fullImagePath,
        description,
        category,
        countInStock: 100,
        calories: Number(calories),
        isVeg,
      };

      await axios.post(`${API_URL}/products`, productData, config);
      Alert.alert("Success", "Product Created!");
      router.back();
    } catch (error) {
      console.log(error);
      Alert.alert("Error", error.response?.data?.message || "Failed to create");
    } finally {
      setLoading(false);
    }
  };

  return (
    <View style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <Text style={styles.headerTitle}>Add New Item</Text>

        <Text style={styles.label}>Product Name</Text>
        <Input placeholder="Enter name" value={name} onChangeText={setName} />

        <Text style={styles.label}>Price</Text>
        <Input
          placeholder="Enter price"
          value={price}
          onChangeText={setPrice}
          keyboardType="numeric"
        />

        <Text style={styles.label}>Product Image</Text>
        <TouchableOpacity onPress={pickImage} style={{ marginBottom: 16 }}>
          <View
            style={{
              height: 150,
              backgroundColor: colors.card,
              borderRadius: 12,
              justifyContent: "center",
              alignItems: "center",
              borderWidth: 1,
              borderColor: colors.border,
              borderStyle: "dashed",
            }}
          >
            {imageUri ? (
              <Image
                source={{ uri: imageUri }}
                style={{ width: "100%", height: "100%", borderRadius: 12 }}
                resizeMode="cover"
              />
            ) : (
              <Text
                style={{ color: colors.icon, fontFamily: "PoppinsRegular" }}
              >
                Tap to select image
              </Text>
            )}
          </View>
        </TouchableOpacity>

        <Text style={styles.label}>Description</Text>
        <Input
          placeholder="Description"
          value={description}
          onChangeText={setDescription}
          multiline
          numberOfLines={3}
          style={{ height: 80, textAlignVertical: "top" }}
        />

        <Text style={styles.label}>Calories</Text>
        <Input
          placeholder="e.g. 350"
          value={calories}
          onChangeText={setCalories}
          keyboardType="numeric"
        />

        <View style={styles.checkboxContainer}>
          <Switch
            value={isVeg}
            onValueChange={setIsVeg}
            trackColor={{ false: "#767577", true: colors.primary }}
            thumbColor={isVeg ? "#fff" : "#f4f3f4"}
          />
          <Text style={styles.checkboxLabel}>
            {isVeg ? "Vegetarian" : "Non-Veg"}
          </Text>
        </View>

        <Button
          title="Create Product"
          onPress={handleSubmit}
          isLoading={loading}
          style={{ marginTop: 24 }}
        />
      </ScrollView>
    </View>
  );
}
