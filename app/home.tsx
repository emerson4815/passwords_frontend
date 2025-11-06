import { Colors } from "@/src/constants/theme";
import { HomePage } from "@/src/pages/HomePage";
import React from "react";
import { SafeAreaProvider, SafeAreaView } from "react-native-safe-area-context";

export default function Home() {
  return (
    <SafeAreaProvider style={{ backgroundColor: Colors.background }}>
      <SafeAreaView style={{ flex: 1 }}>
        <HomePage />
      </SafeAreaView>
    </SafeAreaProvider>
  );
}
