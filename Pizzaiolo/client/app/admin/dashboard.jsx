import React, { useEffect, useState } from "react";
import { View, Text, TouchableOpacity, ScrollView, Alert } from "react-native";
import { useRouter, useFocusEffect } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
import { useThemeColor } from "../../hooks/useThemeColor";
import { createStyles } from "../../styles/admin.styles";
import axios from "axios";
import { useCartStore } from "../../store/cartStore";

import { API_URL } from "../../constants/Network";

export default function AdminDashboard() {
  const router = useRouter();
  const colors = useThemeColor();
  const styles = createStyles(colors);
  const { token, user } = useCartStore();

  const [stats, setStats] = useState({
    orders: 0,
    products: 0,
    users: 0,
  });

  useFocusEffect(
    React.useCallback(() => {
      if (user?.isAdmin) {
        fetchStats();
      }
    }, [user]),
  );

  const fetchStats = async () => {
    try {
      const config = { headers: { Authorization: `Bearer ${token}` } };

      // Fetch all data in parallel
      const [ordersRes, productsRes, usersRes] = await Promise.all([
        axios.get(`${API_URL}/orders`, config),
        axios.get(`${API_URL}/products`),
        axios.get(`${API_URL}/users`, config),
      ]);

      setStats({
        orders: ordersRes.data.length,
        products: productsRes.data.length,
        users: usersRes.data.length,
      });
    } catch (err) {
      console.log("Error fetching stats:", err);
    }
  };

  if (!user || !user.isAdmin) {
    router.replace("/(tabs)");
    return null;
  }

  return (
    <ScrollView style={styles.container}>
      <View style={styles.statsRow}>
        <View style={styles.statCard}>
          <Text style={styles.statNumber}>{stats.orders}</Text>
          <Text style={styles.statLabel}>Orders</Text>
        </View>
        <View style={styles.statCard}>
          <Text style={styles.statNumber}>{stats.products}</Text>
          <Text style={styles.statLabel}>Products</Text>
        </View>
        <View style={styles.statCard}>
          <Text style={styles.statNumber}>{stats.users}</Text>
          <Text style={styles.statLabel}>Users</Text>
        </View>
      </View>

      <View style={styles.grid}>
        <TouchableOpacity
          style={styles.card}
          onPress={() => router.push("/admin/products")}
        >
          <Ionicons
            name="pizza-outline"
            size={40}
            color={colors.primary}
            style={styles.cardIcon}
          />
          <Text style={styles.cardTitle}>Manage Products</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.card}
          onPress={() => router.push("/admin/products/add")}
        >
          <Ionicons
            name="add-circle-outline"
            size={40}
            color={colors.success}
            style={styles.cardIcon}
          />
          <Text style={styles.cardTitle}>Add Product</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.card}
          onPress={() => router.push("/admin/orders")}
        >
          <Ionicons
            name="receipt-outline"
            size={40}
            color={colors.icon}
            style={styles.cardIcon}
          />
          <Text style={styles.cardTitle}>Manage Orders</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.card}
          onPress={() => router.push("/admin/banners")}
        >
          <Ionicons
            name="images-outline"
            size={40}
            color={colors.text}
            style={styles.cardIcon}
          />
          <Text style={styles.cardTitle}>Manage Banners</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}
