import { useUserContext } from "@/src/context/useUserContext";
import { fetchData } from "@/src/services/api";
import { ModalRef } from "@/src/types/types";
import { encrypt } from "@/src/utils/passwordUtils";
import toast from "@/src/utils/toast";
import { useRouter } from "expo-router";
import {
  forwardRef,
  useEffect,
  useImperativeHandle,
  useRef,
  useState,
} from "react";
import { Modal, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { TextInputComponent } from "../TextInput";
import { ModalLoading } from "./ModalLoading";

type Props = {
  password: string;
};

export const ModalSavePassword = forwardRef<ModalRef, Props>(
  ({ password }, ref) => {
    const { setMasterKey, setToken, masterKey, token } = useUserContext();
    const [visible, setVisible] = useState(false);
    const [newPassword, setNewPassword] = useState({
      account: "",
      password: "",
    });
    const modalLoadingRef = useRef<ModalRef>(null);
    const router = useRouter();

    useEffect(() => {
      setNewPassword((prevState) => ({ ...prevState, password: password }));
    }, [password]);

    const buttonDisable =
      newPassword.account === "" || newPassword.password === "";

    const handleClose = () => {
      setNewPassword({ account: "", password: password });
      setVisible(false);
    };

    useImperativeHandle(ref, () => ({
      open: () => setVisible(true),
      close: () => setVisible(false),
    }));

    const handleSave = async () => {
      try {
        modalLoadingRef.current?.open();
        const encrypted = encrypt(newPassword.password, masterKey);
        const res = await fetchData("/account", {
          method: "POST",
          headers: {
            Authorization: `Bearer ${token}`,
          },
          body: {
            accountName: newPassword.account,
            passwordHash: encrypted,
          },
          onUnauthorized: () => {
            toast("info", "Sessão expirada");
            setToken("");
            setMasterKey("");
            router.replace({ pathname: "/" });
          },
        });
        if (res.data.statusCode != 200) {
          toast("info", res.data.message);
          return;
        }
        toast("success", "Senha salva com sucesso!");
        handleClose();
      } catch (error: any) {
        console.error(error.message);
      } finally {
        modalLoadingRef.current?.close();
      }
    };

    return (
      <Modal
        visible={visible}
        animationType="fade"
        transparent={true}
        onRequestClose={handleClose}
        //statusBarTranslucent={true}
      >
        <View style={styles.modal}>
          <View style={styles.container}>
            <Text style={styles.textTitle}>Nova Senha</Text>
            <TextInputComponent
              label="Conta"
              value={newPassword.account}
              onChangeText={(e) =>
                setNewPassword((prevState) => ({ ...prevState, account: e }))
              }
            />
            <TextInputComponent
              label="Senha"
              value={newPassword.password}
              onChangeText={(e) =>
                setNewPassword((prevState) => ({ ...prevState, password: e }))
              }
            />
            <View style={styles.buttonContainer}>
              <TouchableOpacity
                style={[styles.buttonContent, { backgroundColor: "#fff" }]}
                onPress={handleClose}
              >
                <Text style={styles.textButton}>Cancelar</Text>
              </TouchableOpacity>
              <TouchableOpacity
                disabled={buttonDisable}
                style={[
                  styles.buttonContent,
                  {
                    backgroundColor: buttonDisable ? "#aaa" : "#222e49",
                    borderColor: "#aaa",
                  },
                ]}
                onPress={handleSave}
              >
                <Text style={[styles.textButton, { color: "#fff" }]}>
                  Salvar
                </Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
        <ModalLoading ref={modalLoadingRef} />
      </Modal>
    );
  }
);

const styles = StyleSheet.create({
  modal: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.7)",
    alignItems: "center",
    justifyContent: "center",
  },
  container: {
    backgroundColor: "#fff",
    width: "79%",
    borderRadius: 13,
    padding: 15,
  },
  textTitle: {
    textAlign: "center",
    fontFamily: "QuickSand-Bold",
    fontSize: 17,
    color: "#222e49",
  },
  buttonContainer: {
    flexDirection: "row",
    justifyContent: "space-around",
    marginTop: 23,
  },
  buttonContent: {
    backgroundColor: "#222e49",
    padding: 7,
    borderRadius: 7,
    width: "40%",
    alignSelf: "center",
    marginTop: 13,
    borderWidth: 1,
  },
  textButton: {
    textAlign: "center",
    fontFamily: "QuickSand-Semibold",
  },
});
