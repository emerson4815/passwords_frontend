import { Colors } from "@/src/constants/theme";
import { LoginPage } from "@/src/pages/LoginPage";
import { SafeAreaProvider, SafeAreaView } from "react-native-safe-area-context";

export default function Index() {

  return (
    <SafeAreaProvider style={{ backgroundColor: Colors.background }}>
      <SafeAreaView style={{ flex: 1 }}>
        <LoginPage />
      </SafeAreaView>
    </SafeAreaProvider>
  );
}

