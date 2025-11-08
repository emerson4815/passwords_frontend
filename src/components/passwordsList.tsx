import { Account, ModalRef, Pagination } from "@/src/types/types";
import { copyToClipboard } from "@/src/utils/copyToClipboard";
import CustomToast from "@/src/utils/toast";
import {
  Feather,
  Fontisto,
  MaterialCommunityIcons,
  MaterialIcons,
} from "@expo/vector-icons";
import React, { useMemo, useRef, useState } from "react";
import {
  FlatList,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { ModalConfirm } from "./Modals/ModalConfirm";
import { PaginationComponent } from "./Pagination";

type Props = {
  passwords: Account[];
  onSuccess: (page: number) => Promise<void>;
  isTrash: boolean;
  pagination: Pagination;
};

export function PasswordsComponent({
  passwords,
  onSuccess,
  isTrash,
  pagination,
}: Props) {
  const insets = useSafeAreaInsets();
  const [idsToShow, setidsToShow] = useState<string[]>([]);
  const [itemToDelete, setItemToDelete] = useState<Account>({
    id: "",
    accountName: "",
    passwordHash: "",
    isOntrash: false,
  });
  const modalRef = useRef<ModalRef>(null);

  const sortedPasswords = useMemo(() => {
    return [...passwords].sort((a, b) =>
      a.accountName.localeCompare(b.accountName)
    );
  }, [passwords]);

  const handleShowPasswords = (id: string) => {
    const isVisible = idsToShow.includes(id);
    if (isVisible) {
      const newList = idsToShow.filter((item) => item !== id);
      setidsToShow(newList);
    } else {
      setidsToShow((prevState) => [...prevState, id]);
    }
  };

  const handleDelete = (item: Account) => {
    setItemToDelete(item);
    modalRef.current?.open();
  };

  const handleRestore = (id: string) => {
    // onSuccess();
    CustomToast("success", "Senha restaurada com sucesso!");
  };
  const handleConfirm = (id: string) => {
    // onSuccess();
    CustomToast("success", "Senha removida com sucesso!");
  };

  const renderItem = ({ item }: { item: Account }) => {
    const itemToShow = idsToShow.includes(item.id);
    return (
      <View
        style={[
          styles.passwordItem,
          { borderLeftColor: isTrash ? "red" : "orange" },
        ]}
        key={item.id}
      >
        <View
          style={{
            flexDirection: "row",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <TouchableOpacity
            onPress={() => handleShowPasswords(item.id)}
            style={{ width: "65%" }}
          >
            <Text style={styles.account}>
              Conta: <Text style={{ color: "#aaa" }}>{item.accountName}</Text>
            </Text>
            <Text style={styles.password}>
              Senha:{" "}
              <Text style={{ color: itemToShow ? "#000" : "#aaa" }}>
                {itemToShow
                  ? item.passwordHash
                  : " *  *  *  *  *  *  *  *  *  *"}
              </Text>
            </Text>
          </TouchableOpacity>
          <View
            style={{
              flexDirection: "row",
              gap: 5,
              alignItems: "center",
              justifyContent: "space-around",
              width: "35%",
            }}
          >
            {isTrash ? (
              <TouchableOpacity onPress={() => handleRestore(item.id)}>
                <MaterialCommunityIcons
                  name={"restore"}
                  color={"#aaa"}
                  size={24}
                />
              </TouchableOpacity>
            ) : (
              <TouchableOpacity onPress={() => handleShowPasswords(item.id)}>
                <Fontisto
                  name={itemToShow ? "unlocked" : "locked"}
                  color={itemToShow ? "#000" : "#aaa"}
                  size={24}
                />
              </TouchableOpacity>
            )}
            <TouchableOpacity
              onPress={() => copyToClipboard(item.passwordHash)}
            >
              <MaterialIcons name={"content-copy"} color={"#aaa"} size={24} />
            </TouchableOpacity>
            <TouchableOpacity onPress={() => handleDelete(item)}>
              <Feather name={"trash-2"} color={"#aaa"} size={24} />
            </TouchableOpacity>
          </View>
        </View>
      </View>
    );
  };

  return (
    <View style={{ flex: 1 }}>
      <Text style={styles.text}>Quantidade de Senhas: {passwords.length}</Text>
      <FlatList
        data={sortedPasswords}
        renderItem={renderItem}
        keyExtractor={(item) => item.id}
        contentContainerStyle={{ paddingBottom: insets.bottom }}
      />
      <PaginationComponent pagination={pagination} onSuccess={onSuccess} />

      {itemToDelete && (
        <ModalConfirm
          ref={modalRef}
          itemToDelete={itemToDelete}
          onSuccess={() => alert(2342)}
          onConfirm={handleConfirm}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  passwordItem: {
    width: "95%",
    alignSelf: "center",
    marginVertical: 3,
    borderRadius: 5,
    backgroundColor: "#fff",
    borderLeftWidth: 5,
    borderLeftColor: "green",
    paddingVertical: 5,
    paddingLeft: 7,
  },
  text: {
    fontFamily: "QuickSand-Bold",
    textAlign: "center",
    marginBottom: 7,
    color: "#333",
  },
  account: {
    //color: "#FFF",
    //padding: 5,
    fontFamily: "QuickSand-Bold",
  },
  password: {
    //color: "#FFF",
    //padding: 5,
    fontFamily: "QuickSand-Bold",
  },
});
