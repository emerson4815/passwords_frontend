// CustomToast.tsx
import Toast, { ToastType } from "react-native-toast-message";

export default function (type: ToastType, message: string) {
  return Toast.show({
    type: type,
    text1: message,
  });
}
