"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import styles from "./page.module.css";
import { listarMinhasSolicitacoes } from "@/features/solicitacoes";
import type { Solicitacao } from "@/features/solicitacoes";

const ITENS_POR_PAGINA = 4;

// Valores correspondentes ao enum CATEGORIA_TECNICA do back-end.
const TIPOS_SOLICITACAO = [
  "PREVENTIVA",
  "CORRETIVA",
  "PNEUMATICA",
  "HIDRAULICA",
  "ELETRICA",
  "MECANICA",
  "OUTROS",
] as const;

type StatusVisual = {
  rotulo: string;
  classe: string;
};

function normalizar(valor: string | null | undefined): string {
  return (valor ?? "")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .trim()
    .toLocaleUpperCase("pt-BR")
    .replace(/[\s-]+/g, "_");
}

function formatarTipo(tipo: string | null | undefined): string {
  const tipoNormalizado = normalizar(tipo);

  const nomes: Record<string, string> = {
    PREVENTIVA: "Manutenção preventiva",
    CORRETIVA: "Manutenção corretiva",
    PNEUMATICA: "Pneumática",
    HIDRAULICA: "Hidráulica",
    ELETRICA: "Elétrica",
    MECANICA: "Mecânica",
    OUTROS: "Outros",
  };

  return nomes[tipoNormalizado] ?? (tipo ?? "Não informado");
}

function obterStatus(status: string | null | undefined): StatusVisual {
  switch (normalizar(status)) {
    case "EM_ANALISE":
      return { rotulo: "Em Análise", classe: styles.statusAnalise };
    case "EM_MANUTENCAO":
      return { rotulo: "Em Manutenção", classe: styles.statusManutencao };
    case "CONCLUIDA":
    case "CONCLUIDO":
      return { rotulo: "Concluída", classe: styles.statusConcluido };
    case "CANCELADO":
    case "CANCELADA":
      return { rotulo: "Cancelada", classe: styles.statusCancelado };
    default:
      return { rotulo: status || "Não informado", classe: styles.statusPadrao };
  }
}

function formatarData(data: string | null | undefined): string {
  if (!data) return "Data não informada";

  // LocalDateTime do Java chega sem fuso; o navegador interpreta no horário local.
  const valor = new Date(data);
  if (Number.isNaN(valor.getTime())) return "Data não informada";

  return valor.toLocaleString("pt-BR", {
    day: "2-digit",
    month: "2-digit",
    year: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
  });
}

function estaNoPeriodo(data: string, inicio: string, fim: string): boolean {
  if (!inicio && !fim) return true;

  const valor = new Date(data);
  if (Number.isNaN(valor.getTime())) return false;

  const dataInicial = inicio ? new Date(`${inicio}T00:00:00`) : null;
  const dataFinal = fim ? new Date(`${fim}T23:59:59.999`) : null;

  return (!dataInicial || valor >= dataInicial) && (!dataFinal || valor <= dataFinal);
}

function gerarPaginas(total: number, atual: number): Array<number | "..."> {
  if (total <= 4) {
    return Array.from({ length: total }, (_, indice) => indice + 1);
  }

  const numeros = new Set<number>([1, total, atual]);
  if (atual > 2) numeros.add(atual - 1);
  if (atual < total - 1) numeros.add(atual + 1);

  const ordenados = Array.from(numeros).sort((a, b) => a - b);
  const resultado: Array<number | "..."> = [];

  ordenados.forEach((numero, indice) => {
    if (indice > 0 && numero - ordenados[indice - 1] > 1) {
      resultado.push("...");
    }
    resultado.push(numero);
  });

  return resultado;
}

function mensagemErro(erro: unknown): string {
  return erro instanceof Error
    ? erro.message
    : "Não foi possível carregar suas solicitações. Tente novamente.";
}

export default function MinhasSolicitacoesPage() {
  const [solicitacoes, setSolicitacoes] = useState<Solicitacao[]>([]);
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState<string | null>(null);
  const [busca, setBusca] = useState("");
  const [dataInicio, setDataInicio] = useState("");
  const [dataFinal, setDataFinal] = useState("");
  const [tipoSelecionado, setTipoSelecionado] = useState("");
  const [pagina, setPagina] = useState(1);

  const carregarSolicitacoes = useCallback(async (signal?: AbortSignal) => {
    setCarregando(true);
    setErro(null);

    try {
      const dados = await listarMinhasSolicitacoes(signal);
      const ordenadas = [...dados].sort(
        (a, b) => new Date(b.criadoEm).getTime() - new Date(a.criadoEm).getTime()
      );
      setSolicitacoes(ordenadas);
    } catch (erroBusca) {
      if (erroBusca instanceof Error && erroBusca.name === "AbortError") return;
      setErro(mensagemErro(erroBusca));
      setSolicitacoes([]);
    } finally {
      if (!signal?.aborted) setCarregando(false);
    }
  }, []);

  useEffect(() => {
    const controller = new AbortController();
    void carregarSolicitacoes(controller.signal);

    return () => controller.abort();
  }, [carregarSolicitacoes]);

  const filtradas = useMemo(() => {
    const termo = busca.trim().toLocaleLowerCase("pt-BR");

    return solicitacoes.filter((item) => {
      const responsavel = item.nomeResponsavel ?? "";
      const camposBusca = [
        item.numero,
        item.descricao,
        responsavel,
        String(item.maquinaId),
        formatarTipo(item.tipo),
      ];

      const correspondeBusca =
        !termo ||
        camposBusca.some((campo) =>
          String(campo ?? "").toLocaleLowerCase("pt-BR").includes(termo)
        );

      const correspondeTipo = !tipoSelecionado || item.tipo === tipoSelecionado;
      const correspondeData = estaNoPeriodo(item.criadoEm, dataInicio, dataFinal);

      return correspondeBusca && correspondeTipo && correspondeData;
    });
  }, [busca, dataFinal, dataInicio, solicitacoes, tipoSelecionado]);

  const totalPaginas = Math.max(1, Math.ceil(filtradas.length / ITENS_POR_PAGINA));
  const paginaAtual = Math.min(pagina, totalPaginas);
  const inicioLista = (paginaAtual - 1) * ITENS_POR_PAGINA;
  const exibidas = filtradas.slice(inicioLista, inicioLista + ITENS_POR_PAGINA);
  const paginasVisiveis = gerarPaginas(totalPaginas, paginaAtual);

  function atualizarFiltro(acao: () => void) {
    acao();
    setPagina(1);
  }

  const primeiroRegistro = filtradas.length === 0 ? 0 : inicioLista + 1;
  const ultimoRegistro = Math.min(inicioLista + ITENS_POR_PAGINA, filtradas.length);

  return (
    <section className={styles.painel} aria-labelledby="titulo-minhas-solicitacoes">
      <header className={styles.cabecalho}>
        <svg
          className={styles.iconeCabecalho}
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          aria-hidden="true"
        >
          <rect x="5" y="3" width="14" height="18" rx="2" />
          <path d="M9 3.5h6v3H9zM8 11h8M8 15h8" />
        </svg>
        <div>
          <h1 id="titulo-minhas-solicitacoes">Minhas solicitações</h1>
          <p>Visualize todas as solicitações do sistema realizadas por você</p>
        </div>
      </header>

      <div className={styles.filtros} aria-label="Filtros de solicitações">
        <label className={styles.busca}>
          <span className={styles.somenteLeitor}>Buscar solicitação</span>
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <circle cx="10.8" cy="10.8" r="6.8" />
            <path d="m16 16 5 5" />
          </svg>
          <input
            type="search"
            placeholder="Buscar solicitação..."
            value={busca}
            onChange={(evento) => atualizarFiltro(() => setBusca(evento.target.value))}
          />
        </label>

        <label className={styles.campoData}>
          <span>Data Início:</span>
          <input
            aria-label="Data inicial"
            type="date"
            value={dataInicio}
            max={dataFinal || undefined}
            onChange={(evento) => atualizarFiltro(() => setDataInicio(evento.target.value))}
          />
        </label>

        <label className={styles.campoData}>
          <span>Data Final:</span>
          <input
            aria-label="Data final"
            type="date"
            value={dataFinal}
            min={dataInicio || undefined}
            onChange={(evento) => atualizarFiltro(() => setDataFinal(evento.target.value))}
          />
        </label>

        <label className={styles.campoTipo}>
          <span className={styles.somenteLeitor}>Tipo de manutenção</span>
          <select
            value={tipoSelecionado}
            onChange={(evento) => atualizarFiltro(() => setTipoSelecionado(evento.target.value))}
          >
            <option value="">Todos os tipos de manutenção</option>
            {TIPOS_SOLICITACAO.map((tipo) => (
              <option key={tipo} value={tipo}>
                {formatarTipo(tipo)}
              </option>
            ))}
          </select>
        </label>
      </div>

      {erro ? (
        <div className={styles.mensagemErro} role="alert">
          <p>{erro}</p>
          <button type="button" onClick={() => void carregarSolicitacoes()}>
            Tentar novamente
          </button>
        </div>
      ) : carregando ? (
        <div className={styles.estadoCarregamento} role="status">
          <span className={styles.spinner} aria-hidden="true" />
          <span>Carregando suas solicitações...</span>
        </div>
      ) : (
        <div className={styles.tabelaArea}>
          <div className={styles.rolagem}>
            <table className={styles.tabela}>
              <thead>
                <tr>
                  <th scope="col">Tipo</th>
                  <th scope="col">Descrição</th>
                  <th scope="col">Data</th>
                  <th scope="col">Responsável</th>
                  <th scope="col">Status</th>
                </tr>
              </thead>
              <tbody>
                {exibidas.map((item) => {
                  const status = obterStatus(item.status);
                  const responsavel = item.nomeResponsavel?.trim() || "Aguardando definição";

                  return (
                    <tr key={String(item.id)}>
                      <td data-label="Tipo">{formatarTipo(item.tipo)}</td>
                      <td className={styles.descricao} data-label="Descrição" title={item.descricao}>
                        {item.descricao || "Sem descrição"}
                      </td>
                      <td data-label="Data">{formatarData(item.criadoEm)}</td>
                      <td data-label="Responsável">{responsavel}</td>
                      <td data-label="Status">
                        <span className={`${styles.status} ${status.classe}`}>
                          {status.rotulo}
                          <span className={styles.setaStatus} aria-hidden="true">›</span>
                        </span>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>

            {filtradas.length === 0 && (
              <div className={styles.vazio}>
                <strong>Nenhuma solicitação encontrada</strong>
                <span>Altere os filtros ou registre uma nova solicitação.</span>
              </div>
            )}
          </div>

          {filtradas.length > 0 && (
            <footer className={styles.rodapeTabela}>
              <span>
                Mostrando {primeiroRegistro} a {ultimoRegistro} de {filtradas.length} registros
              </span>

              <nav className={styles.paginacao} aria-label="Paginação das solicitações">
                <button
                  type="button"
                  onClick={() => setPagina((atual) => Math.max(1, atual - 1))}
                  disabled={paginaAtual === 1}
                  aria-label="Página anterior"
                >
                  ‹
                </button>

                {paginasVisiveis.map((numero, indice) =>
                  numero === "..." ? (
                    <span className={styles.reticencias} key={`reticencias-${indice}`} aria-hidden="true">
                      ...
                    </span>
                  ) : (
                    <button
                      type="button"
                      key={numero}
                      onClick={() => setPagina(numero)}
                      aria-current={numero === paginaAtual ? "page" : undefined}
                    >
                      {numero}
                    </button>
                  )
                )}

                <button
                  type="button"
                  onClick={() => setPagina((atual) => Math.min(totalPaginas, atual + 1))}
                  disabled={paginaAtual === totalPaginas}
                  aria-label="Próxima página"
                >
                  ›
                </button>
              </nav>
            </footer>
          )}
        </div>
      )}
    </section>
  );
}
