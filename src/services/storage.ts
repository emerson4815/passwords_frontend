import { MMKV } from "react-native-mmkv";
import { IStorage } from "../types/types";

const mmkvStorage = new MMKV();

class Storage implements IStorage {
  set<T>(key: string, value: T): void {
    if (value === undefined || value === null) return;
    mmkvStorage.set(key, JSON.stringify(value));
  }
  get<T>(key: string): T | null {
    const json = mmkvStorage.getString(key);
    return json ? JSON.parse(json) : null;
  }
  remove(key: string): void {
    mmkvStorage.delete(key);
  }
}

export const storage = new Storage();
