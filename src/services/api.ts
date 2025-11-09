import { ResponseApi } from "../types/types";

const URL_BASE = "https://passwordsbackend-production.up.railway.app/v1/api";

export const fetchData = async <T>(
  url: string,
  options?: {
    method?: string;
    body?: any;
    headers?: Record<string, string>;
    onUnauthorized?: () => void;
  }
): Promise<{ data: ResponseApi<T>; headers: Headers }> => {
  try {
    const res = await fetch(URL_BASE + url, {
      method: options?.method || "GET",
      headers: {
        "Content-Type": "application/json",
        ...(options?.headers || {}),
      },
      body: options?.body ? JSON.stringify(options.body) : undefined,
    });

    const text = await res.text();

    if (!res.ok) {
      if (res.status === 401 && options?.onUnauthorized) {
        options.onUnauthorized();
      }

      throw new Error(`HTTP ${res.status}: ${text || "Erro desconhecido"}`);
    }

    if (!text) {
      throw new Error("Resposta vazia do servidor");
    }

    const data: ResponseApi<T> = JSON.parse(text);
    console.log(URL_BASE + url);
    console.log(JSON.stringify(data, null, 2));
    return { data, headers: res.headers };
  } catch (error: any) {
    console.log("Error - " + error.message);
    console.log(URL_BASE + url);
    throw new Error("Error trying to get data from - " + URL_BASE + url);
  }
};
