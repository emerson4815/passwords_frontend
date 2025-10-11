import { accountStorage } from "@/src/services/accountStorage";
import { Account } from "@/src/types/types";
import React, { useEffect, useState } from "react";
import { StyleSheet, Text, View } from "react-native";
import { ActivityIndicatorComponent } from "../../ActivityIndicatorComponent";
import { PasswordsComponent } from "../../passwordsList";

type Props = {
  index: number;
};

export function PasswordsDeleted({ index }: Props) {
  const [passwords, setPasswords] = useState<Account[]>([]);
  const [loading, setLoadig] = useState(true);

  useEffect(() => {
    if (index == 2) handleUpdateList();
  }, [index]);

  const handleUpdateList = () => {
    setLoadig(true);
    const list = accountStorage.getAll().filter((item) => item.isOntrash);
    setPasswords(list);
    setLoadig(false);
  };

  if (loading)
    return (
      <ActivityIndicatorComponent message="Carregando Senhas Deletadas..." />
    );
  return (
    <View style={{ flex: 1, paddingTop: 15 }}>
      {/* <Text style={styles.textTitle}>Lixeira</Text> */}
      {passwords.length === 0 ? (
        <View style={{ flex: 1, justifyContent: "center" }}>
          <Text style={styles.emptyText}>Lixeira Vazia</Text>
        </View>
      ) : (
        <PasswordsComponent
          isTrash={true}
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
