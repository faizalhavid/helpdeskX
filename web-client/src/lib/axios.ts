import axios, { AxiosRequestConfig } from "axios";
import { useAuthStore } from "./stores/auth-store";
import { LOGIN_PATH, clearSessionCookie } from "./session";

export const rawApi = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_URL || "",
  timeout: 10000,
  headers: { "Content-Type": "application/json" },
});

rawApi.interceptors.request.use(
  (config) => {
    if (typeof window !== "undefined") {
      const token = useAuthStore.getState().access_token;
      if (token) {
        config.headers.Authorization = `Bearer ${token}`;
      }
    }
    return config;
  },
  (error) => Promise.reject(error),
);

rawApi.interceptors.response.use(
  (response) => {
    const body = response.data;
    if (body && typeof body === "object" && "success" in body && "data" in body) {
      return body.data;
    }
    return body;
  },
  (error) => {
    const status = error.response?.status;
    const isLoginRequest = String(error.config?.url ?? "").includes("/auth/login");

    if (status === 401 && !isLoginRequest && typeof window !== "undefined") {
      useAuthStore.getState().logout();
      clearSessionCookie();
      if (!window.location.pathname.startsWith("/auth")) {
        const next = encodeURIComponent(window.location.pathname + window.location.search);
        // Hard navigation on purpose: we're outside React and want all client state reset.
        // eslint-disable-next-line @next/next/no-location-assign-relative-destination
        window.location.href = `${LOGIN_PATH}?next=${next}&reason=expired`;
      }
    }

    const customMessage =
      error.response?.data?.message ||
      (status === 401 && isLoginRequest ? "Invalid email or password." : null) ||
      (error.code === "ECONNABORTED" ? "The server took too long to respond. Try again." : null) ||
      (!error.response ? "Unable to reach the server. Check your connection." : null) ||
      error.message ||
      "Something went wrong";

    if (process.env.NODE_ENV !== "production") console.error("API Error:", error);
    return Promise.reject(new Error(customMessage));
  },
);

export const api = {
  get: <T>(url: string, config?: AxiosRequestConfig) =>
    rawApi.get<unknown, T>(url, config),
  post: <T>(url: string, data?: unknown, config?: AxiosRequestConfig) =>
    rawApi.post<unknown, T>(url, data, config),
  put: <T>(url: string, data?: unknown, config?: AxiosRequestConfig) =>
    rawApi.put<unknown, T>(url, data, config),
  patch: <T>(url: string, data?: unknown, config?: AxiosRequestConfig) =>
    rawApi.patch<unknown, T>(url, data, config),
  delete: <T>(url: string, config?: AxiosRequestConfig) =>
    rawApi.delete<unknown, T>(url, config),
};