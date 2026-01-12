import { create } from "zustand";

import { buildBasicToken } from "@/api/auth";
import {
  clearSessionAuth,
  loadSessionAuth,
  saveSessionAuth
} from "@/utils/storage";

export type AuthState = {
  username: string | null;
  token: string | null;
  login: (username: string, password: string) => void;
  logout: () => void;
};

const session = loadSessionAuth();

export const useAuthStore = create<AuthState>((set) => ({
  username: session?.username ?? null,
  token: session?.token ?? null,
  login: (username, password) => {
    const token = buildBasicToken(username, password);

    // Basic Auth + sessionStorage é aceitável apenas para demo local.
    // Em produção, use tokens de acesso (JWT) + refresh tokens em armazenamento seguro.
    saveSessionAuth({ username, token });
    set({ username, token });
  },
  logout: () => {
    clearSessionAuth();
    set({ username: null, token: null });
  }
}));
