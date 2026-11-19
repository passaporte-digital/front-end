import type { MaquinaDetalhes } from "./maquina";
import { getToken } from "./auth";

const API_BASE = "/api/backend";

function authHeaders(): HeadersInit {
  const token = getToken();
  if (!token) {
    throw new Error("Sessão expirada. Faça login novamente.");
  }
  return {
    "Content-Type": "application/json",
    Authorization: `Bearer ${token}`,
  };
}

async function obterMaquinaPorId(id: string | number): Promise<MaquinaDetalhes> {
  const resposta = await fetch(`${API_BASE}/maquinas/${id}`, {
    method: "GET",
    headers: authHeaders(),
    cache: "no-store",
  });

  if (!resposta.ok) {
    const corpo = await resposta.text().catch(() => "");
    throw new Error(`Erro ao buscar máquina #${id} (${resposta.status}): ${corpo || resposta.statusText}`);
  }

  return await resposta.json();
}

export const maquinaService = {
  obterMaquinaPorId,
};
