import { HeaderComponent } from "@/src/components/Header";
import { Colors } from "@/src/constants/theme";
import React from "react";
import { Text, useColorScheme, View } from "react-native";
import { SafeAreaProvider, SafeAreaView } from "react-native-safe-area-context";
import { createStyles } from "./styles";

export function HomePage() {
  const colorScheme = useColorScheme();
  const isDarkMode = colorScheme == "dark" ? true : false;
  const styles = createStyles(Colors(isDarkMode));

  return (
    <SafeAreaProvider
      style={{ backgroundColor: Colors(isDarkMode).background }}
    >
      <SafeAreaView style={{ flex: 1 }}>
        <HeaderComponent />
        <View style={styles.container}>
          <Text>Home Works</Text>
          <Text style={{ color: Colors(isDarkMode).text }}>
            É modo escuro? {isDarkMode.toString()}
          </Text>
        </View>
      </SafeAreaView>
    </SafeAreaProvider>
  );
}
