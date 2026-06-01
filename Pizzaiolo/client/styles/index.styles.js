import { StyleSheet, Platform } from "react-native";

export const createStyles = (colors) =>
  StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: colors.background,
    },
    scrollContent: {
      paddingBottom: 100,
    },
    header: {
      paddingHorizontal: 20,
      paddingTop: 20,
      marginTop: Platform.OS === "android" ? 30 : 0,
    },
    greeting: {
      fontSize: 24,
      color: colors.text,
      fontFamily: "PoppinsBold",
    },
    subtitle: {
      fontSize: 16,
      color: colors.icon,
      marginTop: 4,
      fontFamily: "PoppinsRegular",
    },
    sectionTitle: {
      fontSize: 22,
      color: colors.text,
      marginLeft: 20,
      marginBottom: 16,
      fontFamily: "PoppinsBold",
    },
    grid: {
      paddingHorizontal: 20,
    },
    gridItem: {
      marginBottom: 0,
    },
  });
