import type { MaquinaDetalhes } from "./maquina";
import { getToken } from "./auth";
import { mensagemErroHttp } from "@/features/api/mensagemErroHttp";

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
    throw new Error(await mensagemErroHttp(resposta, `Não foi possível carregar a máquina #${id}. Tente novamente.`));
  }

  return await resposta.json();
}

export const maquinaService = {
  obterMaquinaPorId,
};
