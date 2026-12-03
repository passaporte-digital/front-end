export type LoginCredentials = {
    email: string;
    senha: string;
};

export type AuthResponse = {
    token?: string;
    accessToken?: string;
};

export type PerfilUsuario = "PROFESSOR" | "ALUNO";

export type UsuarioAtual = {
    id: number;
    nome: string;
    email: string;
    role: PerfilUsuario;
    criadoEm?: string;
    urlFoto?: string | null;
};
