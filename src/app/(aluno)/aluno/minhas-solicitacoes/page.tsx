"use client";

import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import { createPortal } from "react-dom";
import { CalendarDays, UserRound, X } from "lucide-react";
import Image from "next/image";
import styles from "./page.module.css";
import EsqueletoSolicitacoes from "./EsqueletoSolicitacoes";
import {
  cancelarSolicitacao as cancelarSolicitacaoApi,
  listarAnexosSolicitacao,
  listarMinhasSolicitacoes,
} from "@/features/solicitacoes";
import type { AnexoSolicitacao, Solicitacao } from "@/features/solicitacoes";
import IconeSolicitacoes from "@/components/layout/IconeMinhasSolicitacoes";
import IconeSetaDireita from "@/components/layout/IconeSetaDireita";
import { IconeSetaEsquerda } from "@/components/layout/IconeSetaEsquerda";
import IconeDocumento from "@/components/layout/IconeDocumento";
import IconeMaquinasAtivas from "@/components/layout/IconeMaquinasAtivas";
import IconeSolicitacoesPendentes from "@/components/layout/IconeSolicitacoesPendentes";
import IconeCancelado from "@/components/layout/IconeCancelado";
import IconeMaquinaManutencao from "@/components/layout/IconeMaquinaManutencao";
import IconeCalendarioCard from "@/components/layout/IconeCalendarioCard";
import IconeMaquinaCard from "@/components/layout/IconeMaquinaCard";

const ITENS_POR_PAGINA = 6;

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
  const nomes: Record<string, string> = {
    PREVENTIVA: "Manutenção preventiva",
    CORRETIVA: "Manutenção corretiva",
    PNEUMATICA: "Pneumática",
    HIDRAULICA: "Hidráulica",
    ELETRICA: "Elétrica",
    MECANICA: "Mecânica",
    OUTROS: "Outros",
  };

  return nomes[normalizar(tipo)] ?? tipo ?? "Não informado";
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

function formatarData(data: string | null | undefined, anoCompleto = false): string {
  if (!data) return "Data não informada";

  // O back-end envia LocalDateTime sem fuso; o navegador interpreta no horário local.
  const valor = new Date(data);
  if (Number.isNaN(valor.getTime())) return "Data não informada";

  return valor.toLocaleString("pt-BR", {
    day: "2-digit",
    month: "2-digit",
    year: anoCompleto ? "numeric" : "2-digit",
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

function IconeStatus({ status }: { status: string | null | undefined }) {
  switch (normalizar(status)) {
    case "CONCLUIDA":
    case "CONCLUIDO":
      return <span aria-hidden="true"><IconeMaquinasAtivas color="#000000" width={20} height={20}/></span>;
    case "CANCELADA":
    case "CANCELADO":
      return <span aria-hidden="true"><IconeCancelado color="#000000" width={18} height={18}/></span>;
    case "EM_MANUTENCAO":
      return <span aria-hidden="true"><IconeMaquinaManutencao color="#000000" size={23}/></span>;
    default:
      return <span aria-hidden="true"><IconeSolicitacoesPendentes color="#000000" width={20} height={20}/></span>;
  }
}

function eImagem(url: string): boolean {
  return /\.(png|jpe?g|gif|webp|bmp|svg)(\?.*)?$/i.test(url);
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

  const [solicitacaoAberta, setSolicitacaoAberta] = useState<Solicitacao | null>(null);
  const [anexosCard, setAnexosCard] = useState<AnexoSolicitacao[]>([]);
  const [carregandoAnexos, setCarregandoAnexos] = useState(false);
  const [erroAnexos, setErroAnexos] = useState<string | null>(null);
  const [cancelandoSolicitacao, setCancelandoSolicitacao] = useState(false);
  const [erroCancelamento, setErroCancelamento] = useState<string | null>(null);

  const cardRef = useRef<HTMLElement | null>(null);
  const botaoFecharRef = useRef<HTMLButtonElement>(null);
  const botaoStatusRef = useRef<HTMLButtonElement | null>(null);

  const carregarSolicitacoes = useCallback((signal?: AbortSignal) => {
    return listarMinhasSolicitacoes(signal)
      .then((dados) => {
        const ordenadas = [...dados].sort(
          (a, b) => new Date(b.criadoEm).getTime() - new Date(a.criadoEm).getTime()
        );
        if (!signal?.aborted) setSolicitacoes(ordenadas);
      })
      .catch((erroBusca: unknown) => {
        if (signal?.aborted || (erroBusca instanceof Error && erroBusca.name === "AbortError")) return;
        setErro(mensagemErro(erroBusca));
        setSolicitacoes([]);
      })
      .finally(() => {
        if (!signal?.aborted) setCarregando(false);
      });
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
        item.nomeMaquina,
        String(item.maquinaId),
        formatarTipo(item.tipo),
      ];

      const correspondeBusca =
        !termo ||
        camposBusca.some((campo) =>
          String(campo ?? "").toLocaleLowerCase("pt-BR").includes(termo)
        );

      const correspondeTipo = !tipoSelecionado || normalizar(item.tipo) === tipoSelecionado;
      const correspondeData = estaNoPeriodo(item.criadoEm, dataInicio, dataFinal);

      return correspondeBusca && correspondeTipo && correspondeData;
    });
  }, [busca, dataFinal, dataInicio, solicitacoes, tipoSelecionado]);

  const totalPaginas = Math.max(1, Math.ceil(filtradas.length / ITENS_POR_PAGINA));
  const paginaAtual = Math.min(pagina, totalPaginas);
  const inicioLista = (paginaAtual - 1) * ITENS_POR_PAGINA;
  const exibidas = filtradas.slice(inicioLista, inicioLista + ITENS_POR_PAGINA);
  const paginasVisiveis = gerarPaginas(totalPaginas, paginaAtual);

  const idSolicitacaoAberta = solicitacaoAberta?.id ?? null;

  useEffect(() => {
    if (idSolicitacaoAberta === null) return;

    const controller = new AbortController();
    listarAnexosSolicitacao(idSolicitacaoAberta, controller.signal)
      .then((dados) => {
        if (!controller.signal.aborted) setAnexosCard(dados);
      })
      .catch((erroAnexo: unknown) => {
        if (erroAnexo instanceof Error && erroAnexo.name === "AbortError") return;
        if (!controller.signal.aborted) {
          setErroAnexos("Não foi possível carregar as evidências desta solicitação.");
        }
      })
      .finally(() => {
        if (!controller.signal.aborted) setCarregandoAnexos(false);
      });

    return () => controller.abort();
  }, [idSolicitacaoAberta]);

  useEffect(() => {
    if (idSolicitacaoAberta === null) return;

    const botaoStatus = botaoStatusRef.current;
    botaoFecharRef.current?.focus();

    function navegarNoCard(evento: KeyboardEvent) {
      if (evento.key === "Escape") {
        setSolicitacaoAberta(null);
        return;
      }
      if (evento.key !== "Tab") return;

      const controles = cardRef.current?.querySelectorAll<HTMLElement>("button:not(:disabled), a[href]");
      if (!controles?.length) return;
      const primeiro = controles[0];
      const ultimo = controles[controles.length - 1];
      const foco = document.activeElement;
      if (!cardRef.current?.contains(foco) || foco === (evento.shiftKey ? primeiro : ultimo)) {
        evento.preventDefault();
        (evento.shiftKey ? ultimo : primeiro).focus();
      }
    }

    const overflowAnterior = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    document.addEventListener("keydown", navegarNoCard);

    return () => {
      document.body.style.overflow = overflowAnterior;
      document.removeEventListener("keydown", navegarNoCard);
      botaoStatus?.focus({ preventScroll: true });
    };
  }, [idSolicitacaoAberta]);

  function fecharCard() {
    setSolicitacaoAberta(null);
  }

  function abrirCard(item: Solicitacao, botao: HTMLButtonElement) {
    if (String(solicitacaoAberta?.id ?? "") === String(item.id)) {
      fecharCard();
      return;
    }

    botaoStatusRef.current = botao;
    setAnexosCard([]);
    setErroAnexos(null);
    setCarregandoAnexos(true);
    setErroCancelamento(null);
    setSolicitacaoAberta(item);
  }

  async function cancelarSolicitacaoAberta() {
    const solicitacao = solicitacaoAberta;

    if (
      !solicitacao ||
      normalizar(solicitacao.status) !== "EM_ANALISE" ||
      cancelandoSolicitacao
    ) {
      return;
    }


    setCancelandoSolicitacao(true);
    setErroCancelamento(null);

    try {
      const solicitacaoAtualizada = await cancelarSolicitacaoApi(solicitacao.id);

      // Atualiza o status na tabela sem precisar recarregar a página.
      setSolicitacoes((anteriores) =>
        anteriores.map((item) =>
          String(item.id) === String(solicitacaoAtualizada.id)
            ? { ...item, ...solicitacaoAtualizada }
            : item
        )
      );

      // Atualiza também o card que está aberto, fazendo o botão desaparecer.
      setSolicitacaoAberta((atual) =>
        atual && String(atual.id) === String(solicitacaoAtualizada.id)
          ? { ...atual, ...solicitacaoAtualizada }
          : atual
      );
    } catch (erro) {
      setErroCancelamento(
        erro instanceof Error
          ? erro.message
          : "Não foi possível cancelar a solicitação. Tente novamente."
      );
    } finally {
      setCancelandoSolicitacao(false);
    }
  }

  function atualizarFiltro(acao: () => void) {
    acao();
    setPagina(1);
    fecharCard();
  }

  const primeiroRegistro = filtradas.length === 0 ? 0 : inicioLista + 1;
  const ultimoRegistro = Math.min(inicioLista + ITENS_POR_PAGINA, filtradas.length);

  function renderizarCardFlutuante() {
    if (!solicitacaoAberta) return null;

    const status = obterStatus(solicitacaoAberta.status);
    const numero = solicitacaoAberta.numero?.trim() || String(solicitacaoAberta.id);
    const nomeMaquina = solicitacaoAberta.nomeMaquina?.trim()
      || `Máquina #${solicitacaoAberta.maquinaId}`;
    const responsavel = solicitacaoAberta.nomeResponsavel?.trim() || "Aguardando definição";
    const detalheCancelamento = solicitacaoAberta.motivoCancelamento?.trim();
    const solucao = (
      solicitacaoAberta.solucaoAplicada || solicitacaoAberta.parecerTecnico || ""
    ).trim();
    const statusNormalizado = normalizar(solicitacaoAberta.status);
    const mostrarMotivo = statusNormalizado === "CANCELADA" || statusNormalizado === "CANCELADO";
    const mostrarSolucao = statusNormalizado === "CONCLUIDA" || statusNormalizado === "CONCLUIDO";

    return createPortal(
      <div
        className={styles.overlayCard}
        onClick={fecharCard}
        role="presentation"
      >
        <section
          id="card-solicitacao-flutuante"
          className={styles.cardFlutuante}
          ref={cardRef}
          onClick={(evento) => evento.stopPropagation()}
          role="dialog"
          aria-modal="true"
          aria-labelledby="titulo-card-solicitacao"
          aria-describedby="descricao-card-solicitacao"
        >
          <header className={styles.cardCabecalho}>
            <div className={styles.tituloCard}>
              <span className={styles.iconeCard}>
                <IconeDocumento 
                  width={40}
                  height={40}
                  strokeWidth={35}
                />
              </span>
              <h2 id="titulo-card-solicitacao">Solicitação #{numero}</h2>
            </div>
            <span className={`${styles.badgeCard} ${status.classe}`}>
              <IconeStatus status={solicitacaoAberta.status} />
              {status.rotulo}
            </span>
            <button
              ref={botaoFecharRef}
              type="button"
              className={styles.fecharCard}
              onClick={fecharCard}
              aria-label="Fechar detalhes"
            >
              <X size={22} aria-hidden="true" />
            </button>
          </header>

          <div className={styles.corpoCard}>
            <div className={styles.informacoesCard}>
              <div className={styles.metadadosCard}>
                <div className={styles.metadado}>
                  <div className="flex gap-1.5 items-center">
                    <IconeMaquinaCard width={20} height={20}/>
                    <span className={styles.rotuloMeta}>Máquina</span>
                  </div>
                  <strong>{nomeMaquina}</strong>
                </div>
                <div className={styles.metadado}>
                  <div className="flex gap-1.5 items-center">
                    <IconeCalendarioCard width={20} height={20}/>
                    <span className={styles.rotuloMeta}>Data da solicitação</span>
                  </div>
                  <strong>{formatarData(solicitacaoAberta.criadoEm, true)}</strong>
                </div>
                <div className={`${styles.metadado} ${styles.responsavelCard}`}>
                  <span className={styles.rotuloMeta}>Responsável</span>
                  <strong>{responsavel}</strong>
                </div>
              </div>

              <div className={styles.blocoTexto}>
                <h3>Descrição</h3>
                <p id="descricao-card-solicitacao">{solicitacaoAberta.descricao || "Descrição não informada."}</p>
              </div>

              {mostrarMotivo && detalheCancelamento && (
                <div className={styles.blocoTexto}>
                  <h3>Motivo do cancelamento</h3>
                  <p>{detalheCancelamento}</p>
                </div>
              )}

              {mostrarSolucao && solucao && (
                <div className={styles.blocoTexto}>
                  <h3>Solução aplicada</h3>
                  <p>{solucao}</p>
                </div>
              )}
            </div>

            <aside className={styles.evidencias} aria-label={`Evidências da solicitação ${numero}`}>
              <h3>Evidências</h3>
              {carregandoAnexos ? (
                <div className={styles.gradeEvidencias} role="status">
                  <span className={styles.somenteLeitor}>Carregando evidências...</span>
                  <span className={`${styles.linkEvidencia} ${styles.esqueleto}`} aria-hidden="true" />
                  <span className={`${styles.linkEvidencia} ${styles.esqueleto}`} aria-hidden="true" />
                </div>
              ) : erroAnexos ? (
                <div className={styles.semEvidencias}>{erroAnexos}</div>
              ) : anexosCard.length > 0 ? (
                <div className={styles.gradeEvidencias}>
                  {anexosCard.map((anexo) => (
                    <a
                      className={styles.linkEvidencia}
                      href={anexo.url}
                      target="_blank"
                      rel="noreferrer"
                      key={String(anexo.id)}
                      title="Abrir evidência em uma nova aba"
                    >
                      {eImagem(anexo.url) ? (
                        <Image
                          src={anexo.url}
                          alt={`Evidência da solicitação ${numero}`}
                          width={256}
                          height={144}
                          unoptimized
                        />
                      ) : (
                        <span className={styles.arquivoEvidencia}>Abrir arquivo</span>
                      )}
                    </a>
                  ))}
                </div>
              ) : (
                <div className={styles.semEvidencias}>Nenhuma evidência anexada.</div>
              )}

              {statusNormalizado === "EM_ANALISE" && (
                <div className={styles.acoesSolicitacao}>
                  <button
                    type="button"
                    className={styles.botaoCancelarSolicitacao}
                    onClick={() => void cancelarSolicitacaoAberta()}
                    disabled={cancelandoSolicitacao}
                  >
                    {cancelandoSolicitacao ? "Cancelando..." : "Cancelar Solicitação"}
                  </button>

                  {erroCancelamento && (
                    <p className={styles.erroCancelamento} role="alert">
                      {erroCancelamento}
                    </p>
                  )}
                </div>
              )}
            </aside>
          </div>
        </section>
      </div>,
      document.body
    );
  }

  return (
    <section className={styles.painel} aria-labelledby="titulo-minhas-solicitacoes">
      <header className={styles.cabecalho}>
        <div className={styles.iconeCabecalho} aria-hidden="true">
          <IconeSolicitacoes 
            color="#000000"
            width={25}
            height={30}
          />
        </div>
        <div className="self-center">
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
          <span>Data inicial</span>
          <input
            aria-label="Data inicial"
            type="date"
            value={dataInicio}
            max={dataFinal || undefined}
            onChange={(evento) => atualizarFiltro(() => setDataInicio(evento.target.value))}
          />
        </label>

        <label className={styles.campoData}>
          <span>Data final</span>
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
              <option key={tipo} value={tipo}>{formatarTipo(tipo)}</option>
            ))}
          </select>
        </label>
      </div>

      {erro ? (
        <div className={styles.mensagemErro} role="alert">
          <p>{erro}</p>
          <button type="button" onClick={() => {
            setErro(null);
            setCarregando(true);
            void carregarSolicitacoes();
          }}>Tentar novamente</button>
        </div>
      ) : carregando ? (
        <EsqueletoSolicitacoes />
      ) : (
        <div className={styles.tabelaArea}>
          <div className={styles.rolagem}>
            <table className={styles.tabela} role="table" aria-label="Solicitações">
              <thead role="rowgroup">
                <tr role="row">
                  <th scope="col" role="columnheader">Tipo</th>
                  <th scope="col" role="columnheader">Descrição</th>
                  <th scope="col" role="columnheader">Data</th>
                  <th scope="col" role="columnheader">Responsável</th>
                  <th scope="col" role="columnheader">Status</th>
                </tr>
              </thead>
              <tbody role="rowgroup">
                {exibidas.map((item) => {
                  const status = obterStatus(item.status);
                  const responsavel = item.nomeResponsavel?.trim() || "Aguardando definição";
                  const id = String(item.id);
                  const aberto = String(solicitacaoAberta?.id ?? "") === id;

                  return (
                    <tr key={id} role="row">
                      <td className={styles.tipo} role="cell">{formatarTipo(item.tipo)}</td>
                      <td className={styles.descricao} role="cell" title={item.descricao}>
                        <span className={styles.textoDescricao}>{item.descricao || "Sem descrição"}</span>
                      </td>
                      <td className={styles.data} role="cell">
                        <CalendarDays className={styles.iconeMetadado} size={16} aria-hidden="true" />
                        <span>{formatarData(item.criadoEm)}</span>
                      </td>
                      <td className={styles.responsavel} role="cell">
                        <UserRound className={styles.iconeMetadado} size={16} aria-hidden="true" />
                        <span>{responsavel}</span>
                      </td>
                      <td className={styles.celulaStatus} role="cell">
                        <button
                          className={`${styles.status} ${status.classe} ${aberto ? styles.statusAberto : ""}`}
                          type="button"
                          onClick={(evento) => abrirCard(item, evento.currentTarget)}
                          aria-expanded={aberto}
                          aria-haspopup="dialog"
                          aria-controls={aberto ? "card-solicitacao-flutuante" : undefined}
                          aria-label={`Abrir detalhes da solicitação ${item.numero || item.id}, status ${status.rotulo}`}
                          title="Clique para visualizar os detalhes desta solicitação"
                        >
                          {status.rotulo}
                          <span className={styles.setaStatus} aria-hidden="true"><IconeSetaDireita color="#000000" width={15}></IconeSetaDireita></span>
                        </button>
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
              <span>Mostrando {primeiroRegistro} a {ultimoRegistro} de {filtradas.length} registros</span>
              <nav className={styles.paginacao} aria-label="Paginação das solicitações">
                <button
                  type="button"
                  onClick={() => { setPagina((atual) => Math.max(1, atual - 1)); fecharCard(); }}
                  disabled={paginaAtual === 1}
                  aria-label="Página anterior"
                ><IconeSetaEsquerda color="#555555" width={15}></IconeSetaEsquerda></button>

                {paginasVisiveis.map((numero, indice) =>
                  numero === "..." ? (
                    <span className={styles.reticencias} key={`reticencias-${indice}`} aria-hidden="true">...</span>
                  ) : (
                    <button
                      type="button"
                      key={numero}
                      onClick={() => { setPagina(numero); fecharCard(); }}
                      aria-current={numero === paginaAtual ? "page" : undefined}
                    >{numero}</button>
                  )
                )}

                <button
                  type="button"
                  onClick={() => { setPagina((atual) => Math.min(totalPaginas, atual + 1)); fecharCard(); }}
                  disabled={paginaAtual === totalPaginas}
                  aria-label="Próxima página"
                ><IconeSetaDireita color="#555555" width={15}></IconeSetaDireita></button>
              </nav>
            </footer>
          )}
        </div>
      )}

      {solicitacaoAberta && renderizarCardFlutuante()}
    </section>
  );
}
