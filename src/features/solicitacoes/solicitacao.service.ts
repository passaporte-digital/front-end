
import { authService } from "@/features/auth";
import type { Solicitacao } from "./types";

const API_BASE = "/api/backend";

<<<<<<< HEAD
/**
 * Lista todas as solicitações. Este endpoint é utilizado pelas telas de professor.
 */
=======
export type RegistrarSolicitacaoInput = {
  maquinaId: number;
  tipo: string;
  descricao: string;
  prioridade: string;
};

export async function registrarSolicitacao(
  input: RegistrarSolicitacaoInput,
): Promise<Solicitacao> {
  const token = authService.getToken();

  const resposta = await fetch(`${API_BASE}/solicitacoes`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
    },
    body: JSON.stringify(input),
  });

  if (!resposta.ok) {
    const detalhe = (await resposta.text().catch(() => "")).trim();

    throw new Error(
      `Erro ${resposta.status} ao registrar solicitação${detalhe ? `: ${detalhe}` : ""}.`,
    );
  }

  return (await resposta.json()) as Solicitacao;
}

/**
 * Enquanto o back-end não expõe GET /solicitacoes,
 * essas respostas são tratadas como lista vazia.
 */
const SEM_ENDPOINT = new Set([404, 405, 501]);

>>>>>>> 517ee7bea77be7960c49e6178732f90520cab24b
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

  if (SEM_ENDPOINT.has(resposta.status)) {
    return [];
  }

  if (!resposta.ok) {
    const detalhe = (await resposta.text().catch(() => "")).trim();

    throw new Error(
      `Erro ${resposta.status} ao buscar solicitações${detalhe ? `: ${detalhe}` : ""}.`,
    );
  }

  const dados: unknown = await resposta.json();

  return Array.isArray(dados) ? (dados as Solicitacao[]) : [];
}

/**
 * Lista somente as solicitações do aluno autenticado.
 * O back-end identifica o aluno pelo subject do token JWT.
 */
export async function listarMinhasSolicitacoes(
  signal?: AbortSignal
): Promise<Solicitacao[]> {
  const token = authService.getToken();

  if (!token) {
    throw new Error("Sua sessão não foi encontrada. Entre novamente no sistema.");
  }

  const resposta = await fetch(`${API_BASE}/solicitacoes/minhas`, {
    method: "GET",
    headers: {
      Accept: "application/json",
      Authorization: `Bearer ${token}`,
    },
    cache: "no-store",
    signal,
  });

  if (!resposta.ok) {
    const detalhe = (await resposta.text().catch(() => "")).trim();

    if (resposta.status === 401) {
      throw new Error("Sua sessão expirou. Entre novamente para visualizar suas solicitações.");
    }

    if (resposta.status === 403) {
      throw new Error("Seu usuário não possui permissão para consultar esta lista.");
    }

    throw new Error(
      `Erro ${resposta.status} ao buscar suas solicitações${detalhe ? `: ${detalhe}` : "."}`
    );
  }

  const dados: unknown = await resposta.json();

  if (!Array.isArray(dados)) {
    throw new Error("A API retornou um formato inesperado para as solicitações.");
  }

  return dados as Solicitacao[];
}
