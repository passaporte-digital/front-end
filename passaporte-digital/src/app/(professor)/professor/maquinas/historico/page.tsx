"use client";

import { useState } from "react";
import Link from "next/link";

export default function HistoricoMaquinaPage() {
  const [equipamentoSelecionado, setEquipamentoSelecionado] = useState<string>(
    "TOR-1 - TORNO-CNC"
  );

  const equipamentos = [
    { value: "TOR-1 - TORNO-CNC", label: "TOR-1 - TORNO-CNC" },
    { value: "FRA-02 - FRESA CNC", label: "FRA-02 - FRESA CNC" },
    { value: "SLD-07 - SOLDADORA", label: "SLD-07 - SOLDADORA" },
  ];

  return (
    <section className="p-4 md:p-8">
      <div className="mx-auto w-full max-w-5xl rounded-xl bg-white shadow-sm p-6 md:p-8">
        {/* Cabeçalho */}
        <div className="mb-6 flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-gray-900 md:text-3xl">
              Histórico de Equipamento
            </h1>
            <p className="mt-1 text-sm text-gray-600">
              Selecione um equipamento para visualizar seu histórico de solicitações e atendimentos.
            </p>
          </div>

          <Link
            href="/professor/maquinas"
            className="rounded-lg border border-gray-300 px-4 py-2 text-sm font-medium text-gray-600 transition hover:bg-gray-50"
          >
            ← Voltar
          </Link>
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

        {/* Card do equipamento */}
        <div className="rounded-xl border border-gray-200 bg-white p-6 mb-6">
          <div className="flex items-center gap-3 mb-4">
            <span className="text-blue-600 font-bold">TOR-1</span>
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
            <div className="flex flex-wrap gap-2 mb-4">
              <span className="rounded-full border border-emerald-200 bg-emerald-100 px-3 py-1 text-xs font-semibold text-emerald-800">
                Concluída
              </span>
              <span className="rounded-full border border-blue-200 bg-blue-100 px-3 py-1 text-xs font-semibold text-blue-800">
                Preventiva
              </span>
              <span className="rounded-full border border-gray-200 bg-gray-100 px-3 py-1 text-xs font-semibold text-gray-700">
                Prioridade Média
              </span>
            </div>

            <div className="space-y-3 text-sm text-gray-700">
              <p><strong>Abertura:</strong> 12/03/2026</p>
              <p><strong>Relato:</strong> Troca de fluido refrigerante e inspeção de correias.</p>
              <p><strong>Parecer Técnico:</strong> Equipamento testado e liberado para operação em aula prática.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
