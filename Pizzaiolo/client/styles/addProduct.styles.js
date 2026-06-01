import { StyleSheet } from "react-native";

export const createStyles = (colors) =>
  StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: colors.background,
    },
    scrollContent: {
      padding: 20,
    },
    label: {
      fontSize: 16,
      color: colors.text,
      fontFamily: "PoppinsSemiBold",
      marginBottom: 8,
      marginTop: 12,
    },
    checkboxContainer: {
      flexDirection: "row",
      alignItems: "center",
      marginVertical: 12,
    },
    checkboxLabel: {
      fontSize: 16,
      color: colors.text,
      marginLeft: 8,
      fontFamily: "PoppinsRegular",
    },
    headerTitle: {
      fontSize: 24,
      fontFamily: "PoppinsBold",
      color: colors.text,
      marginBottom: 20,
      textAlign: "center",
    },
  });
