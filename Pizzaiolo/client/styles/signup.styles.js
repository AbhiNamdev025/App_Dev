import { StyleSheet } from "react-native";

export const createStyles = (colors) =>
  StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: colors.background,
    },
    scrollContent: {
      flexGrow: 1,
      justifyContent: "center",
      padding: 24,
    },
    header: {
      marginBottom: 32,
    },
    title: {
      fontSize: 32,
      color: colors.text,
      fontFamily: "PoppinsBold",
    },
    subtitle: {
      fontSize: 16,
      color: colors.icon,
      marginTop: 8,
      fontFamily: "PoppinsRegular",
    },
    form: {
      width: "100%",
    },
    button: {
      marginTop: 16,
    },
    loginButton: {
      marginTop: 24,
    },
  });
