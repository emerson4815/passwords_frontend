import { Account, ModalRef } from "@/src/types/types";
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
import { Colors } from "../constants/theme";
import { accountStorage } from "../services/accountStorage";
import { ModalConfirm } from "./Modals/ModalConfirm";

type Props = {
  passwords: Account[];
  onSuccess: () => void;
  isTrash: boolean;
};

export function PasswordsComponent({ passwords, onSuccess, isTrash }: Props) {
  const insets = useSafeAreaInsets();
  const [idsToShow, setidsToShow] = useState<string[]>([]);
  const [itemToDelete, setItemToDelete] = useState<Account>({
    id: "",
    account: "",
    password: "",
    isOntrash: false,
  });
  const modalRef = useRef<ModalRef>(null);

  const sortedPasswords = useMemo(() => {
    return [...passwords].sort((a, b) => a.account.localeCompare(b.account));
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
    accountStorage.restore(id);
    onSuccess();
    CustomToast("success", "Senha restaurada com sucesso!");
  };
  const handleConfirm = (id: string) => {
    if (isTrash) accountStorage.remove(id);
    else accountStorage.sendToTrash(id);
    onSuccess();
    CustomToast("success", "Senha removida com sucesso!");
  };

  const renderItem = ({ item }: { item: Account }) => {
    const itemToShow = idsToShow.includes(item.id);
    return (
      <View
        style={[
          styles.passwordItem,
          { backgroundColor: isTrash ? "#801d1d" : Colors.background },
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
              Conta:{" "}
              <Text style={{ fontFamily: "QuickSand-Regular" }}>
                {item.account}
              </Text>
            </Text>
            <Text style={styles.password}>
              Senha:{" "}
              <Text style={{ fontFamily: "QuickSand-Regular" }}>
                {itemToShow ? item.password : "*  *  *  *  *  *  *  *  *  *"}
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
                  color={itemToShow ? "#fff" : "#aaa"}
                  size={24}
                />
              </TouchableOpacity>
            )}
            <TouchableOpacity onPress={() => copyToClipboard(item.password)}>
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
      <FlatList
        data={sortedPasswords}
        renderItem={renderItem}
        keyExtractor={(item) => item.id}
        contentContainerStyle={{ paddingBottom: insets.bottom }}
      />

      {itemToDelete && (
        <ModalConfirm
          ref={modalRef}
          itemToDelete={itemToDelete}
          onSuccess={onSuccess}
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
    marginVertical: 1,
    borderRadius: 7,
  },
  account: {
    color: "#FFF",
    padding: 5,
    fontFamily: "QuickSand-Bold",
  },
  password: {
    color: "#FFF",
    padding: 5,
    fontFamily: "QuickSand-Bold",
  },
});
