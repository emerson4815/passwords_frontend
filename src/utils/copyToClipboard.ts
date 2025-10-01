import * as Clipboard from "expo-clipboard";
import CustomToast from "./toast";

export const copyToClipboard = async (password: string) => {
  await Clipboard.setStringAsync(password);
  CustomToast("success", "Senha copiada para a área de transferência!");
  // ToastMessage("Senha copiada para a área de transferência!", "error");
};
