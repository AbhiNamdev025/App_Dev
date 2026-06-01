import React, { useState } from "react";
import {
  View,
  Text,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
} from "react-native";
import { useRouter } from "expo-router";
import { Input } from "../../components/ui/Input";
import { Button } from "../../components/ui/Button";
import { SafeAreaView } from "react-native-safe-area-context";
import { createStyles } from "../../styles/signup.styles";
import axios from "axios";
import { useCartStore } from "../../store/cartStore";
import Toast from "react-native-toast-message";
import { useThemeColor } from "../../hooks/useThemeColor";

import { API_URL } from "../../constants/Network";

export default function SignupScreen() {
  const router = useRouter();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const { setUser } = useCartStore();
  const colors = useThemeColor();
  const styles = createStyles(colors);

  const handleSignup = async () => {
    if (!name || !email || !password) {
      Toast.show({
        type: "error",
        text1: "Error",
        text2: "Please fill in all fields",
      });
      return;
    }

    setLoading(true);
    try {
      const { data } = await axios.post(`${API_URL}/users`, {
        name,
        email,
        password,
      });
      setUser(data, data.token);
      Toast.show({
        type: "success",
        text1: "Welcome!",
        text2: "Account created successfully",
      });
      router.replace("/(tabs)");
    } catch (error) {
      Toast.show({
        type: "error",
        text1: "Signup Failed",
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
            <Text style={styles.title}>Create Account</Text>
            <Text style={styles.subtitle}>Join the Pizza family!</Text>
          </View>

          <View style={styles.form}>
            <Input
              placeholder="Full Name"
              value={name}
              onChangeText={setName}
            />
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
              title="Sign Up"
              onPress={handleSignup}
              style={styles.button}
              isLoading={loading}
            />

            <Button
              title="Already have an account? Login"
              variant="ghost"
              onPress={() => router.back()}
              style={styles.loginButton}
            />
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}
