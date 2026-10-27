export type StatusMaquina =
    | "Disponível"
    | "Em Manutenção"
    | "Indisponível"
    | "ATIVA"
    | "MANUTENCAO"
    | "PARADA"
    | string;

export type Maquina = {
    id: number;
    codigo: string;
    nome: string;
    descricao?: string | null;
    status: StatusMaquina;
    url_foto?: string | null;
    x?: string;
    y?: string;
};
