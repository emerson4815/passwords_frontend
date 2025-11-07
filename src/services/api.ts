import { ResponseApi } from "../types/types";

const URL_BASE = process.env.EXPO_PUBLIC_API_URL;

export const fetchData = async <T>(
  url: string,
  options?: {
    method?: string;
    body?: any;
    headers?: Record<string, string>;
  }
): Promise<T> => {
  try {
    const res = await fetch(URL_BASE + url, {
      method: options?.method || "GET",
      headers: {
        "Content-Type": "application/json",
        ...(options?.headers || {}),
      },
      body: options?.body ? JSON.stringify(options.body) : undefined,
    });
    const data: ResponseApi<T> = await res.json();
    return data.data;
  } catch (error: any) {
    console.log("Error - " + error.message);
    throw new Error("Error trying to get data from - " + URL_BASE + url);
  }
};
