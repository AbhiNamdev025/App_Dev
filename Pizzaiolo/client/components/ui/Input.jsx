import React from "react";
import { TextInput, View, Text, StyleSheet } from "react-native";
import { useThemeColor } from "../../hooks/useThemeColor";

export const Input = ({ label, error, style, ...props }) => {
  const colors = useThemeColor();
  const styles = createStyles(colors);

  return (
    <View style={styles.container}>
      {label && <Text style={styles.label}>{label}</Text>}
      <TextInput
        style={[styles.input, error ? styles.inputError : null, style]}
        placeholderTextColor={colors.icon}
        {...props}
      />
      {error && <Text style={styles.errorText}>{error}</Text>}
    </View>
  );
};

const createStyles = (colors) =>
  StyleSheet.create({
    container: {
      marginBottom: 16,
    },
    label: {
      color: colors.text,
      marginBottom: 8,
      fontSize: 14,
      fontFamily: "PoppinsSemiBold",
    },
    input: {
      backgroundColor: colors.card,
      borderRadius: 12,
      padding: 16,
      color: colors.text,
      borderWidth: 1,
      borderColor: colors.border,
      fontSize: 16,
      fontFamily: "PoppinsRegular",
    },
    inputError: {
      borderColor: colors.danger,
    },
    errorText: {
      color: colors.danger,
      fontSize: 12,
      marginTop: 4,
      fontFamily: "PoppinsRegular",
    },
  });
