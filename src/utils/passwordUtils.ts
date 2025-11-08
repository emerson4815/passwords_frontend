import 'expo-crypto';

export async function encrypt(text: string, masterKey: string) {
  const encoder = new TextEncoder();
  const data = encoder.encode(text);
  const keyData = encoder.encode(masterKey);

  const key = await crypto.subtle.importKey(
    "raw",
    keyData,
    { name: "AES-GCM" },
    false,
    ["encrypt", "decrypt"]
  );

  const iv = crypto.getRandomValues(new Uint8Array(12));

  const encrypted = await crypto.subtle.encrypt(
    { name: "AES-GCM", iv },
    key,
    data
  );

  return `${btoa(String.fromCharCode(...iv))}:${btoa(String.fromCharCode(...new Uint8Array(encrypted)))}`;
}

export async function decrypt(cipherText: string, masterKey: string) {
  const [ivBase64, dataBase64] = cipherText.split(":");

  const iv = Uint8Array.from(atob(ivBase64), c => c.charCodeAt(0));
  const encryptedData = Uint8Array.from(atob(dataBase64), c => c.charCodeAt(0));

  const keyData = new TextEncoder().encode(masterKey);
  const key = await crypto.subtle.importKey(
    "raw",
    keyData,
    { name: "AES-GCM" },
    false,
    ["encrypt", "decrypt"]
  );

  const decrypted = await crypto.subtle.decrypt(
    { name: "AES-GCM", iv },
    key,
    encryptedData
  );

  return new TextDecoder().decode(decrypted);
}


