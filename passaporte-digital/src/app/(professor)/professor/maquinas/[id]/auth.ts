<<<<<<< Updated upstream
import { authService } from "@/features/auth/services/auth.service";

// Mantém os helpers locais alinhados à chave de token usada pelo login
export function getToken(): string | null {
  return authService.getToken();
}

export function setToken(token: string): void {
  authService.saveToken(token, true);
}

export function clearToken(): void {
  authService.logout();
=======
const TOKEN_KEY = "passaporte-digital:token";

export function getToken(): string | null {
  if (typeof window === "undefined") return null;
  return localStorage.getItem(TOKEN_KEY);
}

export function setToken(token: string): void {
  if (typeof window === "undefined") return;
  localStorage.setItem(TOKEN_KEY, token);
}

export function clearToken(): void {
  if (typeof window === "undefined") return;
  localStorage.removeItem(TOKEN_KEY);
>>>>>>> Stashed changes
}
