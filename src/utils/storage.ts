const SESSION_KEY = "arvore-navegacao:auth";

export type SessionAuth = {
  username: string;
  token: string;
};

export function saveSessionAuth(data: SessionAuth) {
  sessionStorage.setItem(SESSION_KEY, JSON.stringify(data));
}

export function loadSessionAuth(): SessionAuth | null {
  const raw = sessionStorage.getItem(SESSION_KEY);
  if (!raw) return null;
  try {
    return JSON.parse(raw) as SessionAuth;
  } catch {
    return null;
  }
}

export function clearSessionAuth() {
  sessionStorage.removeItem(SESSION_KEY);
}
