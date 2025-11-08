import CryptoJS from "crypto-js";

export function encrypt(text: string, masterKey: string) {
  const ciphertext = CryptoJS.AES.encrypt(text, masterKey).toString();
  return ciphertext;
}

export function decrypt(ciphertext: string, masterKey: string) {
  const bytes = CryptoJS.AES.decrypt(ciphertext, masterKey);
  const originalText = bytes.toString(CryptoJS.enc.Utf8);
  return originalText;
}
