import { StyleSheet } from "react-native";

export const createStyles = (colors) =>
  StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: colors.background,
    },
    list: {
      padding: 20,
    },
    productItem: {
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
      backgroundColor: "#ccc", // Placeholder color if image fails
    },
    info: {
      flex: 1,
      marginLeft: 12,
    },
    name: {
      fontSize: 16,
      color: colors.text,
      fontFamily: "PoppinsSemiBold",
    },
    price: {
      color: colors.primary,
      marginTop: 4,
      fontFamily: "PoppinsBold",
    },
    actions: {
      flexDirection: "row",
    },
    actionBtn: {
      padding: 8,
    },
    loadingContainer: {
      flex: 1,
      justifyContent: "center",
      alignItems: "center",
    },
  });
