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
}
