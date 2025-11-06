import { ButtonComponent } from "@/src/components/ButtonComponent";
import { Logo } from "@/src/components/Logo";
import { TextInputComponent } from "@/src/components/TextInput";
import { useRouter } from "expo-router";
import React, { useState } from "react";
import { StyleSheet, Text, View } from "react-native";

type Login = {
  email: string;
  password: string;
};

export function LoginPage() {
  const [login, setLogin] = useState<Login>({ email: "", password: "" });
  const [key, setKey] = useState("");
  const route = useRouter();
  return (
    <View style={styles.container}>
      <Logo />
      <Text>{login.email}</Text>
      <View
        style={{
          marginLeft: "15%",
          marginRight: "15%",
          justifyContent: "center",
        }}
      >
        <TextInputComponent
          label="email"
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
        <TextInputComponent
          label="Chave Mestra"
          value={key}
          onChangeText={(value) => setKey(value)}
        />
        <ButtonComponent
          label="Entrar"
          onPress={() => route.push({ pathname: "/home" })}
        />
        <ButtonComponent
          label="Criar Conta"
          onPress={() => route.push({ pathname: "/home" })}
        />
      </View>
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
});
