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

export interface IStorage {
  set<T>(key: string, value: T): void;
  get<T>(key: string): T | null;
  remove(key: string): void;
}

export interface Account {
  id: string;
  accountName: string;
  passwordHash: string;
  isOntrash: boolean;
}

export interface ResponseApi<T> {
  statusCode: number;
  message: string;
  data: T;
}

export interface Pagination {
  totalItems: number;
  pageNumber: number;
  pageSize: number;
  totalPages: number;
}
