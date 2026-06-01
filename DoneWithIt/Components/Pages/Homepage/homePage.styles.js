import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
  },
  scrollContent: {
    paddingBottom: 40,
  },
  heroSection: {
    padding: 20,
    backgroundColor: "#fff",
    paddingBottom: 40,
  },
  heroTitle: {
    fontSize: 34,
    fontWeight: "900",
    color: "#111827",
    lineHeight: 42,
    letterSpacing: -1,
  },
  heroSubtitle: {
    fontSize: 16,
    color: "#6b7280",
    marginTop: 10,
    lineHeight: 24,
  },
  ctaButton: {
    backgroundColor: "#4F46E5",
    paddingVertical: 14,
    paddingHorizontal: 24,
    borderRadius: 12,
    alignSelf: "flex-start",
    marginTop: 25,
    shadowColor: "#4F46E5",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 10,
    elevation: 8,
  },
  ctaText: {
    color: "#fff",
    fontWeight: "700",
    fontSize: 16,
  },
});
