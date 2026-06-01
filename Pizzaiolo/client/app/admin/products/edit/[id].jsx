import React, { useState, useEffect } from "react";
import {
  View,
  Text,
  ScrollView,
  Switch,
  Alert,
  Image,
  TouchableOpacity,
  ActivityIndicator,
} from "react-native";
import { useRouter, useLocalSearchParams } from "expo-router";
import * as ImagePicker from "expo-image-picker";
import { Input } from "../../../../components/ui/Input";
import { Button } from "../../../../components/ui/Button";
import { useThemeColor } from "../../../../hooks/useThemeColor";
import { createStyles } from "../../../../styles/addProduct.styles";
import axios from "axios";
import { useCartStore } from "../../../../store/cartStore";

const API_URL = "http://10.223.106.112:5000/api";
const BASE_URL = "http://10.223.106.112:5000";

export default function EditProduct() {
  const router = useRouter();
  const { id } = useLocalSearchParams();
  const colors = useThemeColor();
  const styles = createStyles(colors);
  const { token } = useCartStore();

  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);

  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
  const [imageUri, setImageUri] = useState(null); // Local URI for preview or existing URL
  const [description, setDescription] = useState("");
  const [countInStock, setCountInStock] = useState("");
  const [category, setCategory] = useState("Pizza");
  const [calories, setCalories] = useState("");
  const [isVeg, setIsVeg] = useState(true);

  // New Image Selection
  const [newImageSelected, setNewImageSelected] = useState(false);

  useEffect(() => {
    fetchProduct();
  }, [id]);

  const fetchProduct = async () => {
    try {
      const { data } = await axios.get(`${API_URL}/products/${id}`);
      setName(data.name);
      setPrice(data.price.toString());
      setImageUri(data.image);
      setDescription(data.description);
      setCategory(data.category);
      setCalories(data.calories?.toString() || "");
      setIsVeg(data.isVeg);
      setCountInStock(data.countInStock?.toString() || "0");
    } catch (error) {
      console.error(error);
      Alert.alert("Error", "Failed to fetch product details");
      router.back();
    } finally {
      setLoading(false);
    }
  };

  const pickImage = async () => {
    let result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true,
      aspect: [4, 3],
      quality: 1,
    });

    if (!result.canceled) {
      setImageUri(result.assets[0].uri);
      setNewImageSelected(true);
    }
  };

  const uploadFileHandler = async () => {
    if (!newImageSelected || !imageUri) return null;

    const formData = new FormData();
    formData.append("image", {
      uri: imageUri,
      type: "image/jpeg",
      name: "updated_product_image.jpg",
    });

    try {
      const config = { headers: { "Content-Type": "multipart/form-data" } };
      const { data } = await axios.post(`${API_URL}/upload`, formData, config);
      return data;
    } catch (error) {
      console.error(error);
      throw new Error("Image upload failed");
    }
  };

  const handleSubmit = async () => {
    if (!name || !price) {
      Alert.alert("Error", "Please fill required fields");
      return;
    }

    setSubmitting(true);
    try {
      let finalImageUrl = imageUri;

      if (newImageSelected) {
        try {
          const uploadedPath = await uploadFileHandler();
          finalImageUrl = `${BASE_URL}${uploadedPath}`;
        } catch (err) {
          Alert.alert("Upload Error", "Failed to upload new image.");
          setSubmitting(false);
          return;
        }
      }

      const config = {
        headers: { Authorization: `Bearer ${token}` },
      };

      const productData = {
        name,
        price: Number(price),
        image: finalImageUrl,
        description,
        category,
        countInStock: Number(countInStock),
        calories: Number(calories),
        isVeg,
      };

      await axios.put(`${API_URL}/products/${id}`, productData, config);
      Alert.alert("Success", "Product Updated!");
      router.back();
    } catch (error) {
      console.log(error);
      Alert.alert("Error", error.response?.data?.message || "Failed to update");
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) {
    return (
      <View
        style={[
          styles.container,
          { justifyContent: "center", alignItems: "center" },
        ]}
      >
        <ActivityIndicator size="large" color={colors.primary} />
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <Text style={styles.headerTitle}>Edit Item</Text>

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
              overflow: "hidden",
            }}
          >
            {imageUri ? (
              <Image
                source={{ uri: imageUri }}
                style={{ width: "100%", height: "100%" }}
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

        <Text style={styles.label}>Count In Stock</Text>
        <Input
          placeholder="e.g. 100"
          value={countInStock}
          onChangeText={setCountInStock}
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
          title="Update Product"
          onPress={handleSubmit}
          isLoading={submitting}
          style={{ marginTop: 24 }}
        />
      </ScrollView>
    </View>
  );
}
