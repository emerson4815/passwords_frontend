import { HeaderComponent } from "@/src/components/Header";
import { Colors } from "@/src/constants/theme";
import React from "react";
import { Text, useColorScheme } from "react-native";
import { SafeAreaProvider, SafeAreaView } from "react-native-safe-area-context";
import { styles } from "./styles";

export function HomePage() {
  const colorScheme = useColorScheme();
  const isDarkMode = colorScheme == "dark" ? true : false;

  return (
    <SafeAreaProvider>
      <SafeAreaView style={styles.container}>
        <HeaderComponent />
        <Text>Home Works</Text>
        <Text style={{ color: Colors[colorScheme ?? "light"].text }}>
          É modo escuro? {isDarkMode.toString()}
        </Text>
      </SafeAreaView>
    </SafeAreaProvider>
  );
}
