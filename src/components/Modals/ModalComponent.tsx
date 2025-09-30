import { ModalRef } from "@/src/types/types";
import { forwardRef, ReactNode, useImperativeHandle, useState } from "react";
import { Modal } from "react-native";

type Props = {
  children: ReactNode;
};

export const ModalComponent = forwardRef<ModalRef, Props>(
  ({ children }, ref) => {
    const [visible, setVisible] = useState(false);
    const handleClose = () => setVisible(false);

    useImperativeHandle(ref, () => ({
      open: () => setVisible(true),
      close: () => setVisible(false),
    }));

    return (
      <Modal
        visible={visible}
        animationType="fade"
        transparent={true}
        onRequestClose={handleClose}
      >
        {children}
      </Modal>
    );
  }
);
