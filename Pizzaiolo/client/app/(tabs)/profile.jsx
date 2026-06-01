import React, { useState, useEffect } from "react";
import { View, Text, Image, ScrollView, Alert, FlatList } from "react-native";
import { useCartStore } from "../../store/cartStore";
import { Ionicons } from "@expo/vector-icons";
import { Button } from "../../components/ui/Button";
import { useRouter } from "expo-router";
import { SafeAreaView } from "react-native-safe-area-context";
import * as ImagePicker from "expo-image-picker";
import { createStyles } from "../../styles/profile.styles";
import axios from "axios";
import { useThemeColor } from "../../hooks/useThemeColor";

import { API_URL } from "../../constants/Network";

import { useFocusEffect } from "expo-router";

export default function ProfileScreen() {
  const router = useRouter();
  const { user, logout, token } = useCartStore();
  const [orders, setOrders] = useState([]);
  const [image, setImage] = useState(null);
  const colors = useThemeColor();
  const styles = createStyles(colors);

  useFocusEffect(
    React.useCallback(() => {
      if (user && token) {
        fetchOrders();
      }
    }, [user, token]),
  );

  const fetchOrders = async () => {
    try {
      const config = {
        headers: { Authorization: `Bearer ${token}` },
      };
      const { data } = await axios.get(`${API_URL}/orders/myorders`, config);
      setOrders(data);
    } catch (error) {
      console.log(error);
    }
  };

  const handleLogout = () => {
    logout();
    router.replace("/(auth)/login");
  };

  const pickImage = async () => {
    let result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true,
      aspect: [4, 3],
      quality: 1,
    });

    if (!result.canceled) {
      setImage(result.assets[0].uri);
      // Here you would typically upload 'image' using a FormData object to /api/upload
    }
  };

  if (!user) {
    return (
      <SafeAreaView
        style={[
          styles.container,
          { justifyContent: "center", alignItems: "center" },
        ]}
      >
        <Text
          style={{
            color: colors.text,
            fontFamily: "PoppinsBold",
            fontSize: 20,
          }}
        >
          Please Login first
        </Text>
        <Button
          title="Login"
          onPress={() => router.replace("/(auth)/login")}
          style={{ marginTop: 20 }}
        />
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={{ padding: 20 }}>
        <View style={styles.header}>
          <View style={styles.avatar}>
            <Text style={styles.avatarText}>{user.name.charAt(0)}</Text>
          </View>
          <View style={styles.userInfo}>
            <Text style={styles.userName}>{user.name}</Text>
            <Text style={styles.userEmail}>{user.email}</Text>
            <View style={styles.badge}>
              <Text style={styles.badgeText}>
                {user.isAdmin ? "Admin" : "Foodie"}
              </Text>
            </View>
          </View>
        </View>

        {user.isAdmin && (
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Admin Panel</Text>
            <Button
              title="Admin Dashboard"
              style={{ marginBottom: 10 }}
              onPress={() => router.push("/admin/dashboard")}
            />
          </View>
        )}

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>My Orders</Text>
          {orders.length === 0 ? (
            <View style={styles.emptyOrder}>
              <Ionicons name="receipt-outline" size={40} color={colors.icon} />
              <Text
                style={{
                  color: colors.icon,
                  fontFamily: "PoppinsRegular",
                  marginTop: 8,
                }}
              >
                No orders yet
              </Text>
            </View>
          ) : (
            orders.map((order) => (
              <View key={order._id} style={styles.orderItem}>
                <View style={styles.orderHeader}>
                  <Text style={styles.orderId}>#{order._id.substring(20)}</Text>
                  <Text style={styles.orderDate}>
                    {new Date(order.createdAt).toLocaleDateString()}
                  </Text>
                </View>
                <Text style={styles.orderTotal}>
                  ₹{order.totalPrice.toFixed(2)}
                </Text>
                <View
                  style={[
                    styles.statusBadge,
                    {
                      backgroundColor: order.isDelivered
                        ? colors.success
                        : "#FFB74D",
                    },
                  ]}
                >
                  <Text style={styles.statusText}>
                    {order.isDelivered ? "Delivered" : "Processing"}
                  </Text>
                </View>
              </View>
            ))
          )}
        </View>

        <Button
          title="Logout"
          variant="outline"
          icon={
            <Ionicons name="log-out-outline" size={20} color={colors.primary} />
          }
          onPress={handleLogout}
          style={{ marginTop: 20 }}
        />
      </ScrollView>
    </SafeAreaView>
  );
}
