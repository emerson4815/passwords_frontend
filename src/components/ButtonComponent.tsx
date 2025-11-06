import React from "react";
import { StyleSheet, Text, TouchableOpacity } from "react-native";
import { Colors } from "../constants/theme";

type Props = {
  label: string;
  onPress: () => void;
  disabled?: boolean;
};

export function ButtonComponent({ label, onPress, disabled }: Props) {
  return (
    <TouchableOpacity
      style={styles.container}
      onPress={onPress}
      disabled={disabled}
    >
      <Text style={styles.textButton}>{label}</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: Colors.background,
    marginVertical: 13,
    alignItems: "center",
    borderRadius: 5,
    padding: 7,
    elevation: 7,
  },
  textButton: {
    fontFamily: "QuickSand-Bold",
    color: "#fff",
  },
});
