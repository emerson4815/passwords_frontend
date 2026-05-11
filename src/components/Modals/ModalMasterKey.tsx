import { useUserContext } from "@/src/context/useUserContext";
import { ModalRef } from "@/src/types/types";
import { forwardRef, useEffect, useImperativeHandle, useState } from "react";
import { Modal, Text, View } from "react-native";
import { ButtonComponent } from "../ButtonComponent";
import { TextInputComponent } from "../TextInput";

const textMessage =
  "***Essa Chave Mestre será para uso pessoal e solicitada sempre que " +
  "for fazer o login, ela será usada para codificar as senha. Favor anotar ela, pois caso o usuário esqueça, " +
  "não será possível recuperar as senhas.";

type Props = {
  onClose: (value: React.SetStateAction<boolean>) => void;
};

export const ModalMasterKey = forwardRef<ModalRef, Props>(
  ({ onClose }, ref) => {
    const [visible, setVisible] = useState(false);
    const { masterKey, setMasterKey } = useUserContext();
    const [newMasterKey, setNewMasterKey] = useState("");

    useEffect(() => {
      setNewMasterKey(masterKey);
    }, []);

    useImperativeHandle(ref, () => ({
      open: () => setVisible(true),
      close: () => setVisible(false),
    }));

    const handleClose = () => {
      setVisible(false);
      onClose(false);
    };

    return (
      <Modal visible={visible} transparent={true} onRequestClose={handleClose}>
        <View
          style={{
            flex: 1,
            backgroundColor: "rgba(0,0,0,0.8)",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <View
            style={{
              backgroundColor: "#fff",
              padding: 15,
              width: "90%",
              borderRadius: 7,
            }}
          >
            <Text
              style={{
                textAlign: "center",
                fontFamily: "QuickSand-Bold",
                fontSize: 17,
              }}
            >
              Configurar Chave Mestre
            </Text>
            <TextInputComponent
              value={newMasterKey}
              label="Chave Mestre"
              onChangeText={(e) => setNewMasterKey(e)}
            />
            <Text
              style={{
                color: "#6d2d2d",
                fontStyle: "italic",
              }}
            >
              {textMessage}
            </Text>
            <View
              style={{
                marginTop: 17,
                gap: 7,
                justifyContent: "flex-end",
                flexDirection: "row",
              }}
            >
              <ButtonComponent
                label="Fechar"
                cancelButton
                onPress={handleClose}
              />
              <ButtonComponent
                label="Salvar"
                onPress={() => {
                  setMasterKey(newMasterKey);
                  handleClose();
                  //onclose()
                }}
              />
            </View>
          </View>
        </View>
      </Modal>
    );
  },
);
