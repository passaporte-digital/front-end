import type { Solicitacao, StatusSolicitacao } from "@/features/solicitacoes";

/* ------------------------------------------------------------------ */
/* KPIs                                                                */
/* ------------------------------------------------------------------ */

export type ResumoKpis = {
  total: number;
  emAnalise: number;
  emAtendimento: number;
  concluidas: number;
};

export function contarPorStatus(
  solicitacoes: readonly Solicitacao[],
  status: StatusSolicitacao
): number {
  return solicitacoes.filter(
    (solicitacao) => normalizarStatusSolicitacao(solicitacao.status) === status
  ).length;
}

/**
 * A API atual retorna os status em português (por exemplo, "Em análise"),
 * enquanto os tipos do front usam as chaves do domínio.
 */
function normalizarStatusSolicitacao(status: string): StatusSolicitacao | string {
  const chave = status
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .trim()
    .toUpperCase()
    .replace(/[\s-]+/g, "_");

  if (chave === "EM_ANALISE") return "EM_ANALISE";
  if (chave === "EM_MANUTENCAO") return "EM_MANUTENCAO";
  if (chave === "CONCLUIDA" || chave === "CONCLUIDO") return "CONCLUIDA";
  if (chave === "CANCELADA") return "CANCELADO";
  return chave;
}

export function resumirKpis(solicitacoes: readonly Solicitacao[]): ResumoKpis {
  return {
    total: solicitacoes.filter(
      (solicitacao) => normalizarStatusSolicitacao(solicitacao.status) !== "CANCELADO"
    ).length,
    emAnalise: contarPorStatus(solicitacoes, "EM_ANALISE"),
    emAtendimento: contarPorStatus(solicitacoes, "EM_MANUTENCAO"),
    concluidas: contarPorStatus(solicitacoes, "CONCLUIDA"),
  };
}

/* ------------------------------------------------------------------ */
/* Tendência mensal                                                    */
/* ------------------------------------------------------------------ */

const ROTULOS_MES = [
  "jan",
  "fev",
  "mar",
  "abr",
  "mai",
  "jun",
  "jul",
  "ago",
  "set",
  "out",
  "nov",
  "dez",
];

export type PontoMensal = {
  /** Chave única do mês, no formato AAAA-MM. */
  chave: string;
  /** Rótulo curto exibido no eixo X (ex.: "mai"). */
  rotulo: string;
  total: number;
};

function chaveDoMes(data: Date): string {
  return `${data.getFullYear()}-${String(data.getMonth() + 1).padStart(2, "0")}`;
}

/**
 * Agrupa as solicitações nos últimos `meses` meses (incluindo o atual).
 * Meses sem registros aparecem com total 0 para o gráfico não "pular".
 *
 * `referencia` é obrigatória e deve ser capturada no cliente (dentro de um
 * `useEffect`): ler `new Date()` durante o render bloqueia a pré-renderização
 * de Client Components no Next.js.
 */
export function serieMensal(
  solicitacoes: readonly Solicitacao[],
  referencia: Date,
  meses = 6
): PontoMensal[] {
  const baldes = new Map<string, PontoMensal>();
  const pontos: PontoMensal[] = [];

  for (let indice = meses - 1; indice >= 0; indice -= 1) {
    const data = new Date(referencia.getFullYear(), referencia.getMonth() - indice, 1);
    const ponto: PontoMensal = {
      chave: chaveDoMes(data),
      rotulo: ROTULOS_MES[data.getMonth()],
      total: 0,
    };
    pontos.push(ponto);
    baldes.set(ponto.chave, ponto);
  }

  for (const solicitacao of solicitacoes) {
    const data = new Date(solicitacao.criadoEm);
    if (Number.isNaN(data.getTime())) continue;

    const ponto = baldes.get(chaveDoMes(data));
    if (ponto) ponto.total += 1;
  }

  return pontos;
}

/* ------------------------------------------------------------------ */
/* Categoria técnica                                                   */
/* ------------------------------------------------------------------ */

/** Categorias conhecidas. O `tipo` da solicitação é texto livre no back-end. */
const CATEGORIAS_CONHECIDAS: Record<string, string> = {
  ELETRICA: "Elétrica",
  ELETRICO: "Elétrica",
  ELETRICIDADE: "Elétrica",
  ELETRICA_INDUSTRIAL: "Elétrica",
  MECANICA: "Mecânica",
  MECANICO: "Mecânica",
  HIDRAULICA: "Hidráulica",
  HIDRAULICO: "Hidráulica",
  PNEUMATICA: "Pneumática",
  PNEUMATICO: "Pneumática",
  AUTOMACAO: "Automação",
  AUTOMATIZACAO: "Automação",
  CONTROLE: "Automação",
};

export type ContagemCategoria = {
  categoria: string;
  total: number;
};

function normalizar(texto: string): string {
  return texto
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .trim()
    .toUpperCase()
    .replace(/[\s-]+/g, "_");
}

function rotuloCategoria(tipo: string): string {
  const chave = normalizar(tipo ?? "");
  if (!chave) return "Não classificada";

  const conhecida = CATEGORIAS_CONHECIDAS[chave];
  if (conhecida) return conhecida;

  // Tipo não mapeado: exibe o próprio valor de forma legível.
  return chave
    .toLowerCase()
    .replace(/_/g, " ")
    .replace(/(^|\s)\p{L}/gu, (letra) => letra.toUpperCase());
}

/**
 * Distribui as solicitações por categoria técnica.
 * A categoria é derivada do `tipo` da solicitação (ver decisão de projeto).
 */
export function distribuirPorCategoria(
  solicitacoes: readonly Solicitacao[],
  limite = 5
): ContagemCategoria[] {
  const contagem = new Map<string, number>();

  for (const solicitacao of solicitacoes) {
    const categoria = rotuloCategoria(solicitacao.tipo);
    contagem.set(categoria, (contagem.get(categoria) ?? 0) + 1);
  }

  return Array.from(contagem, ([categoria, total]) => ({ categoria, total }))
    .sort((a, b) => b.total - a.total || a.categoria.localeCompare(b.categoria, "pt-BR"))
    .slice(0, limite);
}

/* ------------------------------------------------------------------ */
/* Estado dos equipamentos                                             */
/* ------------------------------------------------------------------ */

export type ChaveStatusMaquina = "operacional" | "manutencao" | "parada";

export type FatiaStatus = {
  chave: ChaveStatusMaquina;
  rotulo: string;
  total: number;
  cor: string;
};

const FATIAS_STATUS: ReadonlyArray<Omit<FatiaStatus, "total">> = [
  { chave: "operacional", rotulo: "Operacional", cor: "#3DBA00" },
  { chave: "manutencao", rotulo: "Em Manut.", cor: "#F88D1A" },
  { chave: "parada", rotulo: "Parada", cor: "#E23D3D" },
];

/**
 * Normaliza o status da máquina, que hoje chega em formatos variados
 * (ATIVA, Operacional, Em Manutenção, PARADA, ...).
 */
export function classificarStatusMaquina(status?: string | null): ChaveStatusMaquina {
  const texto = normalizar(status ?? "");

  if (texto.includes("MANUT") || texto.includes("REPARO")) return "manutencao";
  if (texto.includes("PARAD") || texto.includes("INDISPON")) return "parada";

  return "operacional";
}

/**
 * Conta as máquinas por situação. Fatias zeradas são omitidas
 * (a regra do domínio diz que "Parada" não deve ser usada).
 */
export function distribuirStatusMaquinas(
  maquinas: ReadonlyArray<{ status?: string | null }>
): FatiaStatus[] {
  const contagem: Record<ChaveStatusMaquina, number> = {
    operacional: 0,
    manutencao: 0,
    parada: 0,
  };

  for (const maquina of maquinas) {
    contagem[classificarStatusMaquina(maquina.status)] += 1;
  }

  return FATIAS_STATUS.map((fatia) => ({
    ...fatia,
    total: contagem[fatia.chave],
  })).filter((fatia) => fatia.total > 0);
}
