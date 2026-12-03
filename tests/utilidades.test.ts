import { calcularMaximoEixo, marcasDoEixo, posicaoVertical } from "@/features/dashboard/utils/grafico";
import { contarPorStatus, distribuirPorCategoria, distribuirStatusMaquinas, resumirKpis, serieMensal } from "@/features/dashboard/utils/agregacoes";
import type { Solicitacao } from "@/features/solicitacoes";

const solicitacao = (id: number, status: string, criadoEm = "2026-12-02T10:00:00", tipo = "MECANICA"): Solicitacao => ({ id, numero: `SOL-${id}`, maquinaId: 1, tipo, descricao: "Dado fictício", prioridade: "MEDIA", status, criadoEm });

describe("agregações do dashboard", () => {
  it("deve contar status com acentos e formatos normalizados", () => {
    const itens = [solicitacao(1, "Em análise"), solicitacao(2, "EM_MANUTENCAO"), solicitacao(3, "Concluída")];
    expect(contarPorStatus(itens, "EM_ANALISE")).toBe(1);
    expect(contarPorStatus(itens, "EM_MANUTENCAO")).toBe(1);
    expect(contarPorStatus(itens, "CONCLUIDA")).toBe(1);
  });
  it("deve resumir indicadores excluindo solicitações canceladas do total", () => {
    expect(resumirKpis([solicitacao(1,"Em análise"), solicitacao(2,"Em Manutenção"), solicitacao(3,"Concluída"), solicitacao(4,"Cancelada")])).toEqual({ total: 3, emAnalise: 1, emAtendimento: 1, concluidas: 1 });
    expect(resumirKpis([])).toEqual({ total: 0, emAnalise: 0, emAtendimento: 0, concluidas: 0 });
  });
  it("deve montar série mensal incluindo meses sem registros e ignorando datas inválidas", () => {
    const serie = serieMensal([solicitacao(1,"Em análise","2026-11-02T10:00:00"), solicitacao(2,"Em análise","data-inválida")], new Date(2026,11,15), 3);
    expect(serie.map((p) => p.chave)).toEqual(["2026-10","2026-11","2026-12"]);
    expect(serie.map((p) => p.total)).toEqual([0,1,0]);
  });
  it("deve ordenar categorias por contagem e respeitar limite", () => {
    const itens = [solicitacao(1,"x",undefined,"ELETRICA"),solicitacao(2,"x",undefined,"ELETRICA"),solicitacao(3,"x",undefined,"MECANICA")];
    expect(distribuirPorCategoria(itens, 1)).toEqual([{ categoria: "Elétrica", total: 2 }]);
  });
  it("deve classificar máquina com status ausente como operacional e agrupar os demais", () => {
    expect(distribuirStatusMaquinas([{status:"ATIVA"},{status:"Em manutenção"},{status:"PARADA"},{status:null}]).map(({chave,total})=>[chave,total])).toEqual([["operacional",2],["manutencao",1],["parada",1]]);
    expect(distribuirStatusMaquinas([])).toEqual([]);
  });
});

describe("cálculos dos gráficos", () => {
  it.each([[[],4],[[0,0],4],[[5,8],12],[[8],12]])("deve calcular o máximo do eixo para %j", (valores, esperado) => {
    expect(calcularMaximoEixo(valores as number[])).toBe(esperado);
  });
  it("deve gerar cinco marcas decrescentes e posições verticais válidas", () => {
    expect(marcasDoEixo(12)).toEqual([12,9,6,3,0]);
    expect(posicaoVertical(6,12)).toBe(50);
    expect(posicaoVertical(0,0)).toBe(100);
  });
});
