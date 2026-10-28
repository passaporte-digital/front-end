import type { Maquina } from "./maquina";

/**
 * Simulação temporária da listagem de equipamentos.
 *
 * `true`  → a tela usa as máquinas abaixo (mesmo padrão do dashboard, que
 *           também está com dados de demonstração enquanto o back-end não
 *           expõe `GET /maquinas` de forma estável).
 * `false` → a tela volta a consumir a API real, sem mudar mais nada.
 */
export const USAR_DADOS_DEMO = true;

const MAQUINAS_DEMO: Maquina[] = [
  {
    id: 1,
    codigo: "MAQ-001",
    nome: "Torno CNC",
    descricao: "Torno de bancada para peças de até 300 mm.",
    status: "ATIVA",
  },
  {
    id: 2,
    codigo: "MAQ-002",
    nome: "Fresadora Universal",
    descricao: "Fresamento de canais e superfícies planas.",
    status: "ATIVA",
  },
  {
    id: 3,
    codigo: "MAQ-003",
    nome: "Prensa Hidráulica",
    descricao: "Prensagem de chapas com controle de pressão.",
    status: "EM_MANUTENCAO",
  },
  {
    id: 4,
    codigo: "MAQ-004",
    nome: "Furadeira de Bancada",
    descricao: "Furação de precisão em peças pequenas.",
    status: "ATIVA",
  },
  {
    id: 5,
    codigo: "MAQ-005",
    nome: "Compressor de Ar",
    descricao: "Alimentação da rede pneumática da oficina.",
    status: "PARADA",
  },
  {
    id: 6,
    codigo: "MAQ-006",
    nome: "Serra de Fita",
    descricao: "Corte de perfis e barras metálicas.",
    status: "ATIVA",
  },
];

export function listarMaquinasDemo(): Maquina[] {
  return MAQUINAS_DEMO;
}
