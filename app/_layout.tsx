import { useFonts } from "expo-font";
import { Stack } from "expo-router";

export default function RootLayout() {
  useFonts({
    "QuickSand-Regular": require("../src/fonts/Quicksand_Regular.ttf"),
    "QuickSand-Semibold": require("../src/Fonts/Quicksand_SemiBold.ttf"),
    "QuickSand-Bold": require("../src/Fonts/Quicksand_Bold.ttf"),
  });

  return (
    <Stack
      screenOptions={{
        headerShown: false,
      }}
    />
  );
}
