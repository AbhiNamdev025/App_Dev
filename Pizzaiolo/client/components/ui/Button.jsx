import React from "react";
import {
  TouchableOpacity,
  Text,
  StyleSheet,
  ActivityIndicator,
} from "react-native";
import { useThemeColor } from "../../hooks/useThemeColor";

export const Button = ({
  title,
  onPress,
  isLoading = false,
  variant = "primary",
  style,
  textStyle,
  icon,
}) => {
  const colors = useThemeColor();

  const getBackgroundColor = () => {
    switch (variant) {
      case "secondary":
        return colors.secondary;
      case "outline":
      case "ghost":
        return "transparent";
      default:
        return colors.primary;
    }
  };

  const getTextColor = () => {
    switch (variant) {
      case "outline":
        return colors.primary;
      case "ghost":
        return colors.text;
      default:
        return "#fff";
    }
  };

  const getBorder = () => {
    if (variant === "outline") {
      return { borderWidth: 1, borderColor: colors.primary };
    }
    return {};
  };

  return (
    <TouchableOpacity
      style={[
        styles.container,
        { backgroundColor: getBackgroundColor() },
        getBorder(),
        style,
      ]}
      onPress={onPress}
      disabled={isLoading}
      activeOpacity={0.8}
    >
      {isLoading ? (
        <ActivityIndicator color={getTextColor()} />
      ) : (
        <>
          {icon}
          <Text
            style={[
              styles.text,
              {
                color: getTextColor(),
                marginLeft: icon ? 8 : 0,
                fontFamily: "PoppinsBold",
              },
              textStyle,
            ]}
          >
            {title}
          </Text>
        </>
      )}
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    height: 50,
    borderRadius: 25,
    justifyContent: "center",
    alignItems: "center",
    flexDirection: "row",
    paddingHorizontal: 20,
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 3.84,
    elevation: 3,
  },
  text: {
    fontSize: 16,
  },
});
