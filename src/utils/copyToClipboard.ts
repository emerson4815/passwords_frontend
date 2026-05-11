import * as Clipboard from "expo-clipboard";
import toast from "./toast";

export const copyToClipboard = async (password: string) => {
  await Clipboard.setStringAsync(password);
  toast("success", "Senha copiada para a área de transferência!");
  // ToastMessage("Senha copiada para a área de transferência!", "error");
};
