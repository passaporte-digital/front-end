import type { MaquinaDetalhes } from "./maquina";
import { getToken } from "./auth";

const API_BASE = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:8080";

function authHeaders(): HeadersInit {
<<<<<<< Updated upstream
  const token = getToken();
=======
  const token = getToken ? getToken() : null;
>>>>>>> Stashed changes
  return {
    "Content-Type": "application/json",
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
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
