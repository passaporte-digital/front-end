import type { Maquina } from "./maquina";
import { getToken } from "./cadastro/auth";

const API_BASE = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:8080";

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
