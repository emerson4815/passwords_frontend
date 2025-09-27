import React from "react";
import { Dimensions, StyleSheet, useColorScheme, View } from "react-native";
import { Colors } from "../constants/theme";
import { Color } from "../types/types";

export function HeaderComponent() {
  const colorScheme = useColorScheme();
  const isDarkMode = colorScheme == "dark" ? true : false;

  const styles = createStyles(Colors(isDarkMode));
  return <View style={styles.container}></View>;
}

const createStyles = (Color: Color) =>
  StyleSheet.create({
    container: {
      backgroundColor: Color.backgroundReverse,
      height: Dimensions.get("screen").height * 0.05,
      width: "95%",
    },
  });
