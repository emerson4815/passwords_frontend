import React from "react";
import { ActivityIndicator, StyleSheet, Text, View } from "react-native";
import { Colors } from "../constants/theme";

type Props = {
  message: string;
};

export function ActivityIndicatorComponent({ message }: Props) {
  return (
    <View style={styles.container}>
      <ActivityIndicator size={30} color={Colors.background} />
      <Text style={styles.textMessage}>{message}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  textMessage: {
    color: "#666",
    fontFamily: "QuickSand-Bold",
  },
});
