import React, { useState } from "react";
import {
  View,
  Text,
  ScrollView,
  Image,
  TouchableOpacity,
  Alert,
} from "react-native";
import { useRouter } from "expo-router";
import * as ImagePicker from "expo-image-picker";
import { Input } from "../../../components/ui/Input";
import { Button } from "../../../components/ui/Button";
import { useThemeColor } from "../../../hooks/useThemeColor";
import { createStyles } from "../../../styles/addProduct.styles"; // Reusing styles
import axios from "axios";
import { useCartStore } from "../../../store/cartStore";

const API_URL = "http://10.223.106.112:5000/api";
const BASE_URL = "http://10.223.106.112:5000";

export default function AddBanner() {
  const router = useRouter();
  const colors = useThemeColor();
  const styles = createStyles(colors);
  const { token } = useCartStore();

  const [title, setTitle] = useState("");
  const [subtitle, setSubtitle] = useState("");
  const [buttonText, setButtonText] = useState("Order Now");
  const [imageUri, setImageUri] = useState(null);
  const [loading, setLoading] = useState(false);

  const pickImage = async () => {
    let result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true,
      quality: 1,
    });

    if (!result.canceled) {
      setImageUri(result.assets[0].uri);
    }
  };

  const uploadFileHandler = async () => {
    if (!imageUri) return null;

    const formData = new FormData();
    formData.append("image", {
      uri: imageUri,
      type: "image/jpeg",
      name: "banner_image.jpg",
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
    if (!title || !subtitle || !imageUri) {
      Alert.alert(
        "Error",
        "Please fill required fields (Title, Subtitle, Image)",
      );
      return;
    }

    setLoading(true);
    try {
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

      const bannerData = {
        title,
        subtitle,
        buttonText,
        image: fullImagePath,
        route: "/(tabs)/",
      };

      await axios.post(`${API_URL}/banners`, bannerData, config);
      Alert.alert("Success", "Banner Created!");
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
        <Text style={styles.headerTitle}>Add New Banner</Text>

        <Text style={styles.label}>Title</Text>
        <Input
          placeholder="e.g. Special Offer"
          value={title}
          onChangeText={setTitle}
        />

        <Text style={styles.label}>Subtitle</Text>
        <Input
          placeholder="e.g. 50% Off Today"
          value={subtitle}
          onChangeText={setSubtitle}
        />

        <Text style={styles.label}>Button Text</Text>
        <Input
          placeholder="e.g. Order Now"
          value={buttonText}
          onChangeText={setButtonText}
        />

        <Text style={styles.label}>Banner Image</Text>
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

        <Button
          title="Create Banner"
          onPress={handleSubmit}
          isLoading={loading}
          style={{ marginTop: 24 }}
        />
      </ScrollView>
    </View>
  );
}
