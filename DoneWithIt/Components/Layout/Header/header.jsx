import React from "react";
import { View, Text, TouchableOpacity } from "react-native";
import { styles } from "./header.styles";
import { Search, Bell } from "lucide-react-native";

const Header = () => {
  return (
    <View style={styles.headerContainer}>
      <View style={styles.logoContainer}>
        <Text style={styles.logoText}>Abhi's App</Text>
      </View>

      <View style={styles.navIcons}>
        <TouchableOpacity style={styles.iconButton}>
          <Search size={24} color="#111827" />
        </TouchableOpacity>
        <TouchableOpacity style={styles.iconButton}>
          <Bell size={24} color="#111827" />
        </TouchableOpacity>
        <TouchableOpacity style={styles.userProfile}>
          <Text style={styles.userInitial}>A</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

export default Header;
