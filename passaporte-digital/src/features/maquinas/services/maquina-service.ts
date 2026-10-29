import { Maquina } from "../types";

export const maquinaService = {
  async obterMaquinaPorId(id: string): Promise<Maquina> {
    // Retorna os dados correspondentes à máquina (igual ao da foto)
    return {
      id: id || "01",
      nome: "Torno CNC",
      status: "Operacional",
      ultimaManutencaoData: "10/09/2026",
      ultimaManutencaoHora: "16:06",
      descricao:
        "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.",
      evidenciaUrl: "/images/maquinas/evidencia-01.png",
      evidenciaAlt: "Evidências Torno CNC",
    };
  },
};
