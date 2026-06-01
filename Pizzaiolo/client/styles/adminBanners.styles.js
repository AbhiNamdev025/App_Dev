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
    bannerItem: {
      backgroundColor: colors.card,
      borderRadius: 12,
      marginBottom: 16,
      overflow: "hidden",
      elevation: 2,
    },
    image: {
      width: "100%",
      height: 150,
    },
    info: {
      padding: 12,
    },
    title: {
      fontSize: 18,
      color: colors.text,
      fontFamily: "PoppinsBold",
    },
    subtitle: {
      fontSize: 14,
      color: colors.icon,
      fontFamily: "PoppinsRegular",
      marginBottom: 8,
    },
    actionRow: {
      flexDirection: "row",
      justifyContent: "flex-end",
      marginTop: 8,
    },
    actionBtn: {
      padding: 8,
    },
    addBtn: {
      position: "absolute",
      bottom: 24,
      right: 24,
      backgroundColor: colors.primary,
      width: 56,
      height: 56,
      borderRadius: 28,
      justifyContent: "center",
      alignItems: "center",
      elevation: 4,
    },
  });
