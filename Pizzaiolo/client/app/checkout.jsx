import React, { useState } from "react";
import { View, Text, ScrollView, Alert } from "react-native";
import { Input } from "../components/ui/Input";
import { Button } from "../components/ui/Button";
import { useCartStore } from "../store/cartStore";
import { useRouter } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
import { SafeAreaView } from "react-native-safe-area-context";
import { createStyles } from "../styles/checkout.styles";
import axios from "axios";
import Toast from "react-native-toast-message";
import { useThemeColor } from "../hooks/useThemeColor";

import { API_URL } from "../constants/Network";

export default function CheckoutScreen() {
  const router = useRouter();
  const { cart, clearCart, user, token } = useCartStore();
  const [loading, setLoading] = useState(false);
  const colors = useThemeColor();
  const styles = createStyles(colors);

  const [address, setAddress] = useState(user?.address || "");
  const [phone, setPhone] = useState(user?.phone || "");

  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  const handleOrder = async () => {
    if (!user) {
      Toast.show({
        type: "error",
        text1: "Not Logged In",
        text2: "Please login to place an order",
      });
      return;
    }
    if (!address || !phone) {
      Toast.show({
        type: "error",
        text1: "Missing Details",
        text2: "Please fill in address and phone",
      });
      return;
    }

    setLoading(true);

    try {
      const config = {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      };

      const orderData = {
        orderItems: cart.map((item) => ({
          product: item._id,
          name: item.name,
          image: item.image,
          price: item.price,
          qty: item.quantity,
        })),
        shippingAddress: { address, phone },
        paymentMethod: "Cash on Delivery",
        totalPrice: total,
      };

      await axios.post(`${API_URL}/orders`, orderData, config);

      Toast.show({
        type: "success",
        text1: "Order Placed!",
        text2: "Your pizza is being prepared 🍕",
      });
      clearCart();
      router.replace("/(tabs)");
    } catch (error) {
      console.log(error);
      Toast.show({
        type: "error",
        text1: "Order Failed",
        text2: error.response?.data?.message || "Something went wrong",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <Text style={styles.title}>Checkout</Text>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Delivery Details</Text>
          <Input
            placeholder="Delivery Address"
            value={address}
            onChangeText={setAddress}
            multiline
            numberOfLines={3}
            style={{ height: 100, textAlignVertical: "top" }}
          />
          <Input
            placeholder="Phone Number"
            value={phone}
            onChangeText={setPhone}
            keyboardType="phone-pad"
          />
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Order Summary</Text>
          {cart.map((item) => (
            <View key={item._id} style={styles.summaryItem}>
              <Text style={styles.summaryText}>
                {item.quantity}x {item.name}
              </Text>
              <Text style={styles.summaryPrice}>
                ₹{(item.price * item.quantity).toFixed(2)}
              </Text>
            </View>
          ))}
          <View style={styles.divider} />
          <View style={styles.totalRow}>
            <Text style={styles.totalLabel}>Total Amount</Text>
            <Text style={styles.totalAmount}>₹{total.toFixed(2)}</Text>
          </View>
        </View>

        <View style={[styles.section, styles.paymentMethod]}>
          <Text style={styles.sectionTitle}>Payment Method</Text>
          <View style={styles.paymentOption}>
            <Ionicons name="cash-outline" size={24} color={colors.primary} />
            <Text style={styles.paymentText}>Cash on Delivery</Text>
            <Ionicons
              name="checkmark-circle"
              size={24}
              color={colors.success}
            />
          </View>
          <Text style={styles.codNote}>
            You can pay in cash when the order arrives.
          </Text>
        </View>
      </ScrollView>

      <View style={styles.footer}>
        <Button
          title={loading ? "Placing Order..." : "Place Order"}
          onPress={handleOrder}
          isLoading={loading}
        />
      </View>
    </SafeAreaView>
  );
}
