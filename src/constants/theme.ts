/**
 * Below are the colors that are used in the app. The colors are defined in the light and dark mode.
 * There are many other ways to style your app. For example, [Nativewind](https://www.nativewind.dev/), [Tamagui](https://tamagui.dev/), [unistyles](https://reactnativeunistyles.vercel.app), etc.
 */

import { Platform } from "react-native";
import { Color } from "../types/types";

export const Colors = (isDarkMode: boolean): Color => {
  return {
    text: isDarkMode ? "#ECEDEE" : "#11181C",
    subTitle: isDarkMode ? "#94a4b4" : "#2e3c45",
    background: isDarkMode ? "#0f4058" : "#98d8f8",
    backgroundReverse: !isDarkMode ? "#0f4058" : "#98d8f8",
    tint: isDarkMode ? "#fff" : "#0a7ea4",
    icon: isDarkMode ? "#9BA1A6" : "#687076",
    tabIconDefault: isDarkMode ? "#9BA1A6" : "#687076",
    tabIconSelected: isDarkMode ? "#fff" : "#0a7ea4",
  };
  // dark: {
  //   text: ,
  //   background: "#151718",
  //   tint: tintColorDark,
  //   icon: "#9BA1A6",
  //   tabIconDefault: "#9BA1A6",
  //   tabIconSelected: tintColorDark,
  // },
};

export const Fonts = Platform.select({
  ios: {
    /** iOS `UIFontDescriptorSystemDesignDefault` */
    sans: "system-ui",
    /** iOS `UIFontDescriptorSystemDesignSerif` */
    serif: "ui-serif",
    /** iOS `UIFontDescriptorSystemDesignRounded` */
    rounded: "ui-rounded",
    /** iOS `UIFontDescriptorSystemDesignMonospaced` */
    mono: "ui-monospace",
  },
  default: {
    sans: "normal",
    serif: "serif",
    rounded: "normal",
    mono: "monospace",
  },
  web: {
    sans: "system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif",
    serif: "Georgia, 'Times New Roman', serif",
    rounded:
      "'SF Pro Rounded', 'Hiragino Maru Gothic ProN', Meiryo, 'MS PGothic', sans-serif",
    mono: "SFMono-Regular, Menlo, Monaco, Consolas, 'Liberation Mono', 'Courier New', monospace",
  },
});
