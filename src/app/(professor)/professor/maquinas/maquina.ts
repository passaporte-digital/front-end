export type StatusMaquina =
  | "Disponível"
  | "Disponivel"
  | "Em Manutenção"
  | "Manutencao"
  | "Indisponível"
  | "Operacional"
  | "ATIVA"
  | "PARADA"
  | string;

export type Maquina = {
  id: number | string;
  codigo?: string | null;
  nome: string;
  descricao?: string | null;
  status?: StatusMaquina | null;
  urlFoto?: string | null;
  url_foto?: string | null;
  ultimaManutencaoData?: string | null;
  ultimaManutencaoHora?: string | null;
  ultimaManutencao?: string | null;
  ultimaManutencaoEm?: string | null;
  criadoEm?: string | null;
  dataCadastro?: string | null;
  createdAt?: string | null;
};
