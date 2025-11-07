import {
  createContext,
  Dispatch,
  ReactNode,
  SetStateAction,
  useContext,
  useState,
} from "react";

interface MasterKeyContextType {
  masterKey: string;
  setMasterKey: Dispatch<SetStateAction<string>>;
}

const MasterKeyContext = createContext<MasterKeyContextType | undefined>(
  undefined
);

export const useMasterKeyContext = (): MasterKeyContextType => {
  const context = useContext(MasterKeyContext);
  if (!context)
    throw new Error("useMasterKeyContext must be used in a MasterKeyProvider");
  return context;
};

interface MasterKeyProviderProps {
  children: ReactNode;
}

export const MasterKeyProvider: React.FC<MasterKeyProviderProps> = ({
  children,
}) => {
  const [masterKey, setMasterKey] = useState("");
  return (
    <MasterKeyContext.Provider value={{ masterKey, setMasterKey }}>
      {children}
    </MasterKeyContext.Provider>
  );
};
