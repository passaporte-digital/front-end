import type { Solicitacao } from "@/features/solicitacoes";
import type {
  ContagemCategoria,
  FatiaStatus,
  PontoMensal,
  ResumoKpis,
} from "./utils/agregacoes";

/** O dashboard só precisa do status de cada equipamento. */
export type StatusEquipamento = {
  status?: string | null;
};

/** Dados brutos já carregados (demo ou API), com o "agora" capturado no cliente. */
export type DadosDashboard = {
  solicitacoes: Solicitacao[];
  maquinas: StatusEquipamento[];
  /** Referência para os últimos meses do gráfico de tendência. */
  referencia: Date;
};

/** Tudo que as visualizações consomem, já agregado. */
export type ResumoDashboard = {
  kpis: ResumoKpis;
  serie: PontoMensal[];
  categorias: ContagemCategoria[];
  statusEquipamentos: FatiaStatus[];
};
