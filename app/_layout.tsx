import { useFonts } from "expo-font";
import { Stack } from "expo-router";
import ToastProvider from "toastify-react-native";

export default function RootLayout() {
  useFonts({
    "QuickSand-Regular": require("../src/fonts/Quicksand_Regular.ttf"),
    "QuickSand-Semibold": require("../src/fonts/Quicksand_SemiBold.ttf"),
    "QuickSand-Bold": require("../src/fonts/Quicksand_Bold.ttf"),
  });

  return (
    <>
      <Stack
        screenOptions={{
          headerShown: false,
        }}
      />
      <ToastProvider />
    </>
  );
}
