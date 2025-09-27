import { StyleSheet } from "react-native";
import { Color } from "../../types/types";

export const createStyles = (Color: Color) =>
  StyleSheet.create({
    container: {
      flex: 1,
      alignItems: "center",
      justifyContent: "center",
      backgroundColor: "red",
    },
  });
