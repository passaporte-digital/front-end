import {
  contarPorStatus,
  resumirKpis,
  serieMensal,
  distribuirPorCategoria,
  classificarStatusMaquina,
  distribuirStatusMaquinas,
} from "@/features/dashboard/utils/agregacoes";
import type { Solicitacao } from "@/features/solicitacoes";

const mockSolicitacoes: Solicitacao[] = [
  {
    id: 1,
    numero: "SOL-001",
    maquinaId: 1,
    tipo: "MECANICA",
    descricao: "Falha no motor",
    prioridade: "ALTA",
    status: "EM_ANALISE",
    criadoEm: "2026-01-15T10:00:00",
  },
  {
    id: 2,
    numero: "SOL-002",
    maquinaId: 2,
    tipo: "ELETRICA",
    descricao: "Curto circuito",
    prioridade: "URGENTE",
    status: "EM_MANUTENCAO",
    criadoEm: "2026-01-20T14:00:00",
  },
  {
    id: 3,
    numero: "SOL-003",
    maquinaId: 1,
    tipo: "HIDRAULICA",
    descricao: "Vazamento",
    prioridade: "MEDIA",
    status: "CONCLUIDA",
    criadoEm: "2026-02-10T09:00:00",
  },
  {
    id: 4,
    numero: "SOL-004",
    maquinaId: 3,
    tipo: "PNEUMATICA",
    descricao: "Pressão baixa",
    prioridade: "BAIXA",
    status: "CANCELADO",
    criadoEm: "2026-02-15T16:00:00",
  },
  {
    id: 5,
    numero: "SOL-005",
    maquinaId: 2,
    tipo: "MECANICA",
    descricao: "Desgaste peça",
    prioridade: "ALTA",
    status: "EM_ANALISE",
    criadoEm: "2026-03-01T11:00:00",
  },
];

describe("agregacoes - KPIs", () => {
  describe("contarPorStatus", () => {
    it("deve contar solicitações por status", () => {
      expect(contarPorStatus(mockSolicitacoes, "EM_ANALISE")).toBe(2);
      expect(contarPorStatus(mockSolicitacoes, "EM_MANUTENCAO")).toBe(1);
      expect(contarPorStatus(mockSolicitacoes, "CONCLUIDA")).toBe(1);
      expect(contarPorStatus(mockSolicitacoes, "CANCELADO")).toBe(1);
    });
  });

  describe("resumirKpis", () => {
    it("deve calcular KPIs corretamente excluindo cancelados", () => {
      const kpis = resumirKpis(mockSolicitacoes);
      expect(kpis.total).toBe(4); // 5 total - 1 cancelado
      expect(kpis.emAnalise).toBe(2);
      expect(kpis.emAtendimento).toBe(1);
      expect(kpis.concluidas).toBe(1);
    });
  });
});

describe("agregacoes - Tendência mensal", () => {
  describe("serieMensal", () => {
    it("deve agrupar solicitações por mês dos últimos 6 meses", () => {
      const referencia = new Date("2026-06-15");
      const resultado = serieMensal(mockSolicitacoes, referencia, 6);

      expect(resultado).toHaveLength(6);
      // Janeiro 2026
      expect(resultado.find(p => p.chave === "2026-01")?.total).toBe(2);
      // Fevereiro 2026
      expect(resultado.find(p => p.chave === "2026-02")?.total).toBe(2);
      // Março 2026
      expect(resultado.find(p => p.chave === "2026-03")?.total).toBe(1);
      // Meses sem dados devem ter total 0
      expect(resultado.find(p => p.chave === "2026-04")?.total).toBe(0);
    });

    it("deve ignorar datas inválidas", () => {
      const solicitacoesComDataInvalida = [
        ...mockSolicitacoes,
        { ...mockSolicitacoes[0], id: 6, criadoEm: "data-invalida" },
      ];
      const referencia = new Date("2026-06-15");
      const resultado = serieMensal(solicitacoesComDataInvalida, referencia, 6);

      // Não deve quebrar e deve contar apenas as válidas
      expect(resultado.find(p => p.chave === "2026-01")?.total).toBe(2);
    });
  });
});

describe("agregacoes - Categoria técnica", () => {
  describe("distribuirPorCategoria", () => {
    it("deve distribuir e ordenar por contagem decrescente", () => {
      const resultado = distribuirPorCategoria(mockSolicitacoes);

      expect(resultado[0]).toEqual({ categoria: "Mecânica", total: 2 });
      expect(resultado[1]).toEqual({ categoria: "Elétrica", total: 1 });
      expect(resultado[2]).toEqual({ categoria: "Hidráulica", total: 1 });
      expect(resultado[3]).toEqual({ categoria: "Pneumática", total: 1 });
    });

    it("deve respeitar limite de resultados", () => {
      const resultado = distribuirPorCategoria(mockSolicitacoes, 2);
      expect(resultado).toHaveLength(2);
    });
  });
});

describe("agregacoes - Estado dos equipamentos", () => {
  describe("classificarStatusMaquina", () => {
    it("deve classificar variações de status para manutenção", () => {
      expect(classificarStatusMaquina("EM_MANUTENCAO")).toBe("manutencao");
      expect(classificarStatusMaquina("Em Manutenção")).toBe("manutencao");
      expect(classificarStatusMaquina("REPARO")).toBe("manutencao");
    });

    it("deve classificar variações de status para parada", () => {
      expect(classificarStatusMaquina("PARADA")).toBe("parada");
      expect(classificarStatusMaquina("Indisponível")).toBe("parada");
    });

    it("deve classificar como operacional por padrão", () => {
      expect(classificarStatusMaquina("ATIVA")).toBe("operacional");
      expect(classificarStatusMaquina("Operacional")).toBe("operacional");
      expect(classificarStatusMaquina(null)).toBe("operacional");
      expect(classificarStatusMaquina("")).toBe("operacional");
    });
  });

  describe("distribuirStatusMaquinas", () => {
    it("deve contar máquinas por status e omitir zeradas", () => {
      const maquinas = [
        { status: "ATIVA" },
        { status: "EM_MANUTENCAO" },
        { status: "PARADA" },
        { status: "Operacional" },
      ];

      const resultado = distribuirStatusMaquinas(maquinas);

      expect(resultado).toHaveLength(3);
      expect(resultado.find(f => f.chave === "operacional")?.total).toBe(2);
      expect(resultado.find(f => f.chave === "manutencao")?.total).toBe(1);
      expect(resultado.find(f => f.chave === "parada")?.total).toBe(1);
    });

    it("deve omitir fatias com total zero", () => {
      const maquinas = [
        { status: "ATIVA" },
        { status: "ATIVA" },
      ];

      const resultado = distribuirStatusMaquinas(maquinas);

      expect(resultado).toHaveLength(1);
      expect(resultado[0].chave).toBe("operacional");
    });
  });
});