import type { LoginCredentials, AuthResponse, UsuarioAtual } from "../types/auth.types";
import { mensagemErroHttp } from "@/features/api/mensagemErroHttp";

const API_BASE = "/api/backend";

export const authService = {
    async login(credentials: LoginCredentials): Promise<string> {
        const endpoint = `${API_BASE}/auth/login`;

        const response = await fetch(endpoint, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
                email: credentials.email.trim(),
                password: credentials.senha,
            }),
        });

        if (!response.ok) {
            if (response.status === 401 || response.status === 403) {
                throw new Error("Email ou senha incorretos.");
            }
            throw new Error(await mensagemErroHttp(response, "Não foi possível entrar. Tente novamente."));
        }

        const rawText = await response.text();
        let data: AuthResponse | string | Record<string, unknown>;

        try {
            data = JSON.parse(rawText);
        } catch {
            // Caso o backend Java retorne o token em texto puro (raw string)
            data = rawText.trim();
        }

        let token: string | undefined;

        if (typeof data === "string") {
            token = data;
        } else if (typeof data === "object" && data !== null) {
            const obj = data as Record<string, unknown>;
            token = (obj.token ??
                obj.accessToken ??
                obj.jwt ??
                (obj.data as Record<string, unknown> | undefined)?.token) as string | undefined;
        }

        if (typeof token !== "string" || !token.trim()) {
            throw new Error("A API respondeu com sucesso (200), mas não retornou o token esperado no corpo.");
        }

        return token;
    },

    saveToken(token: string, persist: boolean): void {
        if (typeof window === "undefined") return;
        localStorage.removeItem("token");
        sessionStorage.removeItem("token");
        const storage = persist ? localStorage : sessionStorage;
        storage.setItem("token", token);
    },

    getToken(): string | null {
        if (typeof window === "undefined") return null;
        return localStorage.getItem("token") ?? sessionStorage.getItem("token");
    },

    async obterUsuarioAtual(): Promise<UsuarioAtual> {
        const token = this.getToken();

        const response = await fetch(`${API_BASE}/users/me`, {
            headers: token ? { Authorization: `Bearer ${token}` } : {},
            cache: "no-store",
        });

        if (!response.ok) {
            throw new Error(await mensagemErroHttp(response, "Não foi possível carregar o usuário logado. Tente novamente."));
        }

        const usuario: UsuarioAtual = await response.json();
        if (!usuario || (usuario.role !== "ALUNO" && usuario.role !== "PROFESSOR")) {
            throw new Error("Não foi possível identificar seu perfil de acesso. Tente novamente.");
        }
        return usuario;
    },

    logout(): void {
        if (typeof window === "undefined") return;
        localStorage.removeItem("token");
        sessionStorage.removeItem("token");
    },
};
