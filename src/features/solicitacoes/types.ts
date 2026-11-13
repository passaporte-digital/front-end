/**
 * Tipos do domínio de solicitações usados no front-end.
 * Os campos refletem o contrato de SolicitacaoResponse do back-end.
 */

export type StatusSolicitacao =
  | "EM_ANALISE"
  | "EM_MANUTENCAO"
  | "CONCLUIDA"
  | "CANCELADO";

export type PrioridadeSolicitacao = "URGENTE" | "ALTA" | "MEDIA" | "BAIXA";

/** Categoria técnica definida pelo enum CATEGORIA_TECNICA no back-end. */
export type TipoSolicitacao =
  | "CORRETIVA"
  | "PREVENTIVA"
  | "PNEUMATICA"
  | "HIDRAULICA"
  | "ELETRICA"
  | "MECANICA"
  | "OUTROS"
  | string;

export type Solicitacao = {
  id: number | string;
  numero: string;
  solicitanteId?: number | string;
  maquinaId: number | string;
  tipo: TipoSolicitacao;
  descricao: string;
  prioridade: PrioridadeSolicitacao | string;
  status: StatusSolicitacao | string;
  criadoEm: string;
  /** Campo retornado pelo back-end quando já existe um atendimento vinculado. */
  nomeResponsavel?: string | null;
};
