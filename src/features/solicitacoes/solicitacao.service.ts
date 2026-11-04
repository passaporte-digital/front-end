import { authService } from "@/features/auth";
import type { Solicitacao } from "./types";

const API_BASE = "/api/backend";

export async function listarSolicitacoes(): Promise<Solicitacao[]> {
  const token = authService.getToken();

  const resposta = await fetch(`${API_BASE}/solicitacoes`, {
    method: "GET",
    headers: {
      "Content-Type": "application/json",
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
    },
    cache: "no-store",
  });

  if (!resposta.ok) {
    const detalhe = (await resposta.text().catch(() => "")).trim();
    throw new Error(
      `Erro ${resposta.status} ao buscar solicitações${detalhe ? `: ${detalhe}` : ""}.`
    );
  }

  const dados: unknown = await resposta.json();
  return Array.isArray(dados) ? (dados as Solicitacao[]) : [];
}
