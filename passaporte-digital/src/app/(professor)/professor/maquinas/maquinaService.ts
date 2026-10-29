import type { Maquina } from "./maquina";
import { getToken } from "./cadastro/auth";

// Passa pelo proxy same-origin (`/api/backend` → `NEXT_PUBLIC_API_URL`), que
// evita o bloqueio de CORS da API nas rotas protegidas por JWT.
const API_BASE = "/api/backend";

function authHeaders(): HeadersInit {
  const token = getToken();
  return {
    "Content-Type": "application/json",
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
  };
}

export const maquinaService = {
  async listarMaquinas(): Promise<Maquina[]> {
    const resposta = await fetch(`${API_BASE}/maquinas`, {
      method: "GET",
      headers: authHeaders(),
      cache: "no-store",
    });

    if (!resposta.ok) {
      const detalhe = (await resposta.text().catch(() => "")).trim();
      throw new Error(
        `Erro ${resposta.status} ao buscar máquinas${detalhe ? `: ${detalhe}` : ""}.`
      );
    }

    const dados = await resposta.json();
    return Array.isArray(dados) ? dados : [];
  },
};
