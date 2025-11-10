import { useLogout } from "@/hooks/useLogout";
import {
  characterslist,
  ESPECIALS,
  LOWERCASE,
  NUMERICS,
} from "@/src/constants/characters";
import { Colors } from "@/src/constants/theme";
import { CharacterType, GeneratedPassword, ModalRef } from "@/src/types/types";
import { copyToClipboard } from "@/src/utils/copyToClipboard";
import { Entypo, Feather, MaterialIcons } from "@expo/vector-icons";
import Slider from "@react-native-community/slider";
import React, { useEffect, useRef, useState } from "react";
import {
  Animated,
  Dimensions,
  Easing,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { ButtonComponent } from "../../ButtonComponent";
import { Logo } from "../../Logo";
import { ModalMasterKey } from "../../Modals/ModalMasterKey";
import { ModalSavePassword } from "../../Modals/ModalSavePassword";
import { CharacterSelectComponent } from "./CharacterSelectComponent";
import { styles } from "./styles";

export function Main() {
  const [characters, setCharacters] = useState<CharacterType[]>(characterslist);
  const [genedatedPassword, setGeneratedPassword] = useState<GeneratedPassword>(
    { length: 10, password: "" }
  );
  const [menuVisible, setMenuVisible] = useState(false);

  const modalRef = useRef<ModalRef>(null);
  const modalMasterKeyRef = useRef<ModalRef>(null);
  const slideAnim = useRef(new Animated.Value(0)).current;

  const logout = useLogout();
  useEffect(() => {
    //modalMasterKeyRef.current?.open();
    setGeneratedPassword({ length: 10, password: "" });
  }, []);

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

  useEffect(() => {
    Animated.timing(slideAnim, {
      toValue: menuVisible ? 1 : 0,
      duration: 250,
      easing: Easing.inOut(Easing.ease),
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

  return (
    <View
      style={{
        marginTop: 15,
      }}
    >
      <View style={{ marginLeft: 13 }}>
        <TouchableOpacity
          onPress={() => setMenuVisible(!menuVisible)}
          style={{
            flexDirection: "row",
            alignItems: "center",
            gap: 7,
            margin: 3,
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
        </TouchableOpacity>
        <Animated.View
          style={{
            marginTop: 7,
            marginLeft: 17,
            opacity,
            transform: [{ translateY }],
            display: menuVisible ? "flex" : "none",
          }}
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
            justifyContent: "flex-end",
            alignItems: "center",
          }}
        >
          <Logo />
          <Text style={styles.textTitle}>Senha Gerada</Text>

          <TouchableOpacity
            style={styles.passwordContainer}
            onPress={
              genedatedPassword.password != ""
                ? () => copyToClipboard(genedatedPassword.password)
                : undefined
            }
          >
            <Text
              style={[
                styles.textPassword,
                {
                  color: genedatedPassword.password != "" ? undefined : "grey",
                },
              ]}
            >
              {genedatedPassword.password != ""
                ? genedatedPassword.password
                : "Clique em Gerar Senha"}
            </Text>
            {genedatedPassword.password !== "" && (
              <MaterialIcons
                style={{ width: "10%" }}
                name={"content-copy"}
                color={"#000"}
                size={24}
              />
            )}
          </TouchableOpacity>
        </View>
        <View
          style={{
            // flex: 0.2,
            // backgroundColor: "purple",
            width: "100%",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <Text style={styles.textSize}>
            Tamanho da senha {genedatedPassword.length}
          </Text>
          <Slider
            style={{
              width: Dimensions.get("screen").width * 0.7,
              height: 30,
              marginBottom: 13,
            }}
            minimumValue={5}
            maximumValue={15}
            step={1}
            onSlidingStart={() =>
              setGeneratedPassword((prevState) => ({
                ...prevState,
                password: "",
              }))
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
        </View>
        <View
          style={{
            // flex: 0.5,
            // backgroundColor: "pink",
            justifyContent: "flex-start",
            width: "100%",
            alignItems: "center",
          }}
        >
          <CharacterSelectComponent
            characters={characters}
            handleSelectChar={handleSelectChar}
            handleGeneratePassword={handleGeneratePassword}
            generateAnother={genedatedPassword.password !== ""}
          />
          <View style={{ width: "50%", gap: 7 }}>
            <ButtonComponent
              label="Adicionar Senha"
              onPress={() => modalRef.current?.open()}
            />
          </View>
          <ModalSavePassword
            ref={modalRef}
            password={genedatedPassword.password}
          />
          <ModalMasterKey ref={modalMasterKeyRef} />
        </View>
      </Animated.View>
    </View>
  );
}
