import { ResponseApi } from "../types/types";

const URL_BASE = __DEV__
  ? "http://192.168.0.102:5092/v1/api"
  : process.env.EXPO_PUBLIC_API_URL;

export const fetchData = async <T>(
  url: string,
  options?: {
    method?: string;
    body?: any;
    headers?: Record<string, string>;
  },
): Promise<{ data: ResponseApi<T>; headers?: Headers }> => {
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
      return {
        data: {
          message: text || "Erro desconhecido",
          statusCode: res.status ?? 500,
        },
      };
    }

    if (!text) {
      return {
        data: {
          message: "Resposta vazia do servidor!",
          statusCode: res.status ?? 500,
        },
      };
    }

    const data: ResponseApi<T> = JSON.parse(text);
    //console.log(URL_BASE + url);
    return { data, headers: res.headers };
  } catch (error: any) {
    console.log("Error - " + error.message);
    //console.log(URL_BASE + url);
    return {
      data: {
        message: "Error trying to get data from - " + URL_BASE + url,
        statusCode: 500,
      },
    };
  }
};
