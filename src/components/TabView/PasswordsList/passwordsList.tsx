import { Colors } from "@/src/constants/theme";
import { Account, ModalRef } from "@/src/types/types";
import { Feather, MaterialIcons } from "@expo/vector-icons";
import * as Clipboard from "expo-clipboard";
import React, { useRef, useState } from "react";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { ModalSendToTrash } from "../../Modals/ModalSendoToTrash";

type Props = {
  passwords: Account[];
};
export function PasswordsComponent({ passwords }: Props) {
  const [idsToShow, setidsToShow] = useState<string[]>([]);
  const [itemToDelete, setItemToDelete] = useState<Account>({
    id: "",
    account: "",
    password: "",
  });
  const modalRef = useRef<ModalRef>(null);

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

  const copyToClipboard = async (password: string) => {
    await Clipboard.setStringAsync(password);
  };

  return (
    <View>
      {passwords.map((item) => {
        const itemToShow = idsToShow.includes(item.id);

        return (
          <View style={styles.passwordItem} key={item.id}>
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
                <Text style={styles.account}>Conta: {item.account}</Text>
                <Text style={styles.password}>
                  Senha: {itemToShow ? item.password : "**********"}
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
                <TouchableOpacity onPress={() => handleShowPasswords(item.id)}>
                  <MaterialIcons
                    name={itemToShow ? "visibility-off" : "visibility"}
                    color={"#fff"}
                    size={24}
                  />
                </TouchableOpacity>
                <TouchableOpacity
                  onPress={() => copyToClipboard(item.password)}
                >
                  <MaterialIcons
                    name={"content-copy"}
                    color={"#fff"}
                    size={24}
                  />
                </TouchableOpacity>
                <TouchableOpacity onPress={() => handleDelete(item)}>
                  <Feather name={"trash-2"} color={"#fff"} size={24} />
                </TouchableOpacity>
              </View>
            </View>
          </View>
        );
      })}
      <Text>{JSON.stringify(idsToShow, null, 2)}</Text>
      {itemToDelete && (
        <ModalSendToTrash ref={modalRef} itemToDelete={itemToDelete} />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  passwordItem: {
    backgroundColor: Colors.background,
    width: "95%",
    alignSelf: "center",
    marginVertical: 5,
    borderRadius: 7,
  },
  account: {
    color: "#FFF",
    padding: 5,
  },
  password: {
    color: "#FFF",
    padding: 5,
  },
});
