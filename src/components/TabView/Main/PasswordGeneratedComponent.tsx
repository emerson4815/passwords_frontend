import React from "react";
import { Text, TouchableOpacity } from "react-native";

import { GeneratedPassword } from "@/src/types/types";
import { copyToClipboard } from "@/src/utils/copyToClipboard";
import { MaterialIcons } from "@expo/vector-icons";
import { styles } from "./styles";

type Props = {
  genedatedPassword: GeneratedPassword;
};

export function PasswordGeneratedComponent({ genedatedPassword }: Props) {
  return (
    <TouchableOpacity
      style={styles.passwordContainer}
      onPress={
        genedatedPassword.password != ""
          ? () => copyToClipboard(genedatedPassword.password)
          : undefined
      }
    >
      <Text
        style={[
          styles.textPassword,
          {
            color: genedatedPassword.password != "" ? undefined : "grey",
          },
        ]}
      >
        {genedatedPassword.password != ""
          ? genedatedPassword.password
          : "Clique em Gerar Senha"}
      </Text>
      {genedatedPassword.password !== "" && (
        <MaterialIcons
          style={{ width: "10%" }}
          name={"content-copy"}
          color={"#000"}
          size={24}
        />
      )}
    </TouchableOpacity>
  );
}
