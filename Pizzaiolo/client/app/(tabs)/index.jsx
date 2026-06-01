import { View, Text, ScrollView, ActivityIndicator } from "react-native";
import { ProductCard } from "../../components/ProductCard";
import { Banner } from "../../components/Banner";
import { useRouter } from "expo-router";
import { createStyles } from "../../styles/index.styles";
import { useEffect, useState } from "react";
import axios from "axios";
import { useCartStore } from "../../store/cartStore";
import { SafeAreaView } from "react-native-safe-area-context";
import { useThemeColor } from "../../hooks/useThemeColor";

import { API_URL } from "../../constants/Network";

export default function HomeScreen() {
  const router = useRouter();
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const user = useCartStore((state) => state.user);
  const colors = useThemeColor();
  const styles = createStyles(colors);

  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    try {
      const { data } = await axios.get(`${API_URL}/products`);
      setProducts(data);
      setLoading(false);
    } catch (error) {
      console.error(error);
      setLoading(false);
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      {loading ? (
        <ActivityIndicator
          size="large"
          color={colors.primary}
          style={{ marginTop: 50 }}
        />
      ) : (
        <ScrollView contentContainerStyle={styles.scrollContent}>
          <View style={styles.header}>
            <View>
              <Text style={styles.greeting}>
                Hello, {user ? user.name : "Pizza Lover"}! 🍕
              </Text>
              <Text style={styles.subtitle}>
                What do you want to eat today?
              </Text>
            </View>
          </View>

          <Banner />

          <Text style={styles.sectionTitle}>Popular Pizzas</Text>
          <View style={styles.grid}>
            {products.map((product) => (
              <View key={product._id} style={styles.gridItem}>
                <ProductCard
                  product={product}
                  onPress={() => router.push(`/product/${product._id}`)}
                />
              </View>
            ))}
          </View>
        </ScrollView>
      )}
    </SafeAreaView>
  );
}
