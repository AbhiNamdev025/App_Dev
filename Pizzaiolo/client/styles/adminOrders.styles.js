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
    orderItem: {
      backgroundColor: colors.card,
      borderRadius: 12,
      padding: 16,
      marginBottom: 16,
      borderWidth: 1,
      borderColor: colors.border,
    },
    header: {
      flexDirection: "row",
      justifyContent: "space-between",
      alignItems: "center",
      marginBottom: 12,
    },
    orderId: {
      fontSize: 14,
      color: colors.icon,
      fontFamily: "PoppinsRegular",
    },
    date: {
      fontSize: 12,
      color: colors.icon,
      fontFamily: "PoppinsRegular",
    },
    customerInfo: {
      marginBottom: 8,
    },
    customerName: {
      fontSize: 16,
      color: colors.text,
      fontFamily: "PoppinsSemiBold",
    },
    itemsContainer: {
      marginBottom: 12,
      paddingVertical: 8,
      borderTopWidth: 1,
      borderBottomWidth: 1,
      borderColor: colors.border,
    },
    itemText: {
      fontSize: 14,
      color: colors.text,
      fontFamily: "PoppinsRegular",
      marginVertical: 2,
    },
    footer: {
      flexDirection: "row",
      justifyContent: "space-between",
      alignItems: "center",
    },
    totalPrice: {
      fontSize: 18,
      color: colors.primary,
      fontFamily: "PoppinsBold",
    },
    statusBadge: {
      paddingHorizontal: 12,
      paddingVertical: 6,
      borderRadius: 20,
    },
    statusText: {
      color: "#fff",
      fontSize: 12,
      fontFamily: "PoppinsSemiBold",
    },
  });
