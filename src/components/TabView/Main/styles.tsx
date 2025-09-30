import { Colors } from "@/src/constants/theme";
import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({
  textTitle: {
    fontFamily: "QuickSand-Bold",
    color: Colors.background,
    marginTop: 17,
    width: "100%",
    textAlign: "center",
  },
  passwordContainer: {
    backgroundColor: Colors.background,
    width: "75%",
    color: "white",
    padding: 13,
    borderRadius: 7,
    textAlign: "center",
    marginVertical: 17,
    fontFamily: "QuickSand-Semibold",
  },
  textSize: {
    fontFamily: "QuickSand-Semibold",
    color: "grey",
  },
  optionsButton: {
    flexDirection: "row",
    marginVertical: 3,
    alignItems: "center",
    borderRadius: 7,
    padding: 7,
  },
  textLabel: { fontFamily: "QuickSand-Semibold", padding: 5 },
  buttonSubmit: {
    backgroundColor: "#FFbf00",
    padding: 7,
    borderRadius: 7,
    width: "50%",
    alignSelf: "center",
    marginTop: 13,
  },
  textSubmit: {
    textAlign: "center",
    fontFamily: "QuickSand-Semibold",
  },
});
