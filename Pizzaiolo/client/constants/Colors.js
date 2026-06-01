/**
 * Below are the colors that are used in the app. The colors are defined in the light and dark mode.
 * There are many other ways to style your app. For example, [Nativewind](https://www.nativewind.dev/), [Tamagui](https://tamagui.dev/), [unistyles](https://reactnativeunistyles.vercel.app), etc.
 */

const tintColorLight = "#F4511E";
const tintColorDark = "#F4511E";

export const Colors = {
  light: {
    text: "#11181C",
    background: "#fff",
    tint: tintColorLight,
    icon: "#4A4A4A",
    tabIconDefault: "#687076",
    tabIconSelected: tintColorLight,
    card: "#F5F5F5",
    border: "#E5E5E5",
    primary: "#F4511E",
    secondary: "#FFB74D",
    danger: "#D32F2F",
    success: "#388E3C",
  },
  dark: {
    text: "#ECEDEE",
    background: "#121212",
    tint: tintColorDark,
    icon: "#9BA1A6",
    tabIconDefault: "#9BA1A6",
    tabIconSelected: tintColorDark,
    card: "#1E1E1E",
    border: "#2C2C2C",
    primary: "#F4511E",
    secondary: "#FFA726",
    danger: "#EF5350",
    success: "#66BB6A",
  },
};
