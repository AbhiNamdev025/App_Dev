import React from "react";
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  Image,
  TouchableOpacity,
  Alert,
} from "react-native";
import { useCartStore } from "../../store/cartStore";
import { Ionicons } from "@expo/vector-icons";
import { Button } from "../../components/ui/Button";
import { useRouter } from "expo-router";
import { SafeAreaView } from "react-native-safe-area-context";
import { useThemeColor } from "../../hooks/useThemeColor";

export default function CartScreen() {
  const router = useRouter();
  const { cart, incrementQuantity, decrementQuantity, removeFromCart } =
    useCartStore();
  const colors = useThemeColor();
  const styles = createStyles(colors);

  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  const handleCheckout = () => {
    if (cart.length === 0) {
      Alert.alert("Cart Empty", "Add some delicious pizzas first!");
      return;
    }
    router.push("/checkout");
  };

  if (cart.length === 0) {
    return (
      <SafeAreaView
        style={[
          styles.container,
          { justifyContent: "center", alignItems: "center" },
        ]}
      >
        <Ionicons name="cart-outline" size={80} color={colors.icon} />
        <Text style={styles.emptyText}>Your cart is empty</Text>
        <Button
          title="Browse Menu"
          onPress={() => router.push("/(tabs)")}
          style={{ marginTop: 20 }}
        />
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.headerTitle}>My Cart</Text>
      <FlatList
        data={cart}
        keyExtractor={(item) => item._id}
        contentContainerStyle={styles.list}
        renderItem={({ item }) => (
          <View style={styles.cartItem}>
            <Image source={{ uri: item.image }} style={styles.image} />
            <View style={styles.itemInfo}>
              <Text style={styles.itemName}>{item.name}</Text>
              <Text style={styles.itemPrice}>₹{item.price}</Text>
            </View>
            <View style={styles.controls}>
              <TouchableOpacity
                onPress={() => decrementQuantity(item._id)}
                style={styles.controlBtn}
              >
                <Ionicons name="remove" size={16} color={colors.text} />
              </TouchableOpacity>
              <Text style={styles.quantity}>{item.quantity}</Text>
              <TouchableOpacity
                onPress={() => incrementQuantity(item._id)}
                style={styles.controlBtn}
              >
                <Ionicons name="add" size={16} color={colors.text} />
              </TouchableOpacity>
            </View>
            <TouchableOpacity
              onPress={() => removeFromCart(item._id)}
              style={styles.deleteBtn}
            >
              <Ionicons name="trash-outline" size={20} color={colors.danger} />
            </TouchableOpacity>
          </View>
        )}
      />
      <View style={styles.footer}>
        <View style={styles.totalRow}>
          <Text style={styles.totalLabel}>Total:</Text>
          <Text style={styles.totalAmount}>₹{total.toFixed(2)}</Text>
        </View>
        <Button title="Proceed to Checkout" onPress={handleCheckout} />
      </View>
    </SafeAreaView>
  );
}

const createStyles = (colors) =>
  StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: colors.background,
    },
    headerTitle: {
      fontSize: 28,
      color: colors.text,
      margin: 20,
      fontFamily: "PoppinsBold",
    },
    list: {
      paddingHorizontal: 20,
    },
    emptyText: {
      color: colors.icon,
      fontSize: 18,
      marginTop: 16,
      fontFamily: "PoppinsRegular",
    },
    cartItem: {
      flexDirection: "row",
      backgroundColor: colors.card,
      borderRadius: 12,
      padding: 12,
      marginBottom: 16,
      alignItems: "center",
    },
    image: {
      width: 60,
      height: 60,
      borderRadius: 8,
    },
    itemInfo: {
      flex: 1,
      marginLeft: 12,
    },
    itemName: {
      fontSize: 16,
      color: colors.text,
      fontFamily: "PoppinsSemiBold",
    },
    itemPrice: {
      color: colors.primary,
      marginTop: 4,
      fontFamily: "PoppinsBold",
    },
    controls: {
      flexDirection: "row",
      alignItems: "center",
      marginRight: 12,
    },
    controlBtn: {
      width: 28,
      height: 28,
      borderRadius: 14,
      backgroundColor: colors.border,
      justifyContent: "center",
      alignItems: "center",
    },
    quantity: {
      marginHorizontal: 12,
      color: colors.text,
      fontFamily: "PoppinsBold",
    },
    deleteBtn: {
      padding: 4,
    },
    footer: {
      padding: 20,
      borderTopWidth: 1,
      borderTopColor: colors.border,
      backgroundColor: colors.card,
    },
    totalRow: {
      flexDirection: "row",
      justifyContent: "space-between",
      alignItems: "center",
      marginBottom: 16,
    },
    totalLabel: {
      fontSize: 18,
      color: colors.icon,
      fontFamily: "PoppinsRegular",
    },
    totalAmount: {
      fontSize: 24,
      color: colors.primary, // Changed from white to primary or text for better visibility in light mode
      fontFamily: "PoppinsBold",
    },
  });
