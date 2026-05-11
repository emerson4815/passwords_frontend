import { ButtonComponent } from "@/src/components/ButtonComponent";
import { Logo } from "@/src/components/Logo";
import { ModalCreateAccount } from "@/src/components/Modals/ModalCreateAccount";
import { ModalLoading } from "@/src/components/Modals/ModalLoading";
import { TextInputComponent } from "@/src/components/TextInput";
import { Colors } from "@/src/constants/theme";
import { useUserContext } from "@/src/context/useUserContext";
import { fetchData } from "@/src/services/api";
import { ModalRef } from "@/src/types/types";
import toast from "@/src/utils/toast";
import { Feather } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import React, { useEffect, useRef, useState } from "react";
import {
  KeyboardAvoidingView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

type Login = {
  email: string;
  password: string;
};

export function LoginPage() {
  const [login, setLogin] = useState<Login>({
    email: "",
    password: "",
  });
  const { setToken, userLogin, setUserLogin } = useUserContext();
  const modalRef = useRef<ModalRef>(null);
  const modalLoadingRef = useRef<ModalRef>(null);
  const [savePassword, setSavePassword] = useState(true);
  const route = useRouter();

  useEffect(() => {
    if (userLogin.email || userLogin.password) {
      setLogin({ email: userLogin.email, password: userLogin.password });
    }
  }, [userLogin]);

  const handleLogin = async () => {
    if (login.email === "" || login.password == "") {
      toast("error", "Favor Preencher todos os campos!");
      return;
    }
    modalLoadingRef.current?.open();

    try {
      const res = await fetchData<string>("/user/login", {
        method: "POST",
        body: { email: login.email, password: login.password },
      });
      if (res.data.statusCode != 200) {
        toast("error", res.data.message);
        return;
      }
      if (savePassword) {
        setUserLogin({ email: login.email, password: login.password });
      } else {
        setUserLogin({ email: "", password: "" });
      }
      setToken(res.data.data ?? "");
      route.replace({ pathname: "/home" });
    } catch (error: any) {
      setToken("");
    } finally {
      modalLoadingRef.current?.close();
    }
  };

  return (
    <View style={styles.container}>
      <Logo />
      <View
        style={{
          marginLeft: "15%",
          marginRight: "15%",
          justifyContent: "center",
          flex: 0.1,
        }}
      >
        <TextInputComponent
          label="email"
          inputMode="email"
          value={login.email}
          onChangeText={(value) =>
            setLogin((prevState) => ({ ...prevState, email: value }))
          }
        />
        <TextInputComponent
          label="senha"
          value={login.password}
          onChangeText={(value) =>
            setLogin((prevState) => ({ ...prevState, password: value }))
          }
          isPassword={true}
        />
        <TouchableOpacity
          style={{
            marginVertical: 13,
            flexDirection: "row",
            gap: 7,
            alignItems: "center",
          }}
          onPress={() => {
            setSavePassword(!savePassword);
          }}
        >
          <Feather name={savePassword ? "check-square" : "square"} size={17} />
          <Text style={{ fontFamily: "QuickSand-Bold" }}>Salvar Senha</Text>
        </TouchableOpacity>
        <View style={{ gap: 20, marginVertical: 13, flex: 1 }}>
          <ButtonComponent label="Entrar" onPress={handleLogin} />

          <View style={{ gap: 7 }}>
            <Text
              onPress={() => modalRef.current?.open()}
              style={styles.textButton}
            >
              Não tem conta?
            </Text>
            {/* <Text style={styles.textButton}>Esqueceu a senha?</Text> */}
          </View>
        </View>
      </View>

      <KeyboardAvoidingView>
        <ModalCreateAccount ref={modalRef} />
      </KeyboardAvoidingView>
      <ModalLoading ref={modalLoadingRef} />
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
  textButton: {
    textAlign: "center",
    fontStyle: "italic",
    fontWeight: "500",
    color: Colors.subTitle,
  },
});
