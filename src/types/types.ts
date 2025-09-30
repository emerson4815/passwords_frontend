export interface Color {
  text: string;
  background: string;
  subTitle: string;
  tint: string;
  icon: string;
  tabIconDefault: string;
  tabIconSelected: string;
}

export interface CharacterType {
  id: number;
  label: string;
  value: string;
  isSelected: boolean;
}

export interface GeneratedPassword {
  length: number;
  password: string;
}

export interface ModalRef {
  open: () => void;
  close: () => void;
}
