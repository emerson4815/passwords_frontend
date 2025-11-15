import React from "react";
import { Dimensions, StyleSheet, Text, View } from "react-native";

import Slider from "@react-native-community/slider";
import { GeneratedPassword } from "../types/types";

type Props = {
  genedatedPassword: GeneratedPassword;
  setGeneratedPassword: React.Dispatch<React.SetStateAction<GeneratedPassword>>;
};

export function SliderComponent({
  genedatedPassword,
  setGeneratedPassword,
}: Props) {
  return (
    <View
      style={{
        // flex: 0.2,
        // backgroundColor: "purple",
        width: "100%",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      <Text style={styles.textSize}>
        Tamanho da senha {genedatedPassword.length}
      </Text>
      <Slider
        style={{
          width: Dimensions.get("screen").width * 0.7,
          height: 30,
          marginBottom: 13,
        }}
        minimumValue={5}
        maximumValue={15}
        step={1}
        onSlidingStart={() =>
          setGeneratedPassword((prevState) => ({
            ...prevState,
            password: "",
          }))
        }
        thumbTintColor="#222e49"
        minimumTrackTintColor="#222e49"
        maximumTrackTintColor="#222e49"
        value={genedatedPassword.length}
        onValueChange={(newValue) =>
          setGeneratedPassword((prevState) => ({
            ...prevState,
            length: newValue,
          }))
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  textSize: {
    fontFamily: "QuickSand-Semibold",
    color: "grey",
  },
});
