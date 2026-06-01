import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({
  footerContainer: {
    padding: 30,
    backgroundColor: "#fff",
    borderTopWidth: 1,
    borderTopColor: "#f3f4f6",
    alignItems: "center",
  },
  footerLinks: {
    flexDirection: "row",
    justifyContent: "center",
    gap: 20,
    marginBottom: 20,
  },
  footerLink: {
    color: "#6b7280",
    fontSize: 14,
    fontWeight: "500",
  },
  socialIcons: {
    flexDirection: "row",
    gap: 15,
    marginBottom: 20,
  },
  copyright: {
    color: "#9ca3af",
    fontSize: 12,
  },
});
