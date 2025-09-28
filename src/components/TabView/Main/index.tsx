import { characterslist, ESPECIALS, LOWERCASE, NUMERICS } from "@/src/constants/characters";
import { CharacterType, GeneratedPassword } from "@/src/types/types";
import React, { useState } from "react";
import { Text, View } from "react-native";
import { CharacterSelectComponent } from "./CharacterSelectComponent";


export function Main() {
  const [characters, setCharacters] = useState<CharacterType[]>(characterslist);
  const [genedatedPassword, setGeneratedPassword] = useState<GeneratedPassword>({ length: 5, password: "" });

  const handleGeneratePassword = () => {
    let chars = "";
    let guaranteed: string[] = [];

    characters.forEach(item => {
      if (item.isSelected) {
        switch (item.value) {

          case "lowerCase":
            chars += LOWERCASE;
            guaranteed.push(LOWERCASE[Math.floor(Math.random() * LOWERCASE.length)])
            break;
          case "upperCase":
            chars += LOWERCASE.toUpperCase();
            guaranteed.push(LOWERCASE.toUpperCase()[Math.floor(Math.random() * LOWERCASE.length)])
            break;
          case "numerics":
            chars += NUMERICS;
            guaranteed.push(NUMERICS[Math.floor(Math.random() * NUMERICS.length)])
            break;
          case "specials":
            chars += ESPECIALS;
            guaranteed.push(ESPECIALS[Math.floor(Math.random() * ESPECIALS.length)])
            break;
          default:
            break;
        }
      }
    })


    let result: string[] = [...guaranteed];
    const remainingLength = genedatedPassword.length - result.length

    for (let i = 0; i < remainingLength; i++) {
      const index = Math.floor(Math.random() * chars.length)
      result.push(chars[index])
    }
    const password = result.sort(() => Math.random() - 0.5).join("");
    setGeneratedPassword((prevState) => ({ ...prevState, password: password }))
  }
  const handleSelectChar = (char: CharacterType) => {
    setCharacters(prevState =>
      prevState.map(item => item.id === char.id ? { ...item, isSelected: !char.isSelected } : item))
  }

  return (
    <View style={{ flex: 1, alignItems: "center", }}>

      {genedatedPassword.password != "" && <>
        <Text>Senha Gerada</Text>
        <Text>{genedatedPassword.password}</Text>
      </>}


      <CharacterSelectComponent
        characters={characters}
        handleSelectChar={handleSelectChar}
        handleGeneratePassword={handleGeneratePassword} />
    </View>
  );
}
