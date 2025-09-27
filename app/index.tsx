import Entypo from "@react-native-vector-icons/entypo";
import * as LocalAuthentication from "expo-local-authentication";
import { useRouter } from "expo-router";
import { useEffect, useState } from "react";
import { Text, TouchableOpacity } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function Index() {
  const [mainPage, setMainPage] = useState(false);

  const router = useRouter();

  useEffect(() => {
    //handleBiometricAuth();
  }, []);

  const handleBiometricAuth = async () => {
    const isBiometricAvaliable = await LocalAuthentication.hasHardwareAsync();
    if (!isBiometricAvaliable) {
      {
        setMainPage(true);
        return alert("Não tem biometria");
      }
    }

    const saveBiometrics = await LocalAuthentication.isEnrolledAsync();

    if (!saveBiometrics) return alert("Não tem biometria salva");

    const biometricAuth = await LocalAuthentication.authenticateAsync({
      promptMessage: "Destrave para entrar no app",
      cancelLabel: "Cancelar",
      disableDeviceFallback: false,
    });

    if (biometricAuth.success) {
      setMainPage(true);
    }
  };

  const handleGoToMain = () => {
    router.push({
      pathname: "/home",
    });
  };

  return (
    <SafeAreaView
      style={{
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <Text>Liberado? {mainPage.toString()}</Text>
      <TouchableOpacity onPress={handleGoToMain}>
        <Entypo name="fingerprint" color="black" size={50} />
      </TouchableOpacity>
    </SafeAreaView>
  );
}
