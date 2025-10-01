import LottieView from "lottie-react-native";
import React from "react";
import { Dimensions, StyleSheet, Text, View } from "react-native";
import locker from "../../assets/GIFS/locker.json";
import { Colors } from "../constants/theme";

export function Logo() {
  return (
    <View>
      <Text style={styles.title}>Gerenciador de Senhas</Text>
      <LottieView
        loop={true}
        autoPlay={true}
        duration={5000}
        style={styles.logo}
        source={locker}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  title: {
    textAlign: "center",
    fontFamily: "QuickSand-Bold",
    fontSize: 30,
    color: Colors.background,
  },
  logo: {
    resizeMode: "contain",
    height: Dimensions.get("screen").height * 0.15,
  },
});
