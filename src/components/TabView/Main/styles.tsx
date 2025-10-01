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
    alignItems: "center",
    justifyContent: "center",
    flexDirection: "row",
    width: "75%",
    borderRadius: 7,
    marginVertical: 17,
  },
  textPassword: {
    width: "90%",
    padding: 13,
    color: "white",
    textAlign: "center",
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
