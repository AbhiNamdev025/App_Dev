import { StatusBar } from "expo-status-bar";
import { StyleSheet, SafeAreaView } from "react-native";
import HomePage from "./Components/Pages/Homepage/homePage";

export default function App() {
  return (
    <SafeAreaView style={styles.container}>
      <HomePage />
      <StatusBar style="dark" />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
  },
});
