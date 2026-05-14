import axios from "axios";
import type { AxiosRequestConfig } from "axios";

const BASE_URL = "http://localhost:5088/api";

type ServiceName = "auth" | "song" | "playlist" | "user" | "player";

const SERVICES: Record<ServiceName, string> = {
  auth: `${BASE_URL}/Auth`,
  song: `${BASE_URL}/Song`,
  playlist: `${BASE_URL}/Playlist`,
  user: `${BASE_URL}/User`,
  player: `${BASE_URL}/Player`,
};

interface ApiOptions {
  method?: "GET" | "POST" | "PUT" | "DELETE";
  body?: any;
  params?: Record<string, any>;
  headers?: Record<string, string>;
}

export async function apiRequest<T = any>(
  service: ServiceName,
  endpoint: string,
  options: ApiOptions = {},
): Promise<T> {
  const url = `${SERVICES[service]}${endpoint}`;

  try {
    const config: AxiosRequestConfig = {
      url,
      method: options.method || "GET",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${localStorage.getItem("token") || ""}`,
        ...(options.headers || {}),
      },
      data: options.body,
      params: options.params,
    };

    const response = await axios(config);
    return response.data;
  } catch (err: any) {
    console.error("API Error:", err.response || err.message);

    if (err.response && err.response.status === 401) {
      localStorage.removeItem("token");
      localStorage.removeItem("user");

      if (window.location.pathname !== "/login") {
        window.location.href = "/login";
      }
    }

    const errors = err.response?.data?.errors as
      | Record<string, string[]>
      | undefined;

    throw {
      status_code: err.response?.status || 500,
      message:
        err.response?.data?.message ||
        err.response?.data?.title ||
        errors?.[Object.keys(errors)[0]]?.[0] ||
        err.message ||
        "Something went wrong",
      data: err.response?.data || null,
    };
  }
}
