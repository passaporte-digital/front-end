export type LoginCredentials = {
    email: string;
    senha: string;
};

export type AuthResponse = {
    token?: string;
    accessToken?: string;
};
