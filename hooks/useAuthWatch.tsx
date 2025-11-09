import { useUserContext } from "@/src/context/useUserContext";
import toast from "@/src/utils/toast";
import { jwtDecode } from "jwt-decode";
import { useEffect } from "react";
import { useLogout } from "./useLogout";

function isTokenExpired(token: string) {
  try {
    const decoded: any = jwtDecode(token);
    if (!decoded.exp) return true;
    const now = Date.now() / 1000;
    return decoded.exp < now;
  } catch {
    return true;
  }
}

export function useAuthWatcher() {
  const { token } = useUserContext();
  const logout = useLogout();

  useEffect(() => {
    if (token === "") return;

    if (isTokenExpired(token)) {
      toast("info", "Sessão Expirada!");
      logout();
      return;
    }

    const interval = setInterval(() => {
      if (isTokenExpired(token)) {
        toast("info", "Sessão Expirada!");
        logout();
      }
    }, 10000);

    return () => clearInterval(interval);
  }, [token]);
}
