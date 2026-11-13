import { authService } from "@/features/auth";

export type MaquinaHistorico = {
  id: number | string;
  codigo: string;
  nome: string;
  status: string;
  descricao?: string | null;
  urlFoto?: string | null;
};

export type SolicitacaoHistorico = {
  id: number | string;
  maquinaId: number | string;
  tipo: string;
  descricao: string;
  prioridade: string;
  status: string;
  criadoEm: string;
};

export type AtendimentoHistorico = {
  id: number | string;
  solicitacaoId: number | string;
  dataInicio: string;
  parecerTecnico: string | null;
  dataFim?: string | null;
  nomeResponsavel?: string | null;
  categoriaTecnica?: string | null;
  prioridade?: string | null;
  acoesPreventivas?: string | null;
  acoesCorretivas?: string | null;
};

async function listar<T>(recurso: string, signal: AbortSignal): Promise<T[]> {
  const token = authService.getToken();
  const resposta = await fetch(`/api/backend/${recurso}`, {
    headers: token ? { Authorization: `Bearer ${token}` } : {},
    cache: "no-store",
    signal,
  });

  if (!resposta.ok) {
    if (recurso === "solicitacoes" && [404, 405, 501].includes(resposta.status)) {
      throw new Error("A API ainda não disponibiliza a consulta de solicitações para montar o histórico por máquina.");
    }
    throw new Error(`Não foi possível carregar ${recurso} (HTTP ${resposta.status}).`);
  }

  const dados: unknown = await resposta.json();
  if (!Array.isArray(dados)) {
    throw new Error(`A API retornou uma lista de ${recurso} inválida.`);
  }
  return dados as T[];
}

export const historicoService = {
  listarMaquinas: (signal: AbortSignal) => listar<MaquinaHistorico>("maquinas", signal),
  listarSolicitacoes: (signal: AbortSignal) => listar<SolicitacaoHistorico>("solicitacoes", signal),
  listarAtendimentos: (signal: AbortSignal) => listar<AtendimentoHistorico>("atendimentos", signal),
};
