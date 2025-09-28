import React from 'react';

import { CharacterType } from "@/src/types/types";
import { MaterialIcons } from "@expo/vector-icons";
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';

type Props = {
    characters: CharacterType[];
    handleGeneratePassword: () => void;
    handleSelectChar: (char: CharacterType) => void
}


export function CharacterSelectComponent({ characters, handleSelectChar, handleGeneratePassword }: Props) {


    return (
        <View style={{ width: "95%", }}>
            {characters.map((item) => {
                const selecteds = characters.filter((item) => item.isSelected);
                const isLastSelected = selecteds.length == 1 && item.isSelected
                return (
                    <TouchableOpacity
                        disabled={isLastSelected}
                        onPress={() => handleSelectChar(item)}
                        key={item.id}
                        style={[styles.optionsButton, { backgroundColor: item.isSelected ? "#e7f5f9" : "#ffffff" }]}>
                        <MaterialIcons
                            color={item.isSelected ? "#52e8fcff" : "#64748b"}
                            size={23}
                            name={item.isSelected ? 'radio-button-checked' : 'radio-button-unchecked'} />
                        <Text style={[styles.textLabel, { color: item.isSelected ? undefined : "gray" }]}>{item.label}</Text>
                    </TouchableOpacity>
                )
            })}
            <TouchableOpacity
                onPress={handleGeneratePassword}
                style={styles.buttonSubmit}>
                <Text style={styles.textSubmit}>Gerar Senha</Text>
            </TouchableOpacity>
        </View>
    );
}

const styles = StyleSheet.create({
    optionsButton: {
        flexDirection: "row",
        marginVertical: 3,
        alignItems: 'center',
        borderRadius: 7,
        padding: 7
    },
    textLabel: { fontFamily: "QuickSand-Semibold", padding: 5 },
    buttonSubmit: {
        backgroundColor: "#FFbf00",
        padding: 7,
        borderRadius: 7,
        width: "50%",
        alignSelf: "center"
    },
    textSubmit: {
        textAlign: "center",
        fontFamily: "QuickSand-Semibold"
    }
})