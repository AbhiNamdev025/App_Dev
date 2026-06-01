import React, { useState } from "react";
import {
  View,
  Text,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  Alert,
} from "react-native";
import { useRouter } from "expo-router";
import { Input } from "../../components/ui/Input";
import { Button } from "../../components/ui/Button";
import { SafeAreaView } from "react-native-safe-area-context";
import { createStyles } from "../../styles/login.styles";
import axios from "axios";
import { useCartStore } from "../../store/cartStore";
import Toast from "react-native-toast-message";
import { useThemeColor } from "../../hooks/useThemeColor";

import { API_URL } from "../../constants/Network";

export default function LoginScreen() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const { setUser } = useCartStore();
  const colors = useThemeColor();
  const styles = createStyles(colors);

  const handleLogin = async () => {
    if (!email || !password) {
      Toast.show({
        type: "error",
        text1: "Error",
        text2: "Please fill in all fields",
      });
      return;
    }

    setLoading(true);
    try {
      const { data } = await axios.post(`${API_URL}/users/login`, {
        email,
        password,
      });
      setUser(data, data.token);
      Toast.show({
        type: "success",
        text1: "Welcome back!",
        text2: `Logged in as ${data.name}`,
      });
      router.replace("/(tabs)");
    } catch (error) {
      Toast.show({
        type: "error",
        text1: "Login Failed",
        text2: error.response?.data?.message || "Something went wrong",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <KeyboardAvoidingView
        behavior={Platform.OS === "ios" ? "padding" : "height"}
        style={{ flex: 1 }}
      >
        <ScrollView contentContainerStyle={styles.scrollContent}>
          <View style={styles.header}>
            <Text style={styles.brandTitle}>Pizzaiolo</Text>
            <Text style={styles.subtitle}>Slice of Heaven</Text>
          </View>

          <View style={styles.form}>
            <Text style={styles.welcomeText}>Welcome Back!</Text>
            <Input
              placeholder="Email"
              value={email}
              onChangeText={setEmail}
              keyboardType="email-address"
              autoCapitalize="none"
            />
            <Input
              placeholder="Password"
              value={password}
              onChangeText={setPassword}
              secureTextEntry
              style={{ paddingRight: 40 }}
            />

            <Button
              title="Login"
              onPress={handleLogin}
              style={styles.button}
              isLoading={loading}
            />

            <View style={styles.footer}>
              <Text style={styles.footerText}>Don't have an account? </Text>
              <Button
                title="Sign Up"
                variant="ghost"
                onPress={() => router.push("/(auth)/signup")}
                style={styles.signupButton}
                textStyle={{ color: colors.primary }}
              />
            </View>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}
