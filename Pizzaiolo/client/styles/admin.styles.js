import { StyleSheet } from "react-native";

export const createStyles = (colors) =>
  StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: colors.background,
      padding: 20,
    },
    grid: {
      flexDirection: "row",
      flexWrap: "wrap",
      justifyContent: "space-between",
      gap: 16,
    },
    card: {
      width: "47%",
      backgroundColor: colors.card,
      borderRadius: 16,
      padding: 20,
      alignItems: "center",
      marginBottom: 16,
      shadowColor: "#000",
      shadowOffset: { width: 0, height: 2 },
      shadowOpacity: 0.1,
      shadowRadius: 4,
      elevation: 3,
    },
    cardIcon: {
      marginBottom: 12,
    },
    cardTitle: {
      fontSize: 16,
      color: colors.text,
      fontFamily: "PoppinsSemiBold",
      textAlign: "center",
    },
    statsRow: {
      flexDirection: "row",
      justifyContent: "space-between",
      marginBottom: 24,
    },
    statCard: {
      flex: 1,
      backgroundColor: colors.primary, // Or a distinct color
      borderRadius: 12,
      padding: 16,
      alignItems: "center",
      marginHorizontal: 4,
    },
    statNumber: {
      fontSize: 24,
      color: "#fff",
      fontFamily: "PoppinsBold",
    },
    statLabel: {
      fontSize: 12,
      color: "#fff",
      fontFamily: "PoppinsRegular",
    },
  });
