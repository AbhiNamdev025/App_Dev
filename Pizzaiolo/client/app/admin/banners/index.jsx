import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  FlatList,
  Image,
  TouchableOpacity,
  Alert,
  ActivityIndicator,
} from "react-native";
import { useRouter, useFocusEffect } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
import { useThemeColor } from "../../../hooks/useThemeColor";
import { createStyles } from "../../../styles/adminBanners.styles";
import axios from "axios";
import { useCartStore } from "../../../store/cartStore";

const API_URL = "http://10.223.106.112:5000/api";

export default function AdminBanners() {
  const router = useRouter();
  const colors = useThemeColor();
  const styles = createStyles(colors);
  const { token } = useCartStore();
  const [banners, setBanners] = useState([]);
  const [loading, setLoading] = useState(true);

  useFocusEffect(
    React.useCallback(() => {
      fetchBanners();
    }, []),
  );

  const fetchBanners = async () => {
    try {
      const { data } = await axios.get(`${API_URL}/banners`);
      setBanners(data);
    } catch (error) {
      console.error(error);
      Alert.alert("Error", "Failed to fetch banners");
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    Alert.alert(
      "Confirm Delete",
      "Are you sure you want to delete this banner?",
      [
        { text: "Cancel", style: "cancel" },
        {
          text: "Delete",
          style: "destructive",
          onPress: async () => {
            try {
              const config = {
                headers: { Authorization: `Bearer ${token}` },
              };
              await axios.delete(`${API_URL}/banners/${id}`, config);
              fetchBanners();
              Alert.alert("Success", "Banner deleted");
            } catch (error) {
              Alert.alert("Error", "Failed to delete banner");
            }
          },
        },
      ],
    );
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
      <FlatList
        data={banners}
        keyExtractor={(item) => item._id}
        contentContainerStyle={styles.list}
        renderItem={({ item }) => (
          <View style={styles.bannerItem}>
            <Image
              source={{ uri: item.image }}
              style={styles.image}
              resizeMode="cover"
            />
            <View style={styles.info}>
              <Text style={styles.title}>{item.title}</Text>
              <Text style={styles.subtitle}>{item.subtitle}</Text>

              <View style={styles.actionRow}>
                <TouchableOpacity
                  onPress={() => handleDelete(item._id)}
                  style={styles.actionBtn}
                >
                  <Ionicons
                    name="trash-outline"
                    size={24}
                    color={colors.danger}
                  />
                </TouchableOpacity>
              </View>
            </View>
          </View>
        )}
      />

      <TouchableOpacity
        style={styles.addBtn}
        onPress={() => router.push("/admin/banners/add")}
      >
        <Ionicons name="add" size={30} color="#fff" />
      </TouchableOpacity>
    </View>
  );
}
