import { Colors } from "@/src/constants/theme";
import { Color } from "@/src/types/types";
import * as LocalAuthentication from "expo-local-authentication";
import { useRouter } from "expo-router";
import { useEffect, useState } from "react";

import {
  Dimensions,
  Image,
  StatusBar,
  StyleSheet,
  Text,
  TouchableOpacity,
  useColorScheme,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import ImageLogo from "../assets/images/icon-home.png";

export default function Index() {
  const [mainPage, setMainPage] = useState(false);
  const colorScheme = useColorScheme();
  const isDarkMode = colorScheme === "dark" ? true : false;
  const router = useRouter();
  const styles = createStyles(Colors(isDarkMode));

  useEffect(() => {
    // handleBiometricAuth();
  }, []);

  const handleBiometricAuth = async () => {
    const isBiometricAvaliable = await LocalAuthentication.hasHardwareAsync();
    if (!isBiometricAvaliable) {
      {
        handleGoToMain();
        return alert("Não tem biometria");
      }
    }

    const saveBiometrics = await LocalAuthentication.isEnrolledAsync();

    if (!saveBiometrics) {
      handleGoToMain();
      return alert("Não tem biometria salva");
    }

    const biometricAuth = await LocalAuthentication.authenticateAsync({
      promptMessage: "Desbloqueie o aparelho!",
      cancelLabel: "Cancelar",
      disableDeviceFallback: false,
    });

    if (biometricAuth.success) {
      handleGoToMain();
    }
  };

  const handleGoToMain = () => {
    router.push({
      pathname: "/home",
    });
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.content}>
        <StatusBar
          barStyle={colorScheme === "dark" ? "light-content" : "dark-content"}
        />
        <View
          style={{
            flex: 0.5,
            justifyContent: "center",
            width: "100%",
          }}
        >
          <Text style={styles.textTitle}>Gerenciador de Senhas</Text>
        </View>
        <View style={{ alignItems: "center", flex: 1 }}>
          <Image
            source={ImageLogo}
            style={{ width: 100, height: 155, resizeMode: "contain" }}
          />
          <TouchableOpacity
            onPress={handleGoToMain}
            style={styles.buttonContainer}
          >
            <Text style={styles.subTitle}>
              Para acessar, desbloqueie o aparelho!
            </Text>
          </TouchableOpacity>
        </View>
      </View>
    </SafeAreaView>
  );
}

const createStyles = (Color: Color) =>
  StyleSheet.create({
    container: { flex: 1, backgroundColor: Color.background },
    content: {
      backgroundColor: Color.background,
      flex: 0.5,
      justifyContent: "space-between",
      alignItems: "center",
    },

    textTitle: {
      fontFamily: "QuickSand-Bold",
      fontSize: Dimensions.get("screen").width * 0.07,
      textAlign: "center",
      color: Color.text,
    },
    subTitle: {
      color: Color.background,
      fontFamily: "QuickSand-Semibold",
      width: "100%",
    },
    buttonContainer: {
      backgroundColor: Color.backgroundReverse,
      padding: 10,
      borderRadius: 7,
    },
  });
