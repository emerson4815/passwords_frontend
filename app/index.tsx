import Entypo from "@react-native-vector-icons/entypo";
import * as LocalAuthentication from "expo-local-authentication";
import { useEffect, useState } from "react";
import { Alert, Text, TouchableOpacity, View } from "react-native";

export default function Index() {
  const [isBiometricSupported, setIsBiometricSuppoerted] = useState(false);

  useEffect(() => {
    async () => {
      const compatible = await LocalAuthentication.hasHardwareAsync();
      setIsBiometricSuppoerted(compatible);
    };
  }, []);

  const fallBackToDefaultAuth = () => {
    console.log("Fallback to the password authentication");
  };

  const alertcomponent = (
    title: string,
    mess: string,
    btnText: string,
    btnFun: () => void
  ) => {
    return Alert.alert(title, mess, [
      {
        text: btnText,
        onPress: btnFun,
      },
    ]);
  };

  const TwoButtonAlert = () =>
    Alert.alert("You are logged in", "Subscrive bla bla bla", [
      {
        text: "Back",
        onPress: () => console.log("Cancel Pressed"),
        style: "cancel",
      },
      {
        text: "PROCEED",
        onPress: () => console.log("OK Pressed"),
      },
    ]);

  const handleBiometricAuth = async () => {
    const isBiometricAvaliable = await LocalAuthentication.hasHardwareAsync();
    if (!isBiometricAvaliable) {
      return alertcomponent(
        "Favor, entrar com a senha",
        "Biometria não suportada",
        "Fechar",
        () => fallBackToDefaultAuth()
      );
    }
    let supportedBiometrics;
    if (isBiometricSupported) {
      supportedBiometrics =
        await LocalAuthentication.supportedAuthenticationTypesAsync();
    }

    const saveBiometrics = await LocalAuthentication.isEnrolledAsync();

    if (!saveBiometrics)
      return alertcomponent(
        "Biometria não encontrada",
        "Logue com a senha",
        "Fechar",
        () => fallBackToDefaultAuth()
      );

    const biometricAuth = await LocalAuthentication.authenticateAsync({
      promptMessage: "Login no app com biometria",
      cancelLabel: "Cancelar",
      disableDeviceFallback: true,
    });

    if (biometricAuth) {
      TwoButtonAlert();
    }
  };

  return (
    <View
      style={{
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <Text>
        {isBiometricSupported
          ? "Seu dispositivo tem biometria"
          : "Biometria não está disponível"}
      </Text>
      <TouchableOpacity onPress={handleBiometricAuth}>
        <Entypo name="fingerprint" color="black" size={50} />
      </TouchableOpacity>
    </View>
  );
}
