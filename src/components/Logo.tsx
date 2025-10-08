import LottieView from "lottie-react-native";
import React, { useState } from "react";
import { Dimensions, Image, StyleSheet, Text, View } from "react-native";
import locker from "../../assets/GIFS/locker.json";
import Icon from "../../assets/images/icon.png";
import { Colors } from "../constants/theme";

const { width, height } = Dimensions.get("screen");

export function Logo() {
  const [showImg, setShowImg] = useState(false);
  return (
    <View
      style={{
        width: width,
        height: height * 0.2,
        margin: 15,
      }}
    >
      <Text style={styles.title}>Gerenciador de Senhas</Text>
      {showImg ? (
        <Image source={Icon} style={styles.image} />
      ) : (
        <LottieView
          loop={false}
          autoPlay={true}
          duration={5000}
          onAnimationFinish={() => setShowImg(true)}
          style={styles.image}
          // style={styles.logo}
          source={locker}
        />
      )}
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
  image: { width: width * 0.3, height: "100%", alignSelf: "center" },
});
