/**
 * Tipos do domínio de solicitações usados no front-end.
 * O formato espelha o contrato atual do back-end
 * (SolicitacaoResponse: id, numero, maquinaId, tipo, descricao,
 * prioridade, status, criadoEm).
 */

export type StatusSolicitacao =
  | "EM_ANALISE"
  | "EM_MANUTENCAO"
  | "CONCLUIDO"
  | "CANCELADO";

export type PrioridadeSolicitacao = "BAIXA" | "MEDIA" | "ALTA";

/** O back-end ainda não enumera os tipos de solicitação, por isso é texto livre. */
export type TipoSolicitacao = string;

export type Solicitacao = {
  id: number | string;
  numero: string;
  maquinaId: number | string;
  tipo: TipoSolicitacao;
  descricao: string;
  prioridade: PrioridadeSolicitacao | string;
  status: StatusSolicitacao;
  criadoEm: string;
};
