import { ButtonComponent } from "@/src/components/ButtonComponent";
import { Logo } from "@/src/components/Logo";
import { ModalCreateAccount } from "@/src/components/Modals/ModalCreateAccount";
import { TextInputComponent } from "@/src/components/TextInput";
import { fetchData } from "@/src/services/api";
import { ModalRef } from "@/src/types/types";
import { useRouter } from "expo-router";
import React, { useRef, useState } from "react";
import { KeyboardAvoidingView, StyleSheet, Text, View } from "react-native";

type Login = {
  email: string;
  password: string;
};

const textMessage =
  "***Essa senha mestre será para uso pessoal e solicitada sempre que " +
  "for fazer o login, ela será usada para codificar as senha. Favor anotar ela, pois caso o usuário esqueça, " +
  "não será possível recuperar as senhas.";

export function LoginPage() {
  const [login, setLogin] = useState<Login>({ email: "", password: "" });
  const [key, setKey] = useState("");
  const [loading, setLoading] = useState(false);
  const modalRef = useRef<ModalRef>(null);
  const route = useRouter();

  const handleLogin = async () => {
    setLoading(true);
    try {
      const res = await fetchData<string>("/user/login", {
        method: "POST",
        body: { email: login.email, password: login.password },
      });
      alert(res);
    } catch (error: any) {
    } finally {
      setLoading(false);
    }
    //route.push({ pathname: "/home" })
  };

  return (
    <View style={styles.container}>
      <Logo />
      <View
        style={{
          marginLeft: "15%",
          marginRight: "15%",
          justifyContent: "center",
        }}
      >
        <TextInputComponent
          label="email"
          readOnly={loading}
          value={login.email}
          onChangeText={(value) =>
            setLogin((prevState) => ({ ...prevState, email: value }))
          }
        />
        <TextInputComponent
          label="senha"
          readOnly={loading}
          value={login.password}
          onChangeText={(value) =>
            setLogin((prevState) => ({ ...prevState, password: value }))
          }
          isPassword={true}
        />
        <TextInputComponent
          label="Chave Mestra"
          readOnly={loading}
          value={key}
          onChangeText={(value) => setKey(value)}
        />
        <Text style={styles.textMessage}>{textMessage}</Text>
        <View style={{ gap: 7, marginVertical: 13 }}>
          <ButtonComponent
            label="Entrar"
            disabled={loading}
            onPress={handleLogin}
          />
          <ButtonComponent
            label="Criar Conta"
            disabled={loading}
            onPress={() => modalRef.current?.open()}
          />
        </View>
      </View>

      <KeyboardAvoidingView>
        <ModalCreateAccount ref={modalRef} />
      </KeyboardAvoidingView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
    paddingTop: "15%",
    // justifyContent: "center"
  },
  textMessage: {
    color: "#6d2d2d",
    fontStyle: "italic",
  },
});
