import AsyncStorage from '@react-native-async-storage/async-storage';
import {
  createContext,
  Dispatch,
  ReactNode,
  SetStateAction,
  useContext,
  useEffect,
  useState,
} from "react";
import { decrypt, encrypt } from '../utils/passwordUtils';

type UserLogin = {
  email: string;
  password: string;
}

const MASTER_KEY = "J7r$9vKq2!xB8m23Tp1#T4zW6uP0sQ1eR3yF&"

interface UserContextType {
  masterKey: string;
  setMasterKey: Dispatch<SetStateAction<string>>;
  token: string;
  setToken: Dispatch<SetStateAction<string>>;
  userLogin: UserLogin;
  setUserLogin: Dispatch<SetStateAction<UserLogin>>;

}

const UserContext = createContext<UserContextType | undefined>(
  undefined
);

export const useUserContext = (): UserContextType => {
  const context = useContext(UserContext);
  if (!context)
    throw new Error("useUserContext must be used in a MasterKeyProvider");
  return context;
};

interface UserProviderProps {
  children: ReactNode;
}

export const UserProvider: React.FC<UserProviderProps> = ({
  children,
}) => {
  const [masterKey, setMasterKey] = useState("");
  const [token, setToken] = useState("");
  const [userLogin, setUserLogin] = useState<UserLogin>({ email: "", password: "" })


  useEffect(() => {

    const loadUserLogin = async () => {
      try {
        if (!userLogin.password || userLogin.password.trim() === "") {
          return;
        }
        const storedUserLogin = await AsyncStorage.getItem("userLogin");
        if (storedUserLogin !== null) {
          const parsed: UserLogin = JSON.parse(storedUserLogin);
          const decryptedPassword = decrypt(parsed.password, MASTER_KEY);
          setUserLogin({ email: parsed.email, password: decryptedPassword })
        }
      } catch (error: any) {
        console.error("Erro ao carregar senha salva.", error);
      }
    }
    loadUserLogin();
  }, [])

  useEffect(() => {
    const saveAsyncUserLogin = async () => {
      try {
        if (!userLogin.password || userLogin.password.trim() === "") {
          return;
        }

        const encryptedPassword = encrypt(userLogin.password, MASTER_KEY);
        await AsyncStorage.setItem("userLogin", JSON.stringify({ email: userLogin.email, password: encryptedPassword }));
      } catch (error: any) {
        console.error("Erro ao salvar senha no dispositivo.", error);
      }
    }
    saveAsyncUserLogin();
  }, [userLogin])



  return (
    <UserContext.Provider value={{ masterKey, setMasterKey, token, setToken, userLogin, setUserLogin }}>
      {children}
    </UserContext.Provider>
  );
};
