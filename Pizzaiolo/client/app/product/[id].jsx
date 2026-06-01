import { useLocalSearchParams, useRouter } from "expo-router";
import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  Image,
  ScrollView,
  TouchableOpacity,
  StatusBar,
  ActivityIndicator,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { Button } from "../../components/ui/Button";
import { useCartStore } from "../../store/cartStore";
import { createStyles } from "../../styles/product.styles";
import axios from "axios";
import { useThemeColor } from "../../hooks/useThemeColor";

import { API_URL } from "../../constants/Network";

export default function ProductDetails() {
  const { id } = useLocalSearchParams();
  const router = useRouter();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const { addToCart, wishlist, toggleWishlist } = useCartStore();
  const colors = useThemeColor();
  const styles = createStyles(colors);

  useEffect(() => {
    fetchProduct();
  }, [id]);

  const fetchProduct = async () => {
    try {
      const { data } = await axios.get(`${API_URL}/products/${id}`);
      setProduct(data);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const isWishlisted = wishlist.some((item) => item._id === product?._id);

  if (loading) {
    return (
      <View
        style={[
          styles.container,
          { justifyContent: "center", alignItems: "center" },
        ]}
      >
        <ActivityIndicator color={colors.primary} size="large" />
      </View>
    );
  }

  if (!product) {
    return (
      <View
        style={[
          styles.container,
          { justifyContent: "center", alignItems: "center" },
        ]}
      >
        <Text style={{ color: colors.text, fontFamily: "PoppinsBold" }}>
          Product not found
        </Text>
        <Button
          title="Go Back"
          onPress={() => router.back()}
          style={{ marginTop: 20 }}
        />
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" />
      <ScrollView contentContainerStyle={{ paddingBottom: 100 }}>
        <View style={styles.imageContainer}>
          <Image
            source={{ uri: product.image }}
            style={styles.image}
            resizeMode="cover"
          />
          <TouchableOpacity
            style={styles.backButton}
            onPress={() => router.back()}
          >
            <Ionicons name="arrow-back" size={24} color="#fff" />
          </TouchableOpacity>
          <TouchableOpacity
            style={styles.wishlistButton}
            onPress={() => toggleWishlist(product)}
          >
            <Ionicons
              name={isWishlisted ? "heart" : "heart-outline"}
              size={24}
              color={isWishlisted ? colors.primary : "#fff"}
            />
          </TouchableOpacity>
        </View>

        <View style={styles.content}>
          <View style={styles.header}>
            <Text style={styles.name}>{product.name}</Text>
            <View style={styles.ratingBadge}>
              <Ionicons name="star" size={16} color="#000" />
              <Text style={styles.ratingText}>{product.rating}</Text>
            </View>
          </View>

          <View style={styles.metaRow}>
            <View style={styles.metaItem}>
              <Ionicons name="flame-outline" size={20} color={colors.primary} />
              <Text style={styles.metaText}>{product.calories} kcal</Text>
            </View>
            <View style={styles.metaItem}>
              <Ionicons name="time-outline" size={20} color={colors.primary} />
              <Text style={styles.metaText}>20-30 min</Text>
            </View>
            {product.isVeg ? (
              <View
                style={[
                  styles.metaItem,
                  {
                    borderColor: colors.success,
                    borderWidth: 1,
                    padding: 4,
                    borderRadius: 4,
                  },
                ]}
              >
                <View
                  style={{
                    width: 10,
                    height: 10,
                    borderRadius: 5,
                    backgroundColor: colors.success,
                  }}
                />
                <Text style={[styles.metaText, { marginLeft: 6 }]}>Veg</Text>
              </View>
            ) : (
              <View
                style={[
                  styles.metaItem,
                  {
                    borderColor: colors.danger,
                    borderWidth: 1,
                    padding: 4,
                    borderRadius: 4,
                  },
                ]}
              >
                <View
                  style={{
                    width: 10,
                    height: 10,
                    borderRadius: 5,
                    backgroundColor: colors.danger,
                  }}
                />
                <Text style={[styles.metaText, { marginLeft: 6 }]}>
                  Non-Veg
                </Text>
              </View>
            )}
          </View>

          <Text style={styles.sectionTitle}>Description</Text>
          <Text style={styles.description}>{product.description}</Text>
        </View>
      </ScrollView>

      <View style={styles.footer}>
        <View>
          <Text style={styles.priceLabel}>Price</Text>
          <Text style={styles.price}>₹{product.price}</Text>
        </View>
        <Button
          title="Add to Cart"
          icon={<Ionicons name="cart" size={20} color="#fff" />}
          onPress={() => {
            addToCart(product);
            router.back();
          }}
          style={{ width: 200 }}
        />
      </View>
    </View>
  );
}
