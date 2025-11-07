import { useUserContext } from "@/src/context/useUserContext";
import { useRouter } from "expo-router";

export const useLogout = () => {
    const { setToken, setMasterKey } = useUserContext();
    const router = useRouter();

    return () => {
        setMasterKey("");
        setToken("");
        router.replace("/")
    }
}