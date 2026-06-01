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
import { useRouter } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
import { useThemeColor } from "../../../hooks/useThemeColor";
import { createStyles } from "../../../styles/adminProducts.styles";
import axios from "axios";
import { useCartStore } from "../../../store/cartStore";

const API_URL = "http://10.223.106.112:5000/api";

export default function AdminProducts() {
  const router = useRouter();
  const colors = useThemeColor();
  const styles = createStyles(colors);
  const { token } = useCartStore();
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    try {
      const { data } = await axios.get(`${API_URL}/products`);
      setProducts(data);
    } catch (error) {
      console.error(error);
      Alert.alert("Error", "Failed to fetch products");
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    Alert.alert(
      "Confirm Delete",
      "Are you sure you want to delete this product?",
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
              await axios.delete(`${API_URL}/products/${id}`, config);
              fetchProducts(); // Refresh list
              Alert.alert("Success", "Product deleted");
            } catch (error) {
              Alert.alert(
                "Error",
                error.response?.data?.message || "Failed to delete",
              );
            }
          },
        },
      ],
    );
  };

  if (loading) {
    return (
      <View style={[styles.container, styles.loadingContainer]}>
        <ActivityIndicator size="large" color={colors.primary} />
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <FlatList
        data={products}
        keyExtractor={(item) => item._id}
        contentContainerStyle={styles.list}
        renderItem={({ item }) => (
          <View style={styles.productItem}>
            <Image source={{ uri: item.image }} style={styles.image} />
            <View style={styles.info}>
              <Text style={styles.name}>{item.name}</Text>
              <Text style={styles.price}>₹{item.price}</Text>
            </View>
            <View style={styles.actions}>
              <TouchableOpacity
                onPress={() => router.push(`/admin/products/edit/${item._id}`)}
                style={styles.actionBtn}
              >
                <Ionicons
                  name="create-outline"
                  size={24}
                  color={colors.primary}
                />
              </TouchableOpacity>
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
        )}
      />
    </View>
  );
}
