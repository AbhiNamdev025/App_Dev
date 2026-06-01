import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  FlatList,
  ActivityIndicator,
  Alert,
  TouchableOpacity,
} from "react-native";
import { useThemeColor } from "../../../hooks/useThemeColor";
import { createStyles } from "../../../styles/adminOrders.styles";
import axios from "axios";
import { useCartStore } from "../../../store/cartStore";

const API_URL = "http://10.223.106.112:5000/api";

export default function AdminOrders() {
  const colors = useThemeColor();
  const styles = createStyles(colors);
  const { token } = useCartStore();
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchOrders();
  }, []);

  const fetchOrders = async () => {
    try {
      const config = {
        headers: { Authorization: `Bearer ${token}` },
      };
      const { data } = await axios.get(`${API_URL}/orders`, config);
      setOrders(data);
    } catch (error) {
      console.error(error);
      Alert.alert("Error", "Failed to fetch orders");
    } finally {
      setLoading(false);
    }
  };

  const handleDeliver = async (id) => {
    try {
      const config = {
        headers: { Authorization: `Bearer ${token}` },
      };
      await axios.put(`${API_URL}/orders/${id}/deliver`, {}, config);
      Alert.alert("Success", "Order Marked as Delivered");
      fetchOrders();
    } catch (error) {
      Alert.alert("Error", "Failed to update order");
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
      <FlatList
        data={orders}
        keyExtractor={(item) => item._id}
        contentContainerStyle={styles.list}
        renderItem={({ item }) => (
          <View style={styles.orderItem}>
            <View style={styles.header}>
              <Text style={styles.orderId}>ID: ...{item._id.slice(-6)}</Text>
              <Text style={styles.date}>
                {new Date(item.createdAt).toLocaleDateString()}
              </Text>
            </View>

            <View style={styles.customerInfo}>
              <Text style={styles.customerName}>
                {item.user ? item.user.name : "Unknown User"}
              </Text>
            </View>

            <View style={styles.itemsContainer}>
              {item.orderItems.map((oItem, index) => (
                <Text key={index} style={styles.itemText}>
                  {oItem.qty}x {oItem.name}
                </Text>
              ))}
            </View>

            <View style={styles.footer}>
              <Text style={styles.totalPrice}>
                ₹{item.totalPrice.toFixed(2)}
              </Text>
              {item.isDelivered ? (
                <View
                  style={[
                    styles.statusBadge,
                    { backgroundColor: colors.success },
                  ]}
                >
                  <Text style={styles.statusText}>Delivered</Text>
                </View>
              ) : (
                <TouchableOpacity
                  style={[
                    styles.statusBadge,
                    { backgroundColor: colors.warning || "#FFA500" },
                  ]}
                  onPress={() => handleDeliver(item._id)}
                >
                  <Text style={styles.statusText}>Mark Delivered</Text>
                </TouchableOpacity>
              )}
            </View>
          </View>
        )}
      />
    </View>
  );
}
