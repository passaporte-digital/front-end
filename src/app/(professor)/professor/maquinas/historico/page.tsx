"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { historicoService, type MaquinaHistorico, type SolicitacaoHistorico, type AtendimentoHistorico } from "./historicoService";
import Loading from "./loading";

const ROTULOS: Record<string, string> = {
  ATIVA: "Operacional",
  OPERANDO: "Operacional",
  EM_ANALISE: "Em análise",
  EM_MANUTENCAO: "Em manutenção",
  PARADA: "Parada",
  CONCLUIDO: "Concluída",
  CANCELADO: "Cancelada",
  BAIXA: "Baixa",
  MEDIA: "Média",
  ALTA: "Alta",
};

function rotulo(valor: string) {
  return ROTULOS[valor] ?? valor;
}

function mensagemErro(erro: unknown): string {
  return erro instanceof Error ? erro.message : "Não foi possível consultar a API.";
}

export default function HistoricoMaquinaPage() {
  const [equipamentoSelecionado, setEquipamentoSelecionado] = useState("");
  const [equipamentos, setEquipamentos] = useState<MaquinaHistorico[]>([]);
  const [solicitacoes, setSolicitacoes] = useState<SolicitacaoHistorico[]>([]);
  const [atendimentos, setAtendimentos] = useState<AtendimentoHistorico[]>([]);
  const [carregando, setCarregando] = useState(true);
  const [erroMaquinas, setErroMaquinas] = useState<string | null>(null);
  const [erroHistorico, setErroHistorico] = useState<string | null>(null);
  const [erroAtendimentos, setErroAtendimentos] = useState<string | null>(null);

  useEffect(() => {
    const controller = new AbortController();
    async function carregar() {
      const [maquinas, chamados, servicos] = await Promise.allSettled([
        historicoService.listarMaquinas(controller.signal),
        historicoService.listarSolicitacoes(controller.signal),
        historicoService.listarAtendimentos(controller.signal),
      ]);
      if (controller.signal.aborted) return;
      if (maquinas.status === "fulfilled") {
        setEquipamentos(maquinas.value);
        setEquipamentoSelecionado(maquinas.value[0] ? String(maquinas.value[0].id) : "");
      } else {
        setErroMaquinas(mensagemErro(maquinas.reason));
      }
      if (chamados.status === "fulfilled") setSolicitacoes(chamados.value);
      else setErroHistorico(mensagemErro(chamados.reason));
      if (servicos.status === "fulfilled") setAtendimentos(servicos.value);
      else setErroAtendimentos(mensagemErro(servicos.reason));
      setCarregando(false);
    }
    void carregar();
    return () => controller.abort();
  }, []);

  const maquina = equipamentos.find((item) => String(item.id) === equipamentoSelecionado);
  const historico = solicitacoes
    .filter((item) => String(item.maquinaId) === equipamentoSelecionado)
    .sort((a, b) => Date.parse(b.criadoEm) - Date.parse(a.criadoEm));

  if (carregando) return <Loading />;

  return (
    <div className="mx-auto w-full max-w-5xl">
      {/* Cabeçalho */}
      <div className="mb-6 flex flex-col gap-3 @md:flex-row @md:items-center @md:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 @md:text-3xl">
            Histórico de Equipamento
          </h1>
          <p className="mt-1 text-sm text-gray-600">
            Selecione um equipamento para visualizar seu histórico de solicitações e atendimentos.
          </p>
        </div>

        <Link
          href="/professor/maquinas"
          className="self-start rounded-lg border border-gray-300 px-4 py-2 text-sm font-medium text-gray-600 transition hover:bg-gray-50 @md:self-auto"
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
          disabled={equipamentos.length === 0}
          className="w-full max-w-md rounded-lg border border-gray-300 bg-white px-4 py-3 text-sm text-gray-800 outline-none transition focus:border-blue-400 focus:ring-2 focus:ring-blue-100"
        >
          {equipamentos.length === 0 && <option value="">Nenhum equipamento disponível</option>}
          {equipamentos.map((opcao) => (
            <option key={opcao.id} value={String(opcao.id)}>
              {opcao.codigo} - {opcao.nome}
            </option>
          ))}
        </select>
      </div>

      {erroMaquinas && <p className="mb-6 text-sm text-gray-600" role="alert">{erroMaquinas}</p>}

      {/* Card do equipamento */}
      {maquina && <div className="mb-6 rounded-xl border border-gray-200 bg-white p-6">
        <div className="flex flex-wrap items-center gap-3 mb-4">
          <span className="text-blue-600 font-bold">{maquina.codigo}</span>
          <span className="font-semibold text-gray-900">{maquina.nome}</span>
          <span className="ml-auto inline-flex items-center gap-1.5 rounded-full border border-emerald-200 bg-emerald-100 px-3 py-1 text-xs font-semibold text-emerald-800">
            {rotulo(maquina.status)}
          </span>
        </div>

        <dl className="grid grid-cols-1 gap-4 @lg:grid-cols-4 text-sm">
          <div>
            <dt className="text-gray-500">Categoria</dt>
            <dd className="font-medium text-gray-900">Não informado</dd>
          </div>
          <div>
            <dt className="text-gray-500">Localização</dt>
            <dd className="font-medium text-gray-900">Não informado</dd>
          </div>
          <div>
            <dt className="text-gray-500">Marca</dt>
            <dd className="font-medium text-gray-900">Não informado</dd>
          </div>
          <div>
            <dt className="text-gray-500">Modelo</dt>
            <dd className="font-medium text-gray-900">Não informado</dd>
          </div>
        </dl>
      </div>}

      {/* Solicitações registradas */}
      {maquina && <div className="mb-6">
        <h2 className="mb-3 text-sm font-semibold text-gray-700">
          {erroHistorico ? "Histórico indisponível" : `${historico.length} solicitação(ões) registrada(s)`}
        </h2>
        {erroHistorico ? <p className="text-sm text-gray-600" role="alert">{erroHistorico}</p> : <>
        {erroAtendimentos && <p className="mb-3 text-sm text-gray-600" role="alert">{erroAtendimentos}</p>}
        {historico.length === 0 && <p className="text-sm text-gray-600">Nenhuma solicitação registrada para este equipamento.</p>}
        {historico.map((solicitacao) => {
          const registros = atendimentos
            .filter((item) => String(item.solicitacaoId) === String(solicitacao.id))
            .sort((a, b) => Date.parse(b.dataInicio) - Date.parse(a.dataInicio));
          const data = new Date(solicitacao.criadoEm);
          return <div key={solicitacao.id} className="rounded-xl border border-gray-200 bg-white p-6">
          <div className="flex flex-wrap gap-2 mb-4">
            <span className="rounded-full border border-emerald-200 bg-emerald-100 px-3 py-1 text-xs font-semibold text-emerald-800">
              {rotulo(solicitacao.status)}
            </span>
            <span className="rounded-full border border-blue-200 bg-blue-100 px-3 py-1 text-xs font-semibold text-blue-800">
              {rotulo(solicitacao.tipo)}
            </span>
            <span className="rounded-full border border-gray-200 bg-gray-100 px-3 py-1 text-xs font-semibold text-gray-700">
              Prioridade {rotulo(solicitacao.prioridade)}
            </span>
          </div>

          <div className="space-y-3 text-sm text-gray-700">
            <p><strong>Abertura:</strong> {Number.isNaN(data.getTime()) ? "Não informada" : data.toLocaleDateString("pt-BR")}</p>
            <p><strong>Relato:</strong> {solicitacao.descricao}</p>
            {erroAtendimentos ? <p><strong>Parecer Técnico:</strong> Indisponível no momento.</p> : registros.length > 0 ? registros.map((atendimento) => (
              <p key={atendimento.id}><strong>Parecer Técnico:</strong> {atendimento.parecerTecnico || "Ainda não registrado."}</p>
            )) : <p><strong>Parecer Técnico:</strong> Ainda não registrado.</p>}
          </div>
        </div>;
        })}
        </>}
      </div>}
    </div>
  );
}
