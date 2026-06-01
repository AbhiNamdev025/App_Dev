import { StyleSheet } from "react-native";

export const createStyles = (colors) =>
  StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: colors.background,
    },
    scrollContent: {
      padding: 20,
      paddingBottom: 100,
    },
    title: {
      fontSize: 32,
      color: colors.text,
      marginBottom: 24,
      fontFamily: "PoppinsBold",
    },
    section: {
      marginBottom: 32,
    },
    sectionTitle: {
      fontSize: 18,
      color: colors.icon,
      marginBottom: 16,
      fontFamily: "PoppinsBold",
    },
    summaryItem: {
      flexDirection: "row",
      justifyContent: "space-between",
      marginBottom: 8,
    },
    summaryText: {
      color: colors.text,
      fontSize: 16,
      fontFamily: "PoppinsRegular",
    },
    summaryPrice: {
      color: colors.text,
      fontSize: 16,
      fontFamily: "PoppinsBold",
    },
    divider: {
      height: 1,
      backgroundColor: colors.border,
      marginVertical: 16,
    },
    totalRow: {
      flexDirection: "row",
      justifyContent: "space-between",
      alignItems: "center",
    },
    totalLabel: {
      fontSize: 18,
      color: colors.text,
      fontFamily: "PoppinsBold",
    },
    totalAmount: {
      fontSize: 24,
      color: colors.primary,
      fontFamily: "PoppinsBold",
    },
    paymentMethod: {
      backgroundColor: colors.card,
      padding: 16,
      borderRadius: 12,
    },
    paymentOption: {
      flexDirection: "row",
      alignItems: "center",
      justifyContent: "space-between",
      marginBottom: 8,
    },
    paymentText: {
      color: colors.text,
      fontSize: 16,
      flex: 1,
      marginLeft: 12,
      fontFamily: "PoppinsSemiBold",
    },
    codNote: {
      color: colors.icon,
      fontSize: 14,
      fontFamily: "PoppinsRegular",
    },
    footer: {
      position: "absolute",
      bottom: 0,
      left: 0,
      right: 0,
      padding: 20,
      backgroundColor: colors.card,
      borderTopWidth: 1,
      borderTopColor: colors.border,
    },
  });
