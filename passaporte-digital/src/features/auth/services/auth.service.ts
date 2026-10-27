import type { LoginCredentials, AuthResponse } from "../types/auth.types";

const API_BASE = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:8080";

export const authService = {
    async login(credentials: LoginCredentials): Promise<string> {
        const endpoint = `${API_BASE}/auth/login`;
        console.log(`[Auth] Enviando requisição para: ${endpoint}`, {
            email: credentials.email,
            senha: "***",
        });

        const response = await fetch(endpoint, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
                email: credentials.email.trim(),
                password: credentials.senha,
            }),
        });

        if (!response.ok) {
            let errorDetails = "";
            try {
                const errorJson = await response.json();
                errorDetails = errorJson.message || errorJson.error || JSON.stringify(errorJson);
            } catch {
                errorDetails = await response.text().catch(() => "");
            }

            console.error(`[Auth] Erro retornado pela API (${response.status}):`, errorDetails);

            if (response.status === 404) {
                throw new Error(
                    `Endpoint não encontrado (404 em ${endpoint}). Verifique a rota no Controller Java.`
                );
            } else if (response.status === 401 || response.status === 403) {
                throw new Error("Email ou senha incorretos (401/403).");
            } else if (response.status === 400) {
                throw new Error(
                    `Requisição inválida (400). O backend Java pode esperar campos com nomes diferentes. Detalhes: ${errorDetails || "Bad Request"}`
                );
            }

            throw new Error(`Erro ${response.status}: ${errorDetails || "Falha na autenticação"}`);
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

        if (!token) {
            console.error("[Auth] Resposta recebida da API não contém token:", data);
            throw new Error("A API respondeu com sucesso (200), mas não retornou o token esperado no corpo.");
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
