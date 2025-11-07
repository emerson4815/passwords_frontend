import {
  createContext,
  Dispatch,
  ReactNode,
  SetStateAction,
  useContext,
  useState,
} from "react";

interface UserContextType {
  masterKey: string;
  setMasterKey: Dispatch<SetStateAction<string>>;
  token: string;
  setToken: Dispatch<SetStateAction<string>>;
}

const MasterKeyContext = createContext<UserContextType | undefined>(
  undefined
);

export const useUserContext = (): UserContextType => {
  const context = useContext(MasterKeyContext);
  if (!context)
    throw new Error("useUserContext must be used in a MasterKeyProvider");
  return context;
};

interface UserProviderProps {
  children: ReactNode;
}

export const MasterKeyProvider: React.FC<UserProviderProps> = ({
  children,
}) => {
  const [masterKey, setMasterKey] = useState("");
  const [token, setToken] = useState("");
  return (
    <MasterKeyContext.Provider value={{ masterKey, setMasterKey, token, setToken }}>
      {children}
    </MasterKeyContext.Provider>
  );
};
