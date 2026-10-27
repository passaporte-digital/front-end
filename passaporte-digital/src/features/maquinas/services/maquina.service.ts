import type { Maquina } from "../types/maquina.types";

const API_BASE = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:8080";

export const maquinaService = {
    async listarMaquinas(): Promise<Maquina[]> {
        const resposta = await fetch(`${API_BASE}/maquinas`);
        if (!resposta.ok) {
            throw new Error("Erro ao buscar máquinas");
        }
        return resposta.json();
    },

    async obterMaquinaPorId(id: string | number): Promise<Maquina> {
        const resposta = await fetch(`${API_BASE}/maquinas/${id}`);
        if (!resposta.ok) {
            throw new Error("Erro ao buscar detalhes da máquina");
        }
        return resposta.json();
    },
};
