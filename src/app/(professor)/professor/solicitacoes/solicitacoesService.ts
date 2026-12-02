import { authService } from "@/features/auth";
import { mensagemErroHttp } from "@/features/api/mensagemErroHttp";

export type SolicitacaoListagem = {
  id: number | string;
  numero: string;
  maquinaId: number | string;
  tipo: string;
  descricao: string;
  prioridade: string;
  status: string;
  criadoEm: string;
};

export type AtendimentoListagem = {
  id: number | string;
  solicitacaoId: number | string;
  nomeResponsavel: string;
};

async function buscarLista<T>(recurso: string, signal?: AbortSignal): Promise<T[]> {
  const token = authService.getToken();
  const resposta = await fetch(`/api/backend/${recurso}`, {
    headers: token ? { Authorization: `Bearer ${token}` } : {},
    cache: "no-store",
    signal,
  });
  if (!resposta.ok) {
    throw new Error(await mensagemErroHttp(resposta, `Não foi possível carregar ${recurso}. Tente novamente.`));
  }
  const dados: unknown = await resposta.json();
  if (!Array.isArray(dados)) throw new Error(`A API retornou uma lista de ${recurso} inválida.`);
  return dados as T[];
}

export const solicitacoesService = {
  listarSolicitacoes: (signal?: AbortSignal) => buscarLista<SolicitacaoListagem>("solicitacoes", signal),
  listarAtendimentos: (signal?: AbortSignal) => buscarLista<AtendimentoListagem>("atendimentos", signal),
  async encaminhar(id: string | number, prioridade: string, categoriaTecnica: string, nomeResponsavel: string): Promise<void> {
    const token = authService.getToken();
    const resposta = await fetch("/api/backend/atendimentos/encaminhar", {
      method: "POST",
      headers: { "Content-Type": "application/json", ...(token ? { Authorization: `Bearer ${token}` } : {}) },
      body: JSON.stringify({ solicitacaoId: Number(id), prioridade, categoriaTecnica, nomeResponsavel }),
      cache: "no-store",
    });
    if (!resposta.ok) throw new Error(await mensagemErroHttp(resposta, "Não foi possível encaminhar a solicitação. Tente novamente."));
  },
};
