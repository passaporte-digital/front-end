import type { Maquina } from "./maquina";
import { getToken } from "./cadastro/auth";

<<<<<<< Updated upstream
// Passa pelo proxy same-origin (`/api/backend` → `NEXT_PUBLIC_API_URL`), que
// evita o bloqueio de CORS da API nas rotas protegidas por JWT.
const API_BASE = "/api/backend";

function authHeaders(): HeadersInit {
  const token = getToken();
=======
const API_BASE = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:8080";

function authHeaders(): HeadersInit {
  const token = getToken ? getToken() : null;
>>>>>>> Stashed changes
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
<<<<<<< Updated upstream
      const detalhe = (await resposta.text().catch(() => "")).trim();
      throw new Error(
        `Erro ${resposta.status} ao buscar máquinas${detalhe ? `: ${detalhe}` : ""}.`
      );
=======
      const corpo = await resposta.text().catch(() => "");
      throw new Error(`Erro ao buscar máquinas da API (${resposta.status}): ${corpo || resposta.statusText}`);
>>>>>>> Stashed changes
    }

    const dados = await resposta.json();
    return Array.isArray(dados) ? dados : [];
  },
};
