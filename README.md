# 📱 Passwords App — React Native

![React Native](https://img.shields.io/badge/React%20Native-Expo-blue)
![TypeScript](https://img.shields.io/badge/TypeScript-5.0+-blueviolet)
![Platform-Android](https://img.shields.io/badge/Platform-Android-green)

---

## 📌 Sobre o Projeto

Este é o aplicativo **mobile** que consome o backend em .NET para gerenciamento de senhas.  
Ele faz parte de um sistema **zero-knowledge**, onde a senha-mestra do usuário é usada para criptografar os dados **antes** de serem enviados ao servidor.

O app permite:

- ✔ Criar conta
- ✔ Login via JWT
- ✔ Informar senha-mestra
- ✔ Criar, editar e visualizar senhas criptografadas
- ✔ Comunicação direta com a API desenvolvida por mim

---

## 🖥 Backend do Projeto

O app utiliza esta API:

🔗 **Passwords Backend (.NET)**  
https://github.com/Emerson2342/passwords_backend

---

## 🖼 Screenshots

As imagens estão na pasta `/assets/screenshots`.

Exemplo de visualização:

<img src="./assets/screenshots/login.jpeg" width="200" height="auto" /> <img src="./assets/screenshots/home.jpeg" width="200" height="auto" /> <img src="./assets/screenshots/createPassword.jpeg" width="200" height="auto" /> <img src="./assets/screenshots/passwordsList.jpeg" width="200" height="auto" /> <img src="./assets/screenshots/update.jpeg" width="200" height="auto" />

---

## 🚀 Instalação, Build e Teste Android (Expo Prebuild)

```bash
# 1. Clone o repositório
git clone https://github.com/Emerson2342/passwords.git

# 2. Entre na pasta
cd passwords

# 3. Instale as dependências
npm install
# ou
yarn

# 4. Gere os arquivos nativos com o prebuild
npx expo prebuild

# 5. Entre na pasta Android
cd android

# 6. Gere o APK de debug
# Windows
gradlew.bat assembleDebug
# Linux / macOS
./gradlew assembleDebug

# 7. O APK gerado estará em
# android/app/build/outputs/apk/debug/app-debug.apk

# 8. Instale no emulador ou dispositivo físico
# Exemplo para Android Emulator
adb install -r app/build/outputs/apk/debug/app-debug.apk


# 4. Inicie o projeto
npx expo start
```
