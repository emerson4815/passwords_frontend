import React from "react";
import { StyleSheet, Text, TouchableOpacity } from "react-native";
import { Colors } from "../constants/theme";

type Props = {
  label: string;
  onPress: () => void;
  disabled?: boolean;
  cancelButton?: boolean;
};

export function ButtonComponent({
  label,
  onPress,
  disabled,
  cancelButton,
}: Props) {
  return (
    <TouchableOpacity
      style={
        cancelButton
          ? styles.cancelButton
          : [
              styles.button,
              { backgroundColor: disabled ? "gray" : Colors.background },
            ]
      }
      onPress={onPress}
      disabled={disabled}
    >
      <Text
        style={[styles.textButton, { color: cancelButton ? "black" : "white" }]}
      >
        {label}
      </Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  button: {
    borderRadius: 5,
    padding: 7,
    borderWidth: 1,
    backgroundColor: Colors.background,
  },
  cancelButton: {
    padding: 7,
    borderRadius: 5,
    borderWidth: 1,
  },
  textButton: {
    fontFamily: "QuickSand-Bold",
    color: "#fff",
    textAlign: "center",
  },
});
