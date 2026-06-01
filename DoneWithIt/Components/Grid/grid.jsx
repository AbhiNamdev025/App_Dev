import React from "react";
import { View, Text } from "react-native";
import { styles } from "./grid.styles";
import Card from "../Card/card";
import {
  Palette,
  Atom,
  Watch,
  Coffee,
  Backpack,
  Headphones,
} from "lucide-react-native";

const Grid = () => {
  const data = [
    {
      id: "1",
      title: "Modern UI Kit",
      category: "Design",
      price: 3499,
      Icon: Palette,
      image: "https://images.unsplash.com/photo-1559028012-481c04fa702d",
    },
    {
      id: "2",
      title: "React Pro Course",
      category: "Learning",
      price: 9999,
      Icon: Atom,
      image: "https://images.unsplash.com/photo-1587620962725-abab7fe55159",
    },
    {
      id: "3",
      title: "Smart Watch",
      category: "Tech",
      price: 24999,
      Icon: Watch,
      image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30",
    },
    {
      id: "4",
      title: "Coffee Mug",
      category: "Lifestyle",
      price: 899,
      Icon: Coffee,
      image: "https://images.unsplash.com/photo-1509042239860-f550ce710b93",
    },
    {
      id: "5",
      title: "Travel Bag",
      category: "Modern",
      price: 6999,
      Icon: Backpack,
      image: "https://images.unsplash.com/photo-1548036328-c9fa89d128fa",
    },
    {
      id: "6",
      title: "Wireless Pods",
      category: "Audio",
      price: 14999,
      Icon: Headphones,
      image: "https://m.media-amazon.com/images/I/61IKUYZYfrL.jpg",
    },
  ];

  return (
    <View style={styles.gridContainer}>
      <Text style={styles.sectionTitle}>Featured Items</Text>
      <View style={styles.row}>
        {data.map((item) => (
          <Card
            key={item.id}
            title={item.title}
            category={item.category}
            price={item.price}
            Icon={item.Icon}
            image={item.image}
          />
        ))}
      </View>
    </View>
  );
};

export default Grid;
