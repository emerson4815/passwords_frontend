import { fetchData } from "@/src/services/api";
import { ModalRef } from "@/src/types/types";
import toast from "@/src/utils/toast";
import React, {
  forwardRef,
  useImperativeHandle,
  useRef,
  useState,
} from "react";
import {
  KeyboardAvoidingView,
  Modal,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { ButtonComponent } from "../ButtonComponent";
import { TextInputComponent } from "../TextInput";
import { ModalLoading } from "./ModalLoading";

const emptyUser = {
  email: "",
  userName: "",
  password: "",
};

const createAccountInfo =
  "***Sua conta será criada agora. Sempre que fizer o login, " +
  "você precisará definir uma *senha mestra* e sempre que for entrar, digitar a mesma senha mestre.\n\n " +
  "Ela será usada para proteger e criptografar todas as senhas que você salvar no aplicativo. " +
  "Essa senha é pessoal e não pode ser recuperada pelo sistema, nem mesmo pelos administradores. " +
  "Por isso, escolha uma senha segura e anote-a em um local confiável. " +
  "Sem essa senha, não será possível acessar suas senhas salvas.";

export const ModalCreateAccount = forwardRef<ModalRef>((_props, ref) => {
  const [visible, setVisible] = useState(false);
  const [newUser, setNewUser] = useState(emptyUser);
  useImperativeHandle(ref, () => ({
    open: () => setVisible(true),
    close: () => setVisible(false),
  }));

  const modalRef = useRef<ModalRef>(null);

  const handleClose = () => {
    setVisible(false);
    setNewUser(emptyUser);
  };

  const handleCreate = async () => {
    modalRef.current?.open();
    await fetchData("/user/create", {
      method: "POST",
      body: {
        email: newUser.email,
        userName: newUser.userName,
        password: newUser.password,
      },
    })
      .then((res) => {
        toast("success", res.data.message);
        if (res.data.statusCode === 200) handleClose();
      })
      .catch((error: any) => {
        toast("error", "Erro ao criar conta, tente novamente mais tarde");
        console.error(error.message);
      })
      .finally(() => modalRef.current?.close());
  };

  return (
    <Modal
      visible={visible}
      animationType="fade"
      transparent={true}
      onRequestClose={handleClose}
    >
      <KeyboardAvoidingView style={styles.body}>
        <View style={styles.container}>
          <Text style={styles.textTitle}>Criar Conta</Text>
          <View style={styles.inputContainer}>
            <TextInputComponent
              label="Nome"
              value={newUser.userName}
              onChangeText={(value) =>
                setNewUser((prevState) => ({ ...prevState, userName: value }))
              }
            />
            <TextInputComponent
              label="Email"
              value={newUser.email}
              onChangeText={(value) =>
                setNewUser((prevState) => ({ ...prevState, email: value }))
              }
            />
            <TextInputComponent
              label="Senha"
              isPassword={true}
              value={newUser.password}
              onChangeText={(value) =>
                setNewUser((prevState) => ({ ...prevState, password: value }))
              }
            />
          </View>
          <Text style={styles.textMessage}>{createAccountInfo}</Text>
          <View
            style={{
              gap: 7,
              width: "90%",
              justifyContent: "center",
              marginVertical: 13,
            }}
          >
            <ButtonComponent
              label="Cancelar"
              onPress={handleClose}
              cancelButton={true}
            />
            <ButtonComponent
              label="Criar Conta"
              onPress={handleCreate}
              disabled={
                newUser.email == "" ||
                newUser.password == "" ||
                newUser.userName == ""
              }
            />
          </View>
        </View>
      </KeyboardAvoidingView>
      <ModalLoading ref={modalRef} />
    </Modal>
  );
});

const styles = StyleSheet.create({
  body: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "rgba(0,0,0,0.5)",
  },
  container: {
    backgroundColor: "#fff",
    width: "75%",
    padding: 7,
    borderRadius: 7,
    alignItems: "center",
  },
  textTitle: {
    fontFamily: "QuickSand-Bold",
    fontSize: 17,
    margin: 7,
  },
  inputContainer: {
    width: "90%",
  },
  textMessage: {
    color: "#8c0505",
    fontStyle: "italic",
    padding: 7,
    textAlign: "justify",
  },
});
