export interface Color {
  light: Pallet;
  dark: Pallet;
}
export interface Pallet {
  text: string;
  background: string;
  tint: string;
  icon: string;
  tabIconDefault: string;
  tabIconSelected: string;
}
