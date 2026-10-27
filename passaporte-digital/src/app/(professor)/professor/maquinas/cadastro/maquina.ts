export type MaquinaRequest = {
  nome: string;
  descricao?: string | null;
  urlFoto?: string | null;
};

export type MaquinaResponse = {
  id: number;
  codigo: string;
  nome: string;
  descricao: string | null;
  status: string;
  urlFoto: string | null;
};
