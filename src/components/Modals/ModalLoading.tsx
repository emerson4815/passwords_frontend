import { ModalRef } from "@/src/types/types";
import { forwardRef, useImperativeHandle, useState } from "react";
import { ActivityIndicator, Modal, Text, View } from "react-native";

export const ModalLoading = forwardRef<ModalRef>((_props, ref) => {
  const [visible, setVisible] = useState(false);

  useImperativeHandle(ref, () => ({
    open: () => setVisible(true),
    close: () => setVisible(false),
  }));

  return (
    <Modal visible={visible} transparent={true} animationType="fade">
      <View
        style={{
          backgroundColor: "rgba(0,0,0,0.8)",
          flex: 1,
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <ActivityIndicator size={45} color={"white"} />
        <Text style={{ fontFamily: "QuickSand-Bold", color: "white" }}>
          Carregando...
        </Text>
      </View>
    </Modal>
  );
});
