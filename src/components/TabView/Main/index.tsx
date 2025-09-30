import {
  characterslist,
  ESPECIALS,
  LOWERCASE,
  NUMERICS,
} from "@/src/constants/characters";
import { Colors } from "@/src/constants/theme";
import { CharacterType, GeneratedPassword } from "@/src/types/types";
import Slider from "@react-native-community/slider";
import React, { useState } from "react";
import { Dimensions, Text, TouchableOpacity, View } from "react-native";
import { CharacterSelectComponent } from "./CharacterSelectComponent";
import { createStyles } from "./styles";

export function Main() {
  const [characters, setCharacters] = useState<CharacterType[]>(characterslist);
  const [genedatedPassword, setGeneratedPassword] = useState<GeneratedPassword>(
    { length: 5, password: "" }
  );

  const styles = createStyles(Colors);

  const handleGeneratePassword = () => {
    let chars = "";
    let guaranteed: string[] = [];

    characters.forEach((item) => {
      if (item.isSelected) {
        switch (item.value) {
          case "lowerCase":
            chars += LOWERCASE;
            guaranteed.push(
              LOWERCASE[Math.floor(Math.random() * LOWERCASE.length)]
            );
            break;
          case "upperCase":
            chars += LOWERCASE.toUpperCase();
            guaranteed.push(
              LOWERCASE.toUpperCase()[
                Math.floor(Math.random() * LOWERCASE.length)
              ]
            );
            break;
          case "numerics":
            chars += NUMERICS;
            guaranteed.push(
              NUMERICS[Math.floor(Math.random() * NUMERICS.length)]
            );
            break;
          case "specials":
            chars += ESPECIALS;
            guaranteed.push(
              ESPECIALS[Math.floor(Math.random() * ESPECIALS.length)]
            );
            break;
          default:
            break;
        }
      }
    });

    let result: string[] = [...guaranteed];
    const remainingLength = genedatedPassword.length - result.length;

    for (let i = 0; i < remainingLength; i++) {
      const index = Math.floor(Math.random() * chars.length);
      result.push(chars[index]);
    }
    const password = result.sort(() => Math.random() - 0.5).join("");
    setGeneratedPassword((prevState) => ({ ...prevState, password: password }));
  };
  const handleSelectChar = (char: CharacterType) => {
    setCharacters((prevState) =>
      prevState.map((item) =>
        item.id === char.id ? { ...item, isSelected: !char.isSelected } : item
      )
    );
  };

  return (
    <View style={{ flex: 1, alignItems: "center" }}>
      <Text style={styles.textTitle}>Senha Gerada</Text>
      <Text style={styles.passwordContainer}>{genedatedPassword.password}</Text>
      <Text style={styles.textSize}>
        Tamanho da senha {genedatedPassword.length}
      </Text>
      <Slider
        style={{ width: Dimensions.get("screen").width * 0.7, height: 30 }}
        minimumValue={5}
        maximumValue={15}
        step={1}
        onSlidingStart={() =>
          setGeneratedPassword((prevState) => ({ ...prevState, password: "" }))
        }
        thumbTintColor="#222e49"
        minimumTrackTintColor="#222e49"
        maximumTrackTintColor="#222e49"
        value={genedatedPassword.length}
        onValueChange={(newValue) =>
          setGeneratedPassword((prevState) => ({
            ...prevState,
            length: newValue,
          }))
        }
      />

      <CharacterSelectComponent
        characters={characters}
        handleSelectChar={handleSelectChar}
        handleGeneratePassword={handleGeneratePassword}
        generateAnother={genedatedPassword.password !== ""}
      />
      <TouchableOpacity
        //onPress={handleGeneratePassword}
        style={[
          styles.buttonSubmit,
          {
            backgroundColor:
              genedatedPassword.password === "" ? "#9c9a9a" : "#FFbf00",
          },
        ]}
        disabled={genedatedPassword.password === ""}
      >
        <Text
          style={[
            styles.textSubmit,
            { color: genedatedPassword.password === "" ? "#555" : "#000" },
          ]}
        >
          Salvar Senha Gerada
        </Text>
      </TouchableOpacity>
      <TouchableOpacity style={styles.buttonSubmit}>
        <Text style={styles.textSubmit}>Digitar Senha</Text>
      </TouchableOpacity>
    </View>
  );
}
