import uuid from "react-native-uuid";
import { Account } from "../types/types";
import { storage } from "./storage";

class AccountStorage {
  private key = "accounts";

  getAll(): Account[] {
    return storage.get<Account[]>(this.key) ?? [];
  }

  add(account: string, password: string) {
    const accounts = this.getAll();
    const newAccount: Account = {
      id: uuid.v4(),
      account,
      password,
      isOntrash: false,
    };
    storage.set(this.key, [...accounts, newAccount]);
  }

  remove(id: string) {
    const accounts = this.getAll().filter((a) => a.id !== id);
    storage.set(this.key, accounts);
  }

  sendToTrash(id: string) {
    const accounts = this.getAll().map((a) =>
      a.id === id ? { ...a, isOntrash: true } : a
    );
    storage.set(this.key, accounts);
  }
  restore(id: string) {
    const accounts = this.getAll().map((a) =>
      a.id === id ? { ...a, isOntrash: false } : a
    );
    storage.set(this.key, accounts);
  }
}

export const accountStorage = new AccountStorage();
