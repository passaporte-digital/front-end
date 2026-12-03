import { authService } from "@/features/auth";

/** Formato retornado pelo endpoint GET /maquinas do Spring Boot. */
export interface MaquinaApi {
  id: number;
  codigo: string;
  nome: string;
  descricao: string | null;
  status: string;
  urlFoto: string | null;
}

const API_BASE = "/api/backend";

export const maquinaService = {
  /**
   * Lista as máquinas cadastradas no back-end.
   * A rota exige JWT; o token é obtido do mesmo serviço usado no login.
   */
  async listarMaquinas(): Promise<MaquinaApi[]> {
    const token = authService.getToken();

    if (!token) {
      throw new Error("Sua sessão não foi encontrada. Faça login novamente.");
    }

    const resposta = await fetch(`${API_BASE}/maquinas`, {
      method: "GET",
      headers: {
        Accept: "application/json",
        Authorization: `Bearer ${token}`,
      },
      cache: "no-store",
    });

    if (resposta.status === 401) {
      throw new Error("Sua sessão expirou. Entre novamente no sistema.");
    }

    if (resposta.status === 403) {
      throw new Error("Seu usuário não tem permissão para consultar as máquinas.");
    }

    if (!resposta.ok) {
      const detalhe = (await resposta.text().catch(() => "")).trim();
      throw new Error(
        `Não foi possível carregar as máquinas (HTTP ${resposta.status})${detalhe ? `: ${detalhe}` : "."}`
      );
    }

    const dados: unknown = await resposta.json();

    if (!Array.isArray(dados)) {
      throw new Error("A API retornou um formato inesperado ao listar as máquinas.");
    }

    return dados as MaquinaApi[];
  },
};
