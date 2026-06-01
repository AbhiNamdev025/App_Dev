import React from "react";
import {
  View,
  Text,
  Image,
  StyleSheet,
  Dimensions,
  FlatList,
} from "react-native";
import { BANNERS } from "../data/products";
import { useThemeColor } from "../hooks/useThemeColor";
import axios from "axios";
import { API_URL } from "../constants/Network";

const { width } = Dimensions.get("window");
const BANNER_WIDTH = width - 32;

export const Banner = () => {
  const colors = useThemeColor();
  const styles = createStyles(colors);
  const [banners, setBanners] = React.useState([]);

  React.useEffect(() => {
    fetchBanners();
  }, []);

  const fetchBanners = async () => {
    try {
      const { data } = await axios.get(`${API_URL}/banners`);
      if (data.length > 0) {
        setBanners(data);
      } else {
        setBanners(BANNERS); // Fallback to static if empty
      }
    } catch (err) {
      console.log("Error fetching banners:", err.message);
      setBanners(BANNERS);
    }
  };

  return (
    <View style={styles.container}>
      <FlatList
        data={banners}
        horizontal
        showsHorizontalScrollIndicator={false}
        snapToInterval={BANNER_WIDTH + 10}
        decelerationRate="fast"
        contentContainerStyle={{ paddingHorizontal: 16 }}
        keyExtractor={(item) => item._id || item.id}
        renderItem={({ item }) => (
          <View style={styles.bannerContainer}>
            <Image
              source={{ uri: item.image }}
              style={styles.image}
              resizeMode="cover"
            />
            <View style={styles.overlay} />
            <View style={styles.content}>
              <Text style={styles.subtitle}>{item.subtitle}</Text>
              <Text style={styles.title}>{item.title}</Text>
              <View style={styles.button}>
                <Text style={styles.buttonText}>
                  {item.buttonText || "Order Now"}
                </Text>
              </View>
            </View>
          </View>
        )}
        ItemSeparatorComponent={() => <View style={{ width: 10 }} />}
      />
    </View>
  );
};

const createStyles = (colors) =>
  StyleSheet.create({
    container: {
      marginVertical: 20,
    },
    bannerContainer: {
      width: BANNER_WIDTH,
      height: 180,
      borderRadius: 20,
      overflow: "hidden",
      backgroundColor: colors.card,
      position: "relative",
    },
    image: {
      width: "100%",
      height: "100%",
    },
    overlay: {
      ...StyleSheet.absoluteFillObject,
      backgroundColor: "rgba(0,0,0,0.4)",
    },
    content: {
      position: "absolute",
      bottom: 20,
      left: 20,
    },
    title: {
      fontSize: 28,
      color: "#fff",
      marginBottom: 8,
      fontFamily: "PoppinsBlack",
    },
    subtitle: {
      fontSize: 14,
      color: "#FFD700",
      marginBottom: 4,
      textTransform: "uppercase",
      letterSpacing: 1,
      fontFamily: "PoppinsBold",
    },
    button: {
      backgroundColor: colors.primary,
      paddingHorizontal: 16,
      paddingVertical: 8,
      borderRadius: 20,
      alignSelf: "flex-start",
    },
    buttonText: {
      color: "#fff",
      fontWeight: "bold",
      fontSize: 12,
      fontFamily: "PoppinsBold",
    },
  });
