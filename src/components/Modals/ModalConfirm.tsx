import { Colors } from "@/src/constants/theme";
import { Account, ModalRef } from "@/src/types/types";
import React, { forwardRef, useImperativeHandle, useState } from "react";
import { Modal, StyleSheet, Text, TouchableOpacity, View } from "react-native";

type Props = {
  itemToDelete: Account;
  onConfirm: (id: string) => void;
  onSuccess: () => void;
};

export const ModalConfirm = forwardRef<ModalRef, Props>(
  ({ itemToDelete, onSuccess, onConfirm }, ref) => {
    const [visible, setVisible] = useState(false);

    useImperativeHandle(ref, () => ({
      open: () => setVisible(true),
      close: () => setVisible(false),
    }));

    const handleClose = () => {
      setVisible(false);
    };

    const handleConfirm = () => {
      onConfirm(itemToDelete.id);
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
              <TouchableOpacity
                style={[styles.buttonContent, { backgroundColor: "#fff" }]}
                onPress={handleClose}
              >
                <Text style={styles.textButton}>Cancelar</Text>
              </TouchableOpacity>
              <TouchableOpacity
                //disabled={buttonDisable}
                style={[styles.buttonContent]}
                onPress={handleConfirm}
              >
                <Text style={[styles.textButton, { color: "#fff" }]}>
                  Remover
                </Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
    );
  }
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
    justifyContent: "space-around",
    marginTop: 23,
  },
  buttonContent: {
    backgroundColor: "#222e49",
    padding: 7,
    borderRadius: 7,
    width: "40%",
    alignSelf: "center",
    marginTop: 13,
    borderWidth: 1,
  },
  textButton: {
    textAlign: "center",
    fontFamily: "QuickSand-Semibold",
  },
});
