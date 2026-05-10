import { useLogout } from "@/hooks/useLogout";
import { characterslist } from "@/src/constants/characters";
import { Colors } from "@/src/constants/theme";
import { CharacterType, GeneratedPassword, ModalRef } from "@/src/types/types";
import { generatePassword } from "@/src/utils/passwordUtils";
import { Entypo, Feather } from "@expo/vector-icons";
import React, { useEffect, useRef, useState } from "react";
import {
  Animated,
  Pressable,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { ButtonComponent } from "../../ButtonComponent";
import { Logo } from "../../Logo";
import { ModalMasterKey } from "../../Modals/ModalMasterKey";
import { ModalPassword } from "../../Modals/ModalSavePassword";
import { SliderComponent } from "../../Slider";
import { CharacterSelectComponent } from "./CharacterSelectComponent";
import { PasswordGeneratedComponent } from "./PasswordGeneratedComponent";
import { styles } from "./styles";

export function Main() {
  const [characters, setCharacters] = useState<CharacterType[]>(characterslist);
  const [genedatedPassword, setGeneratedPassword] = useState<GeneratedPassword>(
    { length: 10, password: "" },
  );
  const [menuVisible, setMenuVisible] = useState(false);

  const modalRef = useRef<ModalRef>(null);
  const modalMasterKeyRef = useRef<ModalRef>(null);
  const slideAnim = useRef(new Animated.Value(0)).current;

  const logout = useLogout();
  useEffect(() => {
    modalMasterKeyRef.current?.open();
    setGeneratedPassword({ length: 10, password: "" });
  }, []);

  useEffect(() => {
    Animated.timing(slideAnim, {
      toValue: menuVisible ? 1 : 0,
      duration: 150,
      useNativeDriver: true,
    }).start();
  }, [menuVisible]);

  const translateY = slideAnim.interpolate({
    inputRange: [0, 1],
    outputRange: [-10, 0],
  });

  const opacity = slideAnim.interpolate({
    inputRange: [0, 1],
    outputRange: [0, 1],
  });

  const handleSelectChar = (char: CharacterType) => {
    setCharacters((prevState) =>
      prevState.map((item) =>
        item.id === char.id ? { ...item, isSelected: !char.isSelected } : item,
      ),
    );
  };

  return (
    <>
      <View style={{ justifyContent: "center" }}>
        <Pressable
          onPress={() => setMenuVisible(!menuVisible)}
          style={{
            flexDirection: "row",
            alignItems: "center",
            gap: 7,
            margin: 7,
          }}
        >
          <Feather
            name={menuVisible ? "x" : "menu"}
            size={23}
            color={Colors.background}
          />
          <Text
            style={{
              fontFamily: "QuickSand-Semibold",
              fontSize: 17,
              display: menuVisible ? "flex" : "none",
            }}
          >
            Menu
          </Text>
        </Pressable>
        <Animated.View
          style={{
            marginLeft: 17,
            opacity,
            transform: [{ translateY }],
            display: menuVisible ? "flex" : "none",
          }}
          pointerEvents={menuVisible ? "auto" : "none"}
        >
          <TouchableOpacity
            onPress={() => modalMasterKeyRef.current?.open()}
            style={styles.iconButton}
          >
            <Entypo name="key" size={17} color={Colors.background} />

            <Text style={styles.textMenu}>Gerenciar Senha Mestre</Text>
          </TouchableOpacity>
          <TouchableOpacity onPress={logout} style={styles.iconButton}>
            <Entypo name="log-out" size={17} color={Colors.background} />
            <Text style={styles.textMenu}>Sair</Text>
          </TouchableOpacity>
        </Animated.View>
      </View>
      <Animated.View style={{ transform: [{ translateY }] }}>
        <View
          style={{
            width: "100%",
            alignItems: "center",
          }}
        >
          <Logo />
          <Text style={styles.textTitle}>Senha Gerada</Text>

          <PasswordGeneratedComponent genedatedPassword={genedatedPassword} />
        </View>
        <SliderComponent
          genedatedPassword={genedatedPassword}
          setGeneratedPassword={setGeneratedPassword}
        />
        <View
          style={{
            justifyContent: "flex-start",
            width: "100%",
            alignItems: "center",
          }}
        >
          <CharacterSelectComponent
            characters={characters}
            handleSelectChar={handleSelectChar}
            handleGeneratePassword={() =>
              generatePassword(
                characters,
                genedatedPassword,
                setGeneratedPassword,
              )
            }
            generateAnother={genedatedPassword.password !== ""}
          />
          <View style={{ width: "50%", gap: 7 }}>
            <ButtonComponent
              label="Adicionar Senha"
              onPress={() => modalRef.current?.open()}
            />
          </View>
        </View>
      </Animated.View>
      <ModalPassword
        ref={modalRef}
        password={genedatedPassword.password}
        isUpdating={false}
      />
      <ModalMasterKey
        ref={modalMasterKeyRef}
        onClose={() => setMenuVisible(false)}
      />
    </>
  );
}
