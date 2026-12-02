import type { Maquina } from "./maquina";
import { getToken } from "./cadastro/auth";
import { mensagemErroHttp } from "@/features/api/mensagemErroHttp";

// Passa pelo proxy same-origin (`/api/backend` → `NEXT_PUBLIC_API_URL`), que
// evita o bloqueio de CORS da API nas rotas protegidas por JWT.
const API_BASE = "/api/backend";

function authHeaders(token: string): HeadersInit {
  return {
    "Content-Type": "application/json",
    Authorization: `Bearer ${token}`,
  };
}

/** O JWT fica no storage do navegador; no servidor a listagem não deve ir à API. */
async function obterTokenDoCliente(): Promise<string | null> {
  if (typeof window === "undefined") {
    return null;
  }

  for (let tentativa = 0; tentativa < 8; tentativa += 1) {
    const token = getToken();
    if (token) {
      return token;
    }
    await new Promise((resolver) => {
      window.setTimeout(resolver, 50);
    });
  }

  return getToken();
}

export const maquinaService = {
  async listarMaquinas(): Promise<Maquina[]> {
    const token = await obterTokenDoCliente();
    if (!token) {
      throw new Error("Sessão expirada. Faça login novamente.");
    }

    const resposta = await fetch(`${API_BASE}/maquinas`, {
      method: "GET",
      headers: authHeaders(token),
      cache: "no-store",
    });

    if (!resposta.ok) {
      throw new Error(await mensagemErroHttp(resposta, "Não foi possível carregar as máquinas. Tente novamente."));
    }

    const dados = await resposta.json();
    return Array.isArray(dados) ? dados : [];
  },
};
