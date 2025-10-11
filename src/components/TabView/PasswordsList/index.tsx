import { accountStorage } from "@/src/services/accountStorage";
import { Account } from "@/src/types/types";
import React, { useEffect, useState } from "react";
import { StyleSheet, Text, View } from "react-native";
import { ActivityIndicatorComponent } from "../../ActivityIndicatorComponent";
import { PasswordsComponent } from "../../passwordsList";

type Props = {
  index: number;
};

export function PasswordsList({ index }: Props) {
  const [passwords, setPasswords] = useState<Account[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (index == 1) handleUpdateList();
  }, [index]);

  const handleUpdateList = () => {
    setLoading(true);
    const list = accountStorage.getAll().filter((item) => !item.isOntrash);
    setPasswords(list);
    setLoading(false);
  };

  if (loading)
    return <ActivityIndicatorComponent message="Carregando Senhas Salvas..." />;

  return (
    <View style={{ flex: 1, marginTop: 15 }}>
      {/* <Text style={styles.textTitle}>Senhas Salvas</Text> */}
      {passwords.length === 0 ? (
        <View style={{ flex: 1, justifyContent: "center" }}>
          <Text style={styles.emptyText}>Nenhuma Senha Salva</Text>
        </View>
      ) : (
        <PasswordsComponent
          isTrash={false}
          passwords={passwords}
          onSuccess={handleUpdateList}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  textTitle: {
    textAlign: "center",
    fontFamily: "QuickSand-Bold",
    marginVertical: 15,
    fontSize: 17,
  },
  emptyText: {
    textAlign: "center",
    fontFamily: "QuickSand-Semibold",
    color: "gray",
  },
});
