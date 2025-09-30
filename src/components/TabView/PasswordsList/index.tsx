import { accountStorage } from "@/src/services/accountStorage";
import { Account } from "@/src/types/types";
import React, { useEffect, useState } from "react";
import { Text, View } from "react-native";
import { PasswordsComponent } from "./passwordsList";

type Props = {
  index: number;
};

export function PasswordsList({ index }: Props) {
  const [passwords, setPasswords] = useState<Account[]>([]);

  useEffect(() => {
    if (index == 1) setPasswords(accountStorage.getAll());
  }, [index]);

  return (
    <View>
      <Text>PasswordsList</Text>
      <Text>Quantidade de senhas salvas {passwords.length}</Text>
      <PasswordsComponent passwords={passwords} />
    </View>
  );
}
