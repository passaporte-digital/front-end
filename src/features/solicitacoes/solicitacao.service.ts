
import { authService } from "@/features/auth";
import type { AnexoSolicitacao, Solicitacao } from "./types";
import { mensagemErroHttp } from "@/features/api/mensagemErroHttp";

const API_BASE = "/api/backend";

/**
 * Lista todas as solicitações. Este endpoint é utilizado pelas telas de professor.
 */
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
    throw new Error(await mensagemErroHttp(resposta, "Não foi possível registrar a solicitação. Confira os dados e tente novamente."));
  }

  return (await resposta.json()) as Solicitacao;
}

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
    throw new Error(await mensagemErroHttp(resposta, "Não foi possível carregar as solicitações. Tente novamente."));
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
    throw new Error(await mensagemErroHttp(resposta, "Não foi possível carregar suas solicitações. Tente novamente."));
  }

  const dados: unknown = await resposta.json();

  if (!Array.isArray(dados)) {
    throw new Error("A API retornou um formato inesperado para as solicitações.");
  }

  return dados as Solicitacao[];
}

/**
 * Lista os anexos (evidências) de uma solicitação.
 * O back-end permite que o aluno consulte anexos apenas das próprias solicitações.
 */
export async function listarAnexosSolicitacao(
  solicitacaoId: number | string,
  signal?: AbortSignal
): Promise<AnexoSolicitacao[]> {
  const token = authService.getToken();

  if (!token) {
    throw new Error("Sua sessão não foi encontrada. Entre novamente no sistema.");
  }

  const resposta = await fetch(`${API_BASE}/solicitacoes/${solicitacaoId}/anexos`, {
    method: "GET",
    headers: {
      Accept: "application/json",
      Authorization: `Bearer ${token}`,
    },
    cache: "no-store",
    signal,
  });

  if (!resposta.ok) {
    throw new Error(await mensagemErroHttp(resposta, "Não foi possível carregar as evidências desta solicitação."));
  }

  const dados: unknown = await resposta.json();

  if (!Array.isArray(dados)) {
    throw new Error("A API retornou um formato inesperado para as evidências.");
  }

  return dados as AnexoSolicitacao[];
}


/**
 * Cancela uma solicitação do aluno autenticado.
 * O back-end valida se a solicitação pertence ao aluno e se ainda está EM_ANALISE.
 */
export async function cancelarSolicitacao(
  solicitacaoId: number | string
): Promise<Solicitacao> {
  const token = authService.getToken();

  if (!token) {
    throw new Error("Sua sessão não foi encontrada. Entre novamente no sistema.");
  }

  const resposta = await fetch(
    `${API_BASE}/solicitacoes/${encodeURIComponent(String(solicitacaoId))}/cancelar`,
    {
      method: "PATCH",
      headers: {
        Accept: "application/json",
        Authorization: `Bearer ${token}`,
      },
    }
  );

  if (!resposta.ok) {
    const detalheOriginal = (await resposta.text().catch(() => "")).trim();
    let detalhe = detalheOriginal;

    // Algumas respostas de erro do Spring vêm em JSON; tenta extrair uma mensagem legível.
    if (detalheOriginal.startsWith("{")) {
      try {
        const corpoErro: unknown = JSON.parse(detalheOriginal);
        if (corpoErro && typeof corpoErro === "object") {
          const dadosErro = corpoErro as Record<string, unknown>;
          const mensagem = dadosErro.detail ?? dadosErro.message ?? dadosErro.title ?? dadosErro.error;
          if (typeof mensagem === "string") detalhe = mensagem;
        }
      } catch {
        // Mantém o texto original quando a resposta não for um JSON válido.
      }
    }

    if (resposta.status === 401) {
      throw new Error("Sua sessão expirou. Entre novamente no sistema.");
    }

    if (resposta.status === 403) {
      throw new Error("Você não tem permissão para cancelar esta solicitação.");
    }

    if (resposta.status === 404) {
      throw new Error("Solicitação não encontrada. Atualize a página e tente novamente.");
    }

    if (resposta.status === 409) {
      throw new Error(
        detalhe || "Esta solicitação não pode mais ser cancelada. Somente solicitações em análise podem ser canceladas pelo aluno."
      );
    }

    throw new Error(await mensagemErroHttp(resposta, "Não foi possível cancelar a solicitação. Tente novamente."));
  }

  const dados: unknown = await resposta.json();

  if (!dados || typeof dados !== "object" || !("id" in dados)) {
    throw new Error("A API retornou uma resposta inválida ao cancelar a solicitação.");
  }

  return dados as Solicitacao;
}
