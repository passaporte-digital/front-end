import { authService } from "@/features/auth";
import type { Solicitacao } from "./types";

const API_BASE = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:8080";

/**
 * Enquanto o back-end não expõe `GET /solicitacoes`, essas respostas são
 * tratadas como "lista vazia" em vez de erro — o dashboard continua útil.
 */
const SEM_ENDPOINT = new Set([404, 405, 501]);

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

  if (SEM_ENDPOINT.has(resposta.status)) return [];

  if (!resposta.ok) {
    const detalhe = (await resposta.text().catch(() => "")).trim();
    throw new Error(
      `Erro ${resposta.status} ao buscar solicitações${detalhe ? `: ${detalhe}` : ""}.`
    );
  }

  const dados: unknown = await resposta.json();
  return Array.isArray(dados) ? (dados as Solicitacao[]) : [];
}
