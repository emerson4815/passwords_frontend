import React from "react";

import { Colors } from "@/src/constants/theme";
import { CharacterType } from "@/src/types/types";
import { MaterialIcons } from "@expo/vector-icons";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { ButtonComponent } from "../../ButtonComponent";

type Props = {
  characters: CharacterType[];
  handleGeneratePassword: () => void;
  handleSelectChar: (char: CharacterType) => void;
  generateAnother: boolean;
};

export function CharacterSelectComponent({
  characters,
  handleSelectChar,
  handleGeneratePassword,
  generateAnother,
}: Props) {
  return (
    <View style={{ width: "100%", alignItems: "center" }}>
      {characters.map((item) => {
        const selecteds = characters.filter((item) => item.isSelected);
        const isLastSelected = selecteds.length == 1 && item.isSelected;
        return (
          <TouchableOpacity
            disabled={isLastSelected}
            onPress={() => handleSelectChar(item)}
            key={item.id}
            style={[
              styles.optionsButton,
              { backgroundColor: item.isSelected ? "#e7f5f9" : "#ffffff" },
            ]}
          >
            <MaterialIcons
              color={item.isSelected ? Colors.background : "gray"}
              size={23}
              name={
                item.isSelected
                  ? "radio-button-checked"
                  : "radio-button-unchecked"
              }
            />
            <Text
              style={[
                styles.textLabel,
                { color: item.isSelected ? Colors.background : "gray" },
              ]}
            >
              {item.label}
            </Text>
          </TouchableOpacity>
        );
      })}
      <View style={{ width: "50%", margin: 7 }}>
        <ButtonComponent
          label={generateAnother ? "Gerar Outra Senha" : "Gerar Senha"}
          onPress={handleGeneratePassword}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  optionsButton: {
    flexDirection: "row",
    marginVertical: 3,
    alignItems: "center",
    borderRadius: 7,
    padding: 7,
    width: "75%",
    alignSelf: "center",
  },
  textLabel: { fontFamily: "QuickSand-Semibold", padding: 5 },
  buttonSubmit: {
    marginTop: "13%",
    backgroundColor: "#FFbf00",
    elevation: 3,
    padding: 7,
    borderRadius: 7,
    width: "50%",
    alignSelf: "center",
  },
  textSubmit: {
    textAlign: "center",
    fontFamily: "QuickSand-Semibold",
  },
});
