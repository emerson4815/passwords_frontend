import { accountStorage } from "@/src/services/accountStorage";
import { ModalRef } from "@/src/types/types";
import CustomToast from "@/src/utils/toast";
import { forwardRef, useEffect, useImperativeHandle, useState } from "react";
import { Modal, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { TextInputComponent } from "../TextInput";

type Props = {
  password: string;
};

export const ModalSavePassword = forwardRef<ModalRef, Props>(
  ({ password }, ref) => {
    const [visible, setVisible] = useState(false);
    const [newPassword, setNewPassword] = useState({
      account: "",
      password: "",
    });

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

    const handleSave = () => {
      try {
        accountStorage.add(newPassword.account, newPassword.password);
        CustomToast("success", "Senha salva com sucesso!");
        handleClose();
      } catch (e: any) {
        alert(e.message);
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
