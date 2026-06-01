import { StyleSheet, Platform } from "react-native";
// import { Colors } from "../../constants/Colors"; // Removed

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
      alignItems: "center",
      marginBottom: 48,
    },
    brandTitle: {
      fontSize: 42,
      color: colors.primary,
      letterSpacing: 2,
      fontFamily: "PoppinsBlack",
    },
    subtitle: {
      fontSize: 16,
      color: colors.primary,
      marginTop: 8,
      fontFamily: "PoppinsRegular",
      fontStyle: "italic",
    },
    form: {
      width: "100%",
    },
    welcomeText: {
      fontSize: 32,
      color: colors.text,
      marginBottom: 24,
      fontFamily: "PoppinsBold",
    },
    button: {
      marginTop: 16,
    },
    footer: {
      flexDirection: "row",
      justifyContent: "center",
      alignItems: "center",
      marginTop: 32,
    },
    footerText: {
      color: colors.icon,
      fontFamily: "PoppinsRegular",
    },
    signupButton: {
      height: "auto",
      paddingHorizontal: 0,
    },
  });
