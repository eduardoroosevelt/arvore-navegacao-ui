export function buildBasicToken(username: string, password: string) {
  return btoa(`${username}:${password}`);
}

export function buildAuthHeader(token: string) {
  return `Basic ${token}`;
}
