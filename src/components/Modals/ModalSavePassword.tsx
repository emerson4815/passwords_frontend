import { useUserContext } from "@/src/context/useUserContext";
import { fetchData } from "@/src/services/api";
import { Account, ModalRef } from "@/src/types/types";
import { encrypt } from "@/src/utils/passwordUtils";
import toast from "@/src/utils/toast";
import {
  forwardRef,
  useEffect,
  useImperativeHandle,
  useRef,
  useState,
} from "react";
import { Modal, StyleSheet, Text, View } from "react-native";
import { ButtonComponent } from "../ButtonComponent";
import { TextInputComponent } from "../TextInput";
import { ModalLoading } from "./ModalLoading";

type Props = {
  password?: string;
  isUpdating: boolean;
  itemToEdit?: Account;
  onSuccess?: () => Promise<void>;
};

export const ModalPassword = forwardRef<ModalRef, Props>(
  ({ password, itemToEdit, isUpdating, onSuccess }, ref) => {
    const { masterKey, token } = useUserContext();
    const [visible, setVisible] = useState(false);
    const [newPassword, setNewPassword] = useState({
      account: "",
      password: "",
    });
    const modalLoadingRef = useRef<ModalRef>(null);

    useEffect(() => {
      if (isUpdating && itemToEdit) {
        setNewPassword({
          account: itemToEdit.accountName,
          password: itemToEdit.passwordHash,
        });
      } else {
        setNewPassword((prev) => ({ ...prev, password: password ?? "" }));
      }
    }, [password, itemToEdit]);

    const buttonDisable =
      newPassword.account === "" || newPassword.password === "";

    const handleClose = () => {
      setNewPassword({ account: "", password: password ?? "" });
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
        });
        if (res.data.statusCode != 200) {
          toast("info", res.data.message);
          return;
        }
        toast("success", "Senha salva com sucesso!");
        handleClose();
      } catch (error: any) {
        toast("error", error.message ?? "Erro ao salvar a senha");
        console.error(error.message);
      } finally {
        modalLoadingRef.current?.close();
      }
    };
    const handleUpdate = async () => {
      try {
        modalLoadingRef.current?.open();
        const encrypted = encrypt(newPassword.password, masterKey);
        const res = await fetchData(`/account/${itemToEdit?.id}`, {
          method: "PUT",
          headers: {
            Authorization: `Bearer ${token}`,
          },
          body: {
            accountName: newPassword.account,
            passwordHash: encrypted,
            isOnTrash: false,
          },
        });
        if (res.data.statusCode != 200) {
          toast("info", res.data.message);
          return;
        }
        onSuccess?.();
        toast("success", "Senha atualizada com sucesso!");
        handleClose();
      } catch (error: any) {
        toast("error", error.message ?? "Erro ao atualizar a senha");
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
            <Text style={styles.textTitle}>
              {isUpdating ? "Atualizar Senha" : "Nova Senha"}
            </Text>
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
              <ButtonComponent
                label={"Cancelar"}
                onPress={handleClose}
                cancelButton
              />
              {/* <TouchableOpacity
                style={[styles.buttonContent, { backgroundColor: "#fff" }]}
                onPress={handleClose}
              >
                <Text style={styles.textButton}>Cancelar</Text>
              </TouchableOpacity> */}
              {/* <TouchableOpacity
                disabled={buttonDisable}
                style={[
                  styles.buttonContent,
                  {
                    backgroundColor: buttonDisable ? "#aaa" : "#222e49",
                    borderColor: "#aaa",
                  },
                ]}
                onPress={isUpdating ? handleUpdate : handleSave}
              >
                <Text style={[styles.textButton, { color: "#fff" }]}>
                  {isUpdating ? "Atualizar" : "Salvar"}
                </Text>
              </TouchableOpacity> */}
              <ButtonComponent
                label={isUpdating ? "Atualizar" : "Salvar"}
                disabled={buttonDisable}
                onPress={isUpdating ? handleUpdate : handleSave}
              />
            </View>
          </View>
        </View>
        <ModalLoading ref={modalLoadingRef} />
      </Modal>
    );
  },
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
    gap: 7,
    marginTop: 23,
    justifyContent: "flex-end",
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
