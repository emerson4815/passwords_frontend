import * as Clipboard from "expo-clipboard";
import { Toast } from "toastify-react-native";

export const copyToClipboard = async (password: string) => {
  await Clipboard.setStringAsync(password);
  Toast.success("Senha copiada para a área de transferência!");

  // ToastMessage("Senha copiada para a área de transferência!", "error");
};
