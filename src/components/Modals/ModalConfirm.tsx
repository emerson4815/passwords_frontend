import { Colors } from "@/src/constants/theme";
import { Account, ModalRef } from "@/src/types/types";
import React, { forwardRef, useImperativeHandle, useState } from "react";
import { Modal, StyleSheet, Text, View } from "react-native";
import { ButtonComponent } from "../ButtonComponent";

type Props = {
  itemToDelete: Account;
  onSuccess: () => void;
};

export const ModalConfirm = forwardRef<ModalRef, Props>(
  ({ itemToDelete, onSuccess }, ref) => {
    const [visible, setVisible] = useState(false);

    useImperativeHandle(ref, () => ({
      open: () => setVisible(true),
      close: () => setVisible(false),
    }));

    const handleClose = () => {
      setVisible(false);
    };

    const handleConfirm = () => {
      onSuccess();
      handleClose();
    };

    return (
      <Modal
        visible={visible}
        animationType="fade"
        transparent={true}
        onRequestClose={handleClose}
      >
        <View style={styles.modal}>
          <View style={styles.container}>
            <Text style={styles.textTitle}>
              Deseja remover a senha{" "}
              <Text style={{ fontFamily: "QuickSand-Bold" }}>
                {itemToDelete.accountName}{" "}
              </Text>
              ?
            </Text>
            <View style={styles.buttonContainer}>
              <ButtonComponent
                cancelButton
                label="Cancelar"
                onPress={handleClose}
              />
              {/* <TouchableOpacity
                style={[styles.buttonContent, { backgroundColor: "#fff" }]}
                onPress={handleClose}
              >
                <Text style={styles.textButton}>Cancelar</Text>
              </TouchableOpacity> */}
              <ButtonComponent label="Remover" onPress={handleConfirm} />
            </View>
          </View>
        </View>
      </Modal>
    );
  },
);

const styles = StyleSheet.create({
  modal: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.7)",
    alignItems: "center",
    justifyContent: "center",
  },
  container: {
    backgroundColor: "#fff",
    width: "79%",
    borderRadius: 13,
    padding: 15,
  },
  textTitle: {
    textAlign: "center",
    fontFamily: "QuickSand-Semibold",
    fontSize: 17,
    color: Colors.background,
  },
  buttonContainer: {
    flexDirection: "row",
    gap: 7,
    marginTop: 23,
    justifyContent: "flex-end",
  },
  textButton: {
    textAlign: "center",
    fontFamily: "QuickSand-Semibold",
  },
});
