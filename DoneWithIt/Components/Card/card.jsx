import React, { useState } from "react";
import { View, Text, TouchableOpacity, Image } from "react-native";
import { styles } from "./card.styles";
import { Plus, Package } from "lucide-react-native";

const Card = ({ title, category, price, Icon, image }) => {
  const [imageError, setImageError] = useState(false);

  return (
    <TouchableOpacity style={styles.card}>
      <View style={styles.imagePlaceholder}>
        {image && !imageError ? (
          <Image
            source={{ uri: image }}
            style={styles.cardImage}
            onError={() => setImageError(true)}
            resizeMode="cover"
          />
        ) : Icon ? (
          <Icon size={40} color="#4F46E5" />
        ) : (
          <Package size={40} color="#9CA3AF" />
        )}
      </View>
      <View style={styles.cardContent}>
        <Text style={styles.category}>{category || "Design"}</Text>
        <Text style={styles.title} numberOfLines={1}>
          {title || "Premium Item"}
        </Text>
        <View style={styles.priceContainer}>
          <Text style={styles.price}>₹{price || "999"}</Text>
          <TouchableOpacity style={styles.addBtn}>
            <Plus size={18} color="#fff" />
          </TouchableOpacity>
        </View>
      </View>
    </TouchableOpacity>
  );
};

export default Card;
