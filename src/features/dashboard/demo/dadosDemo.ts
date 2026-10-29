import type { Solicitacao, StatusSolicitacao } from "@/features/solicitacoes";

/**
 * Chave única para ligar/desligar a simulação.
 *
 * `true`  → dashboard usa os dados abaixo (enquanto `GET /solicitacoes`
 *           não existe no back-end).
 * `false` → dashboard passa a consumir a API real, sem mudar mais nada.
 */
export const USAR_DADOS_DEMO = true;

/**
 * Monta a data a partir de uma referência recebida de fora.
 *
 * O "agora" nunca é lido aqui: o Next.js bloqueia `new Date()` durante o
 * render/prerender de Client Components (Instant Navigations). Quem chama
 * passa a referência capturada em `useEffect`, já no navegador.
 */
function dataRelativa(referencia: Date, mesesAtras: number, dia: number): string {
  return new Date(
    referencia.getFullYear(),
    referencia.getMonth() - mesesAtras,
    dia,
    9,
    30
  ).toISOString();
}

type LinhaDemo = {
  tipo: string;
  status: StatusSolicitacao;
  prioridade: string;
  descricao: string;
  maquinaId: number;
  mesesAtras: number;
  dia: number;
};

/**
 * 12 chamados distribuídos nos últimos 6 meses:
 * 3 em análise, 8 em atendimento e 1 concluído (mesmo retrato do mock).
 */
const LINHAS_DEMO: LinhaDemo[] = [
  { tipo: "MECANICA", status: "CONCLUIDO", prioridade: "ALTA", descricao: "Eixo da fresadora com folga excessiva.", maquinaId: 1, mesesAtras: 5, dia: 6 },
  { tipo: "ELETRICA", status: "EM_MANUTENCAO", prioridade: "ALTA", descricao: "Painel elétrico desarmando durante o corte.", maquinaId: 2, mesesAtras: 4, dia: 4 },
  { tipo: "HIDRAULICA", status: "EM_MANUTENCAO", prioridade: "MEDIA", descricao: "Vazamento de óleo na prensa hidráulica.", maquinaId: 3, mesesAtras: 4, dia: 19 },
  { tipo: "MECANICA", status: "EM_ANALISE", prioridade: "MEDIA", descricao: "Rolamento do torno emitindo ruído.", maquinaId: 1, mesesAtras: 3, dia: 8 },
  { tipo: "PNEUMATICA", status: "EM_MANUTENCAO", prioridade: "BAIXA", descricao: "Cilindro pneumático sem força no retorno.", maquinaId: 2, mesesAtras: 3, dia: 15 },
  { tipo: "ELETRICA", status: "EM_MANUTENCAO", prioridade: "ALTA", descricao: "Motor trifásico superaquecendo.", maquinaId: 4, mesesAtras: 3, dia: 26 },
  { tipo: "MECANICA", status: "EM_ANALISE", prioridade: "MEDIA", descricao: "Correia de transmissão desgastada.", maquinaId: 3, mesesAtras: 2, dia: 5 },
  { tipo: "AUTOMACAO", status: "EM_MANUTENCAO", prioridade: "ALTA", descricao: "CLP sem comunicação com o supervisório.", maquinaId: 2, mesesAtras: 2, dia: 21 },
  { tipo: "MECANICA", status: "EM_ANALISE", prioridade: "BAIXA", descricao: "Guia linear com travamento leve.", maquinaId: 4, mesesAtras: 1, dia: 9 },
  { tipo: "ELETRICA", status: "EM_MANUTENCAO", prioridade: "MEDIA", descricao: "Botoeira de emergência intermitente.", maquinaId: 1, mesesAtras: 1, dia: 23 },
  { tipo: "HIDRAULICA", status: "EM_MANUTENCAO", prioridade: "ALTA", descricao: "Bomba hidráulica perdendo pressão.", maquinaId: 3, mesesAtras: 0, dia: 7 },
  { tipo: "PNEUMATICA", status: "EM_MANUTENCAO", prioridade: "MEDIA", descricao: "Filtro de ar saturado no compressor.", maquinaId: 2, mesesAtras: 0, dia: 16 },
];

/**
 * @param referencia data atual capturada no cliente (ver comentário acima).
 */
export function solicitacoesDemo(referencia: Date): Solicitacao[] {
  return LINHAS_DEMO.map((linha, indice) => {
    const numero = String(indice + 1).padStart(4, "0");

    return {
      id: indice + 1,
      numero: `SOL-${numero}`,
      maquinaId: linha.maquinaId,
      tipo: linha.tipo,
      descricao: linha.descricao,
      prioridade: linha.prioridade,
      status: linha.status,
      criadoEm: dataRelativa(referencia, linha.mesesAtras, linha.dia),
    };
  });
}

/** 4 equipamentos: 3 operacionais e 1 em manutenção (como no mock). */
export function maquinasDemo(): Array<{ id: number; status: string }> {
  return [
    { id: 1, status: "ATIVA" },
    { id: 2, status: "ATIVA" },
    { id: 3, status: "ATIVA" },
    { id: 4, status: "EM_MANUTENCAO" },
  ];
}
