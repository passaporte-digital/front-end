import type { LoginCredentials, AuthResponse } from "../types/auth.types";

const API_BASE = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:8080";

export const authService = {
    async login(credentials: LoginCredentials): Promise<string> {
        const response = await fetch(`${API_BASE}/auth/login`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(credentials),
        });

        if (!response.ok) {
            throw new Error("Falha na autenticação");
        }

        const data: AuthResponse = await response.json();
        const token = data?.token ?? data?.accessToken;

        if (!token) {
            throw new Error("Token não retornado");
        }

        return token;
    },

    saveToken(token: string, persist: boolean): void {
        if (typeof window === "undefined") return;
        const storage = persist ? localStorage : sessionStorage;
        storage.setItem("token", token);
    },

    getToken(): string | null {
        if (typeof window === "undefined") return null;
        return localStorage.getItem("token") ?? sessionStorage.getItem("token");
    },

    logout(): void {
        if (typeof window === "undefined") return;
        localStorage.removeItem("token");
        sessionStorage.removeItem("token");
    },
};
