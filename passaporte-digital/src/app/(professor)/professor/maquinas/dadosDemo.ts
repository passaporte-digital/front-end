import type { Maquina } from "./maquina";

/**
 * Simulação temporária da listagem de equipamentos.
 *
 * `true`  → a tela usa as máquinas abaixo (mesmo padrão do dashboard, que
 *           também está com dados de demonstração enquanto o back-end não
 *           expõe `GET /maquinas` de forma estável).
 * `false` → a tela consome a API real (`GET /maquinas` em `NEXT_PUBLIC_API_URL`).
 */
export const USAR_DADOS_DEMO = false;

const MAQUINAS_DEMO: Maquina[] = [
  {
    id: 1,
    codigo: "MAQ-001",
    nome: "Torno CNC",
    descricao: "Torno de bancada para peças de até 300 mm.",
    status: "ATIVA",
    ultimaManutencaoData: "12/03/2026",
  },
  {
    id: 2,
    codigo: "MAQ-002",
    nome: "Fresadora",
    descricao: "Fresamento de canais e superfícies planas.",
    status: "ATIVA",
    ultimaManutencaoData: "28/01/2026",
  },
  {
    id: 3,
    codigo: "MAQ-003",
    nome: "Prensa",
    descricao: "Prensagem de chapas com controle de pressão.",
    status: "EM_MANUTENCAO",
    ultimaManutencaoData: "05/02/2026",
  },
  {
    id: 4,
    codigo: "MAQ-004",
    nome: "Furadeira",
    descricao: "Furação de precisão em peças pequenas.",
    status: "ATIVA",
    ultimaManutencaoData: "18/12/2025",
  },
  {
    id: 5,
    codigo: "MAQ-005",
    nome: "Compressor",
    descricao: "Alimentação da rede pneumática da oficina.",
    status: "PARADA",
    ultimaManutencaoData: "22/09/2025",
  },
  {
    id: 6,
    codigo: "MAQ-006",
    nome: "Serra de Fita",
    descricao: "Corte de perfis e barras metálicas.",
    status: "ATIVA",
    ultimaManutencaoData: "03/04/2026",
  },
];

export function listarMaquinasDemo(): Maquina[] {
  return MAQUINAS_DEMO;
}
