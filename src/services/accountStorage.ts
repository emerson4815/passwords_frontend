import uuid from "react-native-uuid";
import { Account } from "../types/types";
import { storage } from "./storage";

class AccountStorage {
  private key = "accounts";

  getAll(): Account[] {
    console.log(3333);
    return storage.get<Account[]>(this.key) ?? [];
  }

  add(account: string, password: string) {
    const accounts = this.getAll();
    const newAccount: Account = { id: uuid.v4(), account, password };
    storage.set(this.key, [...accounts, newAccount]);
  }

  remove(id: string) {
    const accounts = this.getAll().filter((a) => a.id !== id);
    storage.set(this.key, accounts);
  }

  update(id: string, newAccount: string, newPassword: string) {
    const accounts = this.getAll().map((a) =>
      a.id === id ? { ...a, account: newAccount, password: newPassword } : a
    );
    storage.set(this.key, accounts);
  }
}

export const accountStorage = new AccountStorage();
