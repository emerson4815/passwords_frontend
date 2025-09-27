import React from "react";
import { Dimensions, StyleSheet, useColorScheme, View } from "react-native";
import { Colors } from "../constants/theme";
import { Pallet } from "../types/types";

export function HeaderComponent() {
  const colorScheme = useColorScheme();
  const pallete = colorScheme == "dark" ? Colors.dark : Colors.light;

  const styles = createStyles(pallete);
  return <View style={styles.container}></View>;
}

const createStyles = (Color: Pallet) =>
  StyleSheet.create({
    container: {
      backgroundColor: Color.background,
      height: Dimensions.get("screen").height * 0.05,
      width: "95%",
    },
  });
