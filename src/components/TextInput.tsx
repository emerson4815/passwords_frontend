import React, { useEffect, useRef, useState } from "react";
import {
  Animated,
  StyleSheet,
  Text,
  TextInput,
  TextInputProps,
  View,
} from "react-native";

type Props = TextInputProps & {
  label: string;
};

export function TextInputComponent({ label, value, ...props }: Props) {
  const [isFocused, setIsFocused] = useState(false);
  const animated = useRef(new Animated.Value(value ? 1 : 0)).current;

  useEffect(() => {
    Animated.timing(animated, {
      toValue: isFocused || value ? 1 : 0,
      duration: 150,
      useNativeDriver: false,
    }).start();
  }, [isFocused, value]);

  const labelStyle = {
    position: "absolute" as const,
    left: 0,
    top: animated.interpolate({
      inputRange: [0, 1],
      outputRange: [18, 0],
    }),
    fontSize: animated.interpolate({
      inputRange: [0, 1],
      outputRange: [16, 12],
    }),
    color: animated.interpolate({
      inputRange: [0, 1],
      outputRange: ["#aaa", "#000"],
    }),
    fontFamily: "QuickSand-Semibold",
  };

  return (
    <View style={{ paddingTop: 18 }}>
      <Animated.Text style={labelStyle}>{label}</Animated.Text>
      <TextInput
        {...props}
        style={[styles.input]}
        value={value}
        onFocus={() => setIsFocused(true)}
        onBlur={() => setIsFocused(false)}
      />
      {value === "" && (
        <Text style={styles.textError}>Favor Preencher o campo</Text>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  input: {
    height: 40,
    fontSize: 16,
    borderBottomWidth: 1,
    borderBottomColor: "#999",
    color: "#000",
    fontFamily: "QuickSand-Regular",
  },
  textError: {
    fontFamily: "QuickSand-Semibold",
    fontSize: 10,
    color: "#ff0000",
  },
});
