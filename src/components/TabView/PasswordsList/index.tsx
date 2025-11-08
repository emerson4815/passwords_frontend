import { useUserContext } from "@/src/context/useUserContext";
import { fetchData } from "@/src/services/api";
import { Account, Pagination } from "@/src/types/types";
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
  const [pagination, setPagination] = useState<Pagination>({
    pageNumber: 1,
    pageSize: 10,
    totalItems: 1,
    totalPages: 1,
  });

  const router = useRouter();

  useEffect(() => {
    if (index == 1) handleUpdateList(1);
  }, [index]);

  const handleUpdateList = async (page: number) => {
    setLoading(true);
    try {
      const res = await fetchData<Account[]>(
        `/Account/All?pageNumber=${page}`,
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
      if (res.data.statusCode != 200) {
        toast("error", res.data.message);
        return;
      }
      const paginationHeader = res.headers.get("x-pagination");

      if (paginationHeader) {
        const paginationResponse = JSON.parse(paginationHeader);

        setPagination({
          pageNumber: paginationResponse.pageNumber,
          pageSize: paginationResponse.pageSize,
          totalItems: paginationResponse.totalItems,
          totalPages: paginationResponse.totalPages,
        });
      }
      const passwordsDecripted = res.data.data
        .filter((item) => !item.isOntrash)
        .map((item) => {
          try {
            const decryptedPassword = decrypt(item.passwordHash, masterKey);
            if (!decryptedPassword) toast("info", "Chave inválida!");
            return {
              ...item,
              passwordHash: decryptedPassword || "***CHAVE INVÁLIDA***",
            };
          } catch (error: any) {
            return {
              ...item,
              passwordHash: "***ERRO AO DESCRIPTOGRAFAR***",
            };
          }
        });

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
          pagination={pagination}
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
