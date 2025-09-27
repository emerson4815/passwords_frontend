import { Colors } from "@/src/constants/theme";
import { HomePage } from "@/src/pages/HomePage";
import React from "react";
import { useColorScheme } from "react-native";
import { SafeAreaProvider, SafeAreaView } from "react-native-safe-area-context";

export default function Home() {
  const colorScheme = useColorScheme();
  const isDarkMode = colorScheme === "dark" ? true : false;
  return (
    <SafeAreaProvider
      style={{ backgroundColor: Colors(isDarkMode).background }}
    >
      <SafeAreaView style={{ flex: 1 }}>
        <HomePage />
      </SafeAreaView>
    </SafeAreaProvider>
  );
}
