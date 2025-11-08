import CryptoJS from "crypto-js";

export function encryptPassword(password: string, masterKey: string): string {
  const key = CryptoJS.SHA256(masterKey).toString(CryptoJS.enc.Hex);

  const encrypted = CryptoJS.AES.encrypt(password, key).toString();

  return encrypted;
}

export function decryptPassword(encrypted: string, masterKey: string): string {
  const key = CryptoJS.SHA256(masterKey).toString(CryptoJS.enc.Hex);
  const bytes = CryptoJS.AES.decrypt(encrypted, key);
  return bytes.toString(CryptoJS.enc.Utf8);
}
