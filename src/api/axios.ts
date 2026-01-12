import axios from "axios";

import { useAuthStore } from "@/store/auth.store";
import { useMenuStore } from "@/store/menu.store";
import { buildAuthHeader } from "@/api/auth";

export const apiClient = axios.create({
  baseURL: "http://localhost:8080"
});

apiClient.interceptors.request.use((config) => {
  const token = useAuthStore.getState().token;
  if (token) {
    config.headers = config.headers ?? {};
    config.headers.Authorization = buildAuthHeader(token);
  }
  return config;
});

apiClient.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error?.response?.status === 401) {
      useAuthStore.getState().logout();
      useMenuStore.getState().clearMenu();
      if (window.location.pathname !== "/login") {
        window.location.href = "/login";
      }
    }
    return Promise.reject(error);
  }
);
