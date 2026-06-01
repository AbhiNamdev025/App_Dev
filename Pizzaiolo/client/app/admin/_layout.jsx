import { Stack } from "expo-router";
import { useThemeColor } from "../../hooks/useThemeColor";

export default function AdminLayout() {
  const colors = useThemeColor();

  return (
    <Stack
      screenOptions={{
        headerStyle: {
          backgroundColor: colors.card,
        },
        headerTintColor: colors.text,
        headerTitleStyle: {
          fontWeight: "bold",
          fontFamily: "PoppinsBold",
        },
        headerShadowVisible: false, // Ensure no border conflict
        contentStyle: { backgroundColor: colors.background }, // Set consistent background
      }}
    >
      <Stack.Screen name="dashboard" options={{ title: "Admin Dashboard" }} />
      <Stack.Screen
        name="products/index"
        options={{ title: "Manage Products" }}
      />
      <Stack.Screen name="products/add" options={{ title: "Add Product" }} />
      <Stack.Screen
        name="products/edit/[id]"
        options={{ title: "Edit Product" }}
      />
      <Stack.Screen name="orders/index" options={{ title: "Manage Orders" }} />
    </Stack>
  );
}
