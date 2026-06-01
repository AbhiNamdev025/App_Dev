import { StyleSheet } from "react-native";

export const createStyles = (colors) =>
  StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: colors.background,
    },
    header: {
      flexDirection: "row",
      alignItems: "center",
      marginBottom: 32,
      backgroundColor: colors.card,
      padding: 20,
      borderRadius: 16,
    },
    avatar: {
      width: 64,
      height: 64,
      borderRadius: 32,
      backgroundColor: colors.primary,
      justifyContent: "center",
      alignItems: "center",
    },
    avatarText: {
      fontSize: 28,
      color: "#fff",
      fontFamily: "PoppinsBold",
    },
    userInfo: {
      marginLeft: 16,
      flex: 1,
    },
    userName: {
      fontSize: 20,
      color: colors.text,
      fontFamily: "PoppinsBold",
    },
    userEmail: {
      fontSize: 14,
      color: colors.icon,
      fontFamily: "PoppinsRegular",
    },
    badge: {
      backgroundColor: "rgba(244, 81, 30, 0.2)",
      paddingHorizontal: 8,
      paddingVertical: 2,
      borderRadius: 4,
      alignSelf: "flex-start",
      marginTop: 4,
    },
    badgeText: {
      color: colors.primary,
      fontSize: 12,
      fontFamily: "PoppinsSemiBold",
    },
    section: {
      marginBottom: 24,
    },
    sectionTitle: {
      fontSize: 18,
      color: colors.text, // was hardcoded #fff
      fontFamily: "PoppinsBold",
      marginBottom: 12,
    },
    emptyOrder: {
      backgroundColor: colors.card,
      padding: 20,
      borderRadius: 12,
      alignItems: "center",
      borderStyle: "dashed",
      borderWidth: 1,
      borderColor: colors.icon,
    },
    orderItem: {
      backgroundColor: colors.card,
      padding: 16,
      borderRadius: 12,
      marginBottom: 12,
    },
    orderHeader: {
      flexDirection: "row",
      justifyContent: "space-between",
      marginBottom: 8,
    },
    orderId: {
      color: colors.icon,
      fontFamily: "PoppinsRegular",
      fontSize: 12,
    },
    orderDate: {
      color: colors.icon,
      fontFamily: "PoppinsRegular",
      fontSize: 12,
    },
    orderTotal: {
      color: colors.primary,
      fontFamily: "PoppinsBold",
      fontSize: 16,
      marginTop: 8,
    },
    statusBadge: {
      alignSelf: "flex-start",
      paddingHorizontal: 8,
      paddingVertical: 2,
      borderRadius: 4,
      marginTop: 4,
    },
    statusText: {
      fontSize: 12,
      fontFamily: "PoppinsSemiBold",
      color: "#fff",
    },
  });
