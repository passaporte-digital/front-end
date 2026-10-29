export interface Maquina {
  id?: string;
  nome?: string;
  status?: string;
  statusType?: "operacional" | "manutencao" | "inoperante";
  ultimaManutencaoData?: string;
  ultimaManutencaoHora?: string;
  ultimaManutencao?: string;
  descricao?: string;
  evidenciaUrl?: string;
  evidenciaAlt?: string;
  imagem?: string;
  foto?: string;
  [key: string]: unknown;
}
