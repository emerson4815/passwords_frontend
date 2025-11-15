import CryptoJS from "crypto-js";
import { SetStateAction } from "react";
import { ESPECIALS, LOWERCASE, NUMERICS } from "../constants/characters";
import { CharacterType, GeneratedPassword } from "../types/types";

export function encrypt(text: string, masterKey: string) {
  const ciphertext = CryptoJS.AES.encrypt(text, masterKey).toString();
  return ciphertext;
}

export function decrypt(ciphertext: string, masterKey: string) {
  const bytes = CryptoJS.AES.decrypt(ciphertext, masterKey);
  const originalText = bytes.toString(CryptoJS.enc.Utf8);
  return originalText;
}

export const generatePassword = (
  characters: CharacterType[],
  genedatedPassword: GeneratedPassword,
  setGeneratedPassword: React.Dispatch<SetStateAction<GeneratedPassword>>
) => {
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
