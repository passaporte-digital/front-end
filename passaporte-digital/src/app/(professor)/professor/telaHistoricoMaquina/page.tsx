"use client";

import { useEffect, useState } from "react";

type Equipamento = {
  codigo: string;
  nome: string;
  categoria: string;
  localizacao: string;
  marca: string;
  modelo: string;
  status: string;
};

type HistoricoItem = {
  id: number;
  tipo: string;
  prioridade: string;
  categoria: string;
  tecnico: string;
  dataAbertura: string;
  relato: string;
  parecerTecnico: string;
  acaoCorretiva: string;
  acaoPreventiva: string;
  dataEncerramento: string | null;
  status: string;
};

export default function TelaHistoricoMaquina() {
  const [equipamentoSelecionado, setEquipamentoSelecionado] = useState<string>(
    "TOR-1 - TORNO-CNC"
  );
  const [historico, setHistorico] = useState<HistoricoItem | null>(null);
  const [carregando, setCarregando] = useState(false);

  const equipamentos: { value: string; label: string }[] = [
    { value: "TOR-1 - TORNO-CNC", label: "TOR-1 - TORNO-CNC" },
    { value: "FRA-02 - FRESA CNC", label: "FRA-02 - FRESA CNC" },
    { value: "SLD-07 - SOLDADORA", label: "SLD-07 - SOLDADORA" },
  ];

  useEffect(() => {
    async function buscarHistorico() {
      setCarregando(true);
      try {
        // TODO: quando a API existir, descomente e ajuste a URL:
        // const resposta = await fetch(
        //   `URL_DA_API/maquinas/${encodeURIComponent(
        //     equipamentoSelecionado
        //   )}/historico`
        // );
        // if (!resposta.ok) throw new Error("Erro ao buscar histórico");
        // const dados: HistoricoItem = await resposta.json();
        // setHistorico(dados);
      } catch (erro) {
        console.error("Erro ao buscar histórico:", erro);
      } finally {
        setCarregando(false);
      }
    }

    if (!carregando) {
      buscarHistorico();
    }
  }, [equipamentoSelecionado, carregando]);

  return (
    <section className="p-4 md:p-8">
      <div className="mx-auto w-full max-w-5xl rounded-xl bg-white shadow-sm md:p-8">
        {/* Cabeçalho */}
        <div className="mb-6">
          <h1 className="text-2xl font-bold text-gray-900 md:text-3xl">
            Histórico de Equipamento
          </h1>
          <p className="mt-1 text-sm text-gray-600">
            Selecione um equipamento para visualizar seu histórico de
            solicitações e atendimentos.
          </p>
        </div>

        {/* Seletor de equipamento */}
        <div className="mb-6">
          <label
            htmlFor="equipamento"
            className="mb-2 block text-sm font-semibold text-gray-700"
          >
            Selecionar Equipamento
          </label>
          <select
            id="equipamento"
            value={equipamentoSelecionado}
            onChange={(e) => setEquipamentoSelecionado(e.target.value)}
            className="w-full max-w-md rounded-lg border border-gray-300 bg-white px-4 py-3 text-sm text-gray-800 outline-none transition focus:border-blue-400 focus:ring-2 focus:ring-blue-100"
          >
            {equipamentos.map((opcao) => (
              <option key={opcao.value} value={opcao.value}>
                {opcao.label}
              </option>
            ))}
          </select>
        </div>

        {carregando ? (
          <div className="flex items-center justify-center min-h-[300px] text-gray-500">
            Carregando histórico...
          </div>
        ) : (
          <>
            {/* Card do equipamento */}
            <div className="rounded-xl border border-gray-200 bg-white p-6 mb-6">
              <div className="flex items-center gap-3 mb-4">
                <span className="text-blue-600">TOR-1</span>
                <span className="font-semibold text-gray-900">TORNO-CNC</span>
                <span className="ml-auto inline-flex items-center gap-1.5 rounded-full border border-emerald-200 bg-emerald-100 px-3 py-1 text-xs font-semibold text-emerald-800">
                  Operacional
                </span>
              </div>

              <dl className="grid grid-cols-1 gap-4 sm:grid-cols-4 text-sm">
                <div>
                  <dt className="text-gray-500">Categoria</dt>
                  <dd className="font-medium text-gray-900">Centro de Usinagem</dd>
                </div>
                <div>
                  <dt className="text-gray-500">Localização</dt>
                  <dd className="font-medium text-gray-900">Oficina 2 - Setor B</dd>
                </div>
                <div>
                  <dt className="text-gray-500">Marca</dt>
                  <dd className="font-medium text-gray-900">Heller</dd>
                </div>
                <div>
                  <dt className="text-gray-500">Modelo</dt>
                  <dd className="font-medium text-gray-900">MC 20</dd>
                </div>
              </dl>
            </div>

            {/* Solicitações registradas */}
            <div className="mb-6">
              <h2 className="mb-3 text-sm font-semibold text-gray-700">
                1 solicitação(ões) registrada(s)
              </h2>
              <div className="rounded-xl border border-gray-200 bg-white p-6">
                {/* Badges */}
                <div className="flex flex-wrap gap-2 mb-4">
                  <span className="rounded-full border border-emerald-200 bg-emerald-100 px-3 py-1 text-xs font-semibold text-emerald-800">
                    Concluída
                  </span>
                  <span className="rounded-full border border-rose-200 bg-rose-100 px-3 py-1 text-xs font-semibold text-rose-800">
                    Urgente
                  </span>
                  <span className="rounded-full border border-gray-200 bg-gray-100 px-3 py-1 text-xs font-semibold text-gray-800">
                    Corretiva
                  </span>
                </div>

                <div className="mb-2 flex items-baseline gap-1">
                  <span className="text-xs font-semibold text-gray-700">Técnico:</span>
                  <span className="ml-1 text-sm text-gray-900">Tec. Rafael ma-77</span>
                  <span className="ml-auto text-sm text-gray-500">
                    06/10/2026 18:39
                  </span>
                </div>

                {/* Relato */}
                <div className="mt-6">
                  <h3 className="mb-2 text-xs font-semibold uppercase tracking-wider text-gray-500">
                    Relato
                  </h3>
                  <p className="text-sm text-gray-700">
                    Painel de comando não liga após queda de energia.
                  </p>
                </div>

                {/* Parecer Técnico */}
                <div className="mt-6">
                  <h3 className="mb-2 text-xs font-semibold uppercase tracking-wider text-gray-500">
                    Parecer Técnico
                  </h3>
                  <p className="text-sm text-gray-700">
                    Realmente o problema era no difusor de energia que estava
                    levando 240v e não 220 assim queimando o painel
                  </p>
                </div>

                <div className="mt-6 space-y-2">
                  <div>
                    <h4 className="mb-1 text-xs font-semibold uppercase tracking-wider text-gray-500">
                      Corretiva:
                    </h4>
                    <p className="text-sm text-gray-700">
                      Foi trocado o trafo de painel elétrico e a maquina voltou
                      a funcionar normalmente.
                    </p>
                  </div>
                  <div>
                    <h4 className="mb-1 text-xs font-semibold uppercase tracking-wider text-gray-500">
                      Preventiva:
                    </h4>
                    <p className="text-sm text-gray-700">
                      Recomendado se sempre usar um multimetro para verificar a
                      tensão do painel antes de utilizar a maquina.
                    </p>
                  </div>
                </div>

                <div className="mt-6 pt-4 border-t border-gray-200 flex justify-between text-xs text-gray-500">
                  <span>Encerrado em</span>
                  <span>07/10/2026 18:32</span>
                </div>
              </div>
            </div>
          </>
        )}
      </div>
    </section>
  );
}
