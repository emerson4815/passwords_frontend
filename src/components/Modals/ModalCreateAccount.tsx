import { ModalRef } from "@/src/types/types";
import React, { forwardRef, useImperativeHandle, useState } from "react";
import {
  KeyboardAvoidingView,
  Modal,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { ButtonComponent } from "../ButtonComponent";
import { TextInputComponent } from "../TextInput";

const emptyUser = {
  email: "",
  userName: "",
  password: "",
};

const createAccountInfo =
  "***Sua conta será criada agora. Em seguida, ao fazer login pela primeira vez, " +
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

  const handleClose = () => {
    setVisible(false);
    setNewUser(emptyUser);
  };

  const handleCreate = () => {
    handleClose();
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
              onPress={handleClose}
              disabled={
                newUser.email == "" ||
                newUser.password == "" ||
                newUser.userName == ""
              }
            />
          </View>
        </View>
      </KeyboardAvoidingView>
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
