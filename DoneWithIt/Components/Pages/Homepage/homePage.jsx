import React from "react";
import { View, Text, ScrollView, TouchableOpacity } from "react-native";
import { styles } from "./homePage.styles";
import Header from "../../Layout/Header/header";
import Footer from "../../Layout/Footer/footer";
import Grid from "../../Grid/grid";

const HomePage = () => {
  return (
    <View style={styles.container}>
      <Header />
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        <View style={styles.heroSection}>
          <Text style={styles.heroTitle}>
            Discover Your{"\n"}Perfect Style.
          </Text>
          <Text style={styles.heroSubtitle}>
            Explore our curated collection of premium digital assets and
            physical goods designed just for you.
          </Text>
          <TouchableOpacity style={styles.ctaButton}>
            <Text style={styles.ctaText}>Start Exploring</Text>
          </TouchableOpacity>
        </View>

        <Grid />

        <Footer />
      </ScrollView>
    </View>
  );
};

export default HomePage;
