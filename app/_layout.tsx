// eslint-disable-next-line import/no-unassigned-import
import "react-native-get-random-values";

import { UserProvider } from "@/src/context/useUserContext";
import { useFonts } from "expo-font";
import { Stack } from "expo-router";
import { Dimensions } from "react-native";
import "react-native-get-random-values";
import Toast, {
  ErrorToast,
  InfoToast,
  SuccessToast,
} from "react-native-toast-message";

const { width } = Dimensions.get("window");

export default function RootLayout() {
  const [fontsLoaded] = useFonts({
    "QuickSand-Regular": require("../src/fonts/Quicksand_Regular.ttf"),
    "QuickSand-Semibold": require("../src/fonts/Quicksand_SemiBold.ttf"),
    "QuickSand-Bold": require("../src/fonts/Quicksand_Bold.ttf"),
  });
  if (!fontsLoaded) {
    return null;
  }
  const toastConfig = {
    success: (props: any) => (
      <SuccessToast
        {...props}
        style={{
          borderLeftColor: "#2eb62e",
          borderLeftWidth: 7,
          marginTop: "17%",
        }}
        text1Style={{
          fontSize: width * 0.03,
        }}
      />
    ),
    info: (props: any) => (
      <InfoToast
        {...props}
        style={{
          borderLeftWidth: 7,
          borderLeftColor: "orange",
          marginTop: "17%",
        }}
        text1Style={{
          fontSize: width * 0.03,
          fontFamily: "QuickSand-Semibold",
        }}
      />
    ),
    error: (props: any) => (
      <ErrorToast
        {...props}
        style={{
          borderLeftWidth: 7,
          borderLeftColor: "red",
        }}
        text1Style={{
          fontFamily: "QuickSand-Semibold",
        }}
      />
    ),
  };
  return (
    <>
      <UserProvider>
        <Stack
          screenOptions={{
            headerShown: false,
          }}
        />
        <Toast config={toastConfig} />
      </UserProvider>
    </>
  );
}
