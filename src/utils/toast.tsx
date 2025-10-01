// CustomToast.tsx
import { MaterialCommunityIcons } from "@expo/vector-icons";
import React from "react";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";
const CustomToast = ({ text1, text2, hide }: any) => {
  return (
    <View style={styles.customToast}>
      <MaterialCommunityIcons name="star" size={24} color="#FFD700" />
      <View style={styles.textContainer}>
        <Text style={styles.title}>{text1}</Text>
        {text2 && <Text style={styles.message}>{text2}</Text>}
      </View>
      <TouchableOpacity onPress={hide}>
        <MaterialCommunityIcons name="close" size={20} color="#fff" />
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  customToast: {
    width: "90%",
    backgroundColor: "#673AB7",
    borderRadius: 10,
    padding: 16,
    flexDirection: "row",
    alignItems: "center",
    elevation: 5,
  },
  textContainer: { flex: 1, marginLeft: 12 },
  title: { color: "#fff", fontWeight: "bold", fontSize: 16 },
  message: { color: "#fff", fontSize: 14, marginTop: 4 },
});

export default CustomToast;
