import { useUserContext } from "@/src/context/useUserContext";
import { fetchData } from "@/src/services/api";
import { Account } from "@/src/types/types";
import { decrypt } from "@/src/utils/passwordUtils";
import toast from "@/src/utils/toast";
import { useRouter } from "expo-router";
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
  const { masterKey, token, setToken, setMasterKey } = useUserContext();
  const [pageNumber, setPageNumber] = useState(1);

  const router = useRouter();

  useEffect(() => {
    if (index == 1) handleUpdateList();
  }, [index]);

  const handleUpdateList = async () => {
    setLoading(true);
    try {
      const res = await fetchData<Account[]>(
        `/Account/All?pageNumber=${pageNumber}`,
        {
          method: "GET",
          headers: {
            Authorization: `Bearer ${token}`,
          },
          onUnauthorized: () => {
            toast("info", "Sessão expirada");
            setToken("");
            setMasterKey("");
            router.replace({ pathname: "/" });
          },
        }
      );
      if (res.statusCode != 200) {
        toast("error", res.message);
        return;
      }
      const passwordsDecripted = res.data.map((item) => {
        try {
          const decryptedPassword = decrypt(item.passwordHash, masterKey);
          if (!decryptedPassword)
            toast("info", "Chave inválida!")
          return {
            ...item,
            passwordHash: decryptedPassword || "***CHAVE INVÁLIDA***"
          }
        } catch (error: any) {
          return {
            ...item,
            passwordHash: "***ERRO AO DESCRIPTOGRAFAR***",
          };
        }

      })
      setPasswords(passwordsDecripted);
    } catch (error: any) {
    } finally {
      setLoading(false);
    }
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
