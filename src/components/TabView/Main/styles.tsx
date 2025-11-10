import { Colors } from "@/src/constants/theme";
import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({
  textTitle: {
    fontFamily: "QuickSand-Bold",
    color: Colors.background,
    marginVertical: 5,

    width: "100%",
    textAlign: "center",
  },
  passwordContainer: {
    backgroundColor: "#fff",
    alignItems: "center",
    justifyContent: "center",
    flexDirection: "row",
    width: "75%",
    borderRadius: 7,
    marginBottom: 17,
  },
  textPassword: {
    width: "90%",
    padding: 13,
    //color: "white",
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
    elevation: 3,
  },
  textSubmit: {
    textAlign: "center",
    fontFamily: "QuickSand-Semibold",
  },
  iconButton: {
    padding: 5,
    borderColor: Colors.subTitle,
    borderRadius: 7,
    flexDirection: "row",
    gap: 3,
  },
  textMenu: {
    fontFamily: "QuickSand-Semibold",
    color: "#555",
  },
});
