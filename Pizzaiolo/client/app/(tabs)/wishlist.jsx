import React from "react";
import { View, Text, StyleSheet, FlatList } from "react-native";
import { Colors } from "../../constants/Colors";
import { useCartStore } from "../../store/cartStore";
import { ProductCard } from "../../components/ProductCard";
import { useRouter } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
import { SafeAreaView } from "react-native-safe-area-context";

export default function WishlistScreen() {
  const router = useRouter();
  const wishlist = useCartStore((state) => state.wishlist);

  if (wishlist.length === 0) {
    return (
      <SafeAreaView
        style={[
          styles.container,
          { justifyContent: "center", alignItems: "center" },
        ]}
      >
        <Ionicons
          name="heart-dislike-outline"
          size={80}
          color={Colors.dark.icon}
        />
        <Text style={styles.emptyText}>No favorites yet</Text>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.headerTitle}>My Wishlist</Text>
      <FlatList
        data={wishlist}
        keyExtractor={(item) => item._id}
        contentContainerStyle={styles.list}
        renderItem={({ item }) => (
          <View style={{ marginBottom: 16 }}>
            <ProductCard
              product={item}
              onPress={() => router.push(`/product/${item._id}`)}
            />
          </View>
        )}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.dark.background,
  },
  headerTitle: {
    fontSize: 28,
    color: "#fff",
    margin: 20,
    fontFamily: "PoppinsBold",
  },
  list: {
    paddingHorizontal: 20,
  },
  emptyText: {
    color: Colors.dark.icon,
    fontSize: 18,
    marginTop: 16,
    fontFamily: "PoppinsRegular",
  },
});
