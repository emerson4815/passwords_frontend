import { CharacterType } from "../types/types"

export const LOWERCASE = "qwertyuiopasdfghjklzxcvbnmqwertyuiopasdfghjklzxcvbnm"
export const ESPECIALS = "!@#$%&*_-+=Ç?/!@#$%&*_-+=Ç?/"
export const NUMERICS = "01234567890123456789"


export const characterslist: CharacterType[] = [
    {
        id: 2,
        label: "Minúsculas",
        value: "lowerCase",
        isSelected: true
    },
    {
        id: 1,
        label: "Maiúsculas",
        value: "upperCase",
        isSelected: false
    },
    {
        id: 3,
        label: "Numéricos",
        value: "numerics",
        isSelected: false
    },
    {
        id: 4,
        label: "Especiais",
        value: "specials",
        isSelected: false
    }
]