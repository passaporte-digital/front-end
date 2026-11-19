"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { createPortal } from "react-dom";
import Loading from "./loading";
import { solicitacoesService, type AtendimentoListagem, type SolicitacaoListagem } from "./solicitacoesService";
import styles from "./page.module.css";
import DetalheSolicitacao from "./DetalheSolicitacao";
import detalheStyles from "./[id]/page.module.css";

const ITENS_POR_PAGINA = 5;

const STATUS: Record<string, { rotulo: string; classe: string }> = {
  EM_ANALISE: { rotulo: "Em análise", classe: styles.statusAnalise },
  "EM ANÁLISE": { rotulo: "Em análise", classe: styles.statusAnalise },
  EM_MANUTENCAO: { rotulo: "Em manutenção", classe: styles.statusManutencao },
  "EM MANUTENÇÃO": { rotulo: "Em manutenção", classe: styles.statusManutencao },
  CONCLUIDO: { rotulo: "Concluída", classe: styles.statusConcluido },
  CONCLUIDA: { rotulo: "Concluída", classe: styles.statusConcluido },
  "CONCLUÍDA": { rotulo: "Concluída", classe: styles.statusConcluido },
  CANCELADO: { rotulo: "Cancelada", classe: styles.statusCancelado },
  CANCELADA: { rotulo: "Cancelada", classe: styles.statusCancelado },
};

function normalizar(valor: string) { return valor.trim().toLocaleUpperCase("pt-BR"); }
function formatarTipo(tipo: string) { return tipo.replace(/_/g, " ").toLocaleLowerCase("pt-BR").replace(/(^| )\p{L}/gu, (letra) => letra.toLocaleUpperCase("pt-BR")); }
function formatarData(data: string) {
  const valor = new Date(data);
  return Number.isNaN(valor.getTime()) ? "Data não informada" : valor.toLocaleString("pt-BR", { day: "2-digit", month: "2-digit", year: "2-digit", hour: "2-digit", minute: "2-digit" });
}
function noPeriodo(data: string, inicio: string, fim: string) {
  const valor = new Date(data);
  if (Number.isNaN(valor.getTime())) return !inicio && !fim;
  return (!inicio || valor >= new Date(`${inicio}T00:00:00`)) && (!fim || valor <= new Date(`${fim}T23:59:59.999`));
}
function textoErro(erro: unknown) { return erro instanceof Error ? erro.message : "Não foi possível carregar as solicitações."; }

export default function SolicitacoesPage() {
  const [solicitacoes, setSolicitacoes] = useState<SolicitacaoListagem[]>([]);
  const [atendimentos, setAtendimentos] = useState<AtendimentoListagem[]>([]);
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState<string | null>(null);
  const [avisoResponsaveis, setAvisoResponsaveis] = useState<string | null>(null);
  const [busca, setBusca] = useState("");
  const [dataInicio, setDataInicio] = useState("");
  const [dataFim, setDataFim] = useState("");
  const [tipo, setTipo] = useState("");
  const [pagina, setPagina] = useState(1);
  const [solicitacaoSelecionada, setSolicitacaoSelecionada] = useState<string | null>(null);
  const [portalPronto, setPortalPronto] = useState(false);

  useEffect(() => setPortalPronto(true), []);

  const carregar = useCallback(async () => {
    setCarregando(true); setErro(null);
    const [resultadoSolicitacoes, resultadoAtendimentos] = await Promise.allSettled([
      solicitacoesService.listarSolicitacoes(), solicitacoesService.listarAtendimentos(),
    ]);
    if (resultadoSolicitacoes.status === "rejected") { setErro(textoErro(resultadoSolicitacoes.reason)); setSolicitacoes([]); }
    else setSolicitacoes(resultadoSolicitacoes.value);
    if (resultadoAtendimentos.status === "fulfilled") { setAtendimentos(resultadoAtendimentos.value); setAvisoResponsaveis(null); }
    else { setAtendimentos([]); setAvisoResponsaveis("Os responsáveis não puderam ser carregados agora."); }
    setCarregando(false);
  }, []);

  useEffect(() => {
    void Promise.resolve().then(carregar);
  }, [carregar]);

  const responsavelPorSolicitacao = useMemo(() => {
    const responsaveis = new Map<string, string>();
    atendimentos.forEach((atendimento) => { if (atendimento.nomeResponsavel?.trim()) responsaveis.set(String(atendimento.solicitacaoId), atendimento.nomeResponsavel.trim()); });
    return responsaveis;
  }, [atendimentos]);
  const tipos = useMemo(() => Array.from(new Set(solicitacoes.map((item) => item.tipo).filter(Boolean))).sort((a, b) => a.localeCompare(b, "pt-BR")), [solicitacoes]);
  const filtradas = useMemo(() => {
    const termo = busca.trim().toLocaleLowerCase("pt-BR");
    return solicitacoes.filter((item) => {
      const statusNormalizado = normalizar(item.status).normalize("NFD").replace(/[\u0300-\u036f]/g, "");
      if (["CONCLUIDO", "CONCLUIDA"].includes(statusNormalizado)) return false;

      const responsavel = responsavelPorSolicitacao.get(String(item.id)) ?? "";
      const encontrada = !termo || [item.numero, item.descricao, responsavel].some((valor) => valor.toLocaleLowerCase("pt-BR").includes(termo));
      return encontrada && (!tipo || item.tipo === tipo) && noPeriodo(item.criadoEm, dataInicio, dataFim);
    }).sort((a, b) => Date.parse(b.criadoEm) - Date.parse(a.criadoEm));
  }, [busca, dataFim, dataInicio, responsavelPorSolicitacao, solicitacoes, tipo]);
  const totalPaginas = Math.max(1, Math.ceil(filtradas.length / ITENS_POR_PAGINA));
  const paginaAtual = Math.min(pagina, totalPaginas);
  const exibidas = filtradas.slice((paginaAtual - 1) * ITENS_POR_PAGINA, paginaAtual * ITENS_POR_PAGINA);
  const redefinirPagina = (acao: () => void) => { acao(); setPagina(1); };

  if (carregando) return <Loading />;
  if (!erro && solicitacoes.length === 0) {
    return <section className={`${styles.painel} solicitacoes-page`} aria-labelledby="titulo-solicitacoes">
      <header className={styles.cabecalho}><svg className={styles.iconeCabecalho} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8l-4-6Z" /><path d="M14 2v6h4M8 12h8M8 16h8" /></svg><div><h1 id="titulo-solicitacoes">Solicitações</h1><p>Visualize todas as solicitações realizadas no sistema</p></div></header>
      <div className={styles.estadoVazio} role="status">
        <span className={styles.iconeVazio} aria-hidden="true">✓</span>
        <h2>Nenhuma solicitação no momento</h2>
        <p>Está tudo funcionando! Quando uma nova solicitação for criada, ela aparecerá aqui.</p>
      </div>
    </section>;
  }
  return <section className={`${styles.painel} solicitacoes-page`} aria-labelledby="titulo-solicitacoes">
    <header className={styles.cabecalho}><svg className={styles.iconeCabecalho} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8l-4-6Z" /><path d="M14 2v6h4M8 12h8M8 16h8" /></svg><div><h1 id="titulo-solicitacoes">Solicitações</h1><p>Visualize todas as solicitações realizadas no sistema</p></div></header>
    {erro ? <div className={styles.mensagemErro} role="alert"><p>{erro}</p><button type="button" onClick={() => void carregar()}>Tentar novamente</button></div> : <>
      <div className={styles.filtros} aria-label="Filtros de solicitações">
        <input type="search" placeholder="Buscar por nome ou solicitação..." value={busca} onChange={(e) => redefinirPagina(() => setBusca(e.target.value))} />
        <label className={`${styles.campoData} ${dataInicio ? styles.campoPreenchido : ""}`}><span>Data Início:</span><input type="date" value={dataInicio} onChange={(e) => redefinirPagina(() => setDataInicio(e.target.value))} /></label>
        <label className={`${styles.campoData} ${dataFim ? styles.campoPreenchido : ""}`}><span>Data Final:</span><input type="date" value={dataFim} onChange={(e) => redefinirPagina(() => setDataFim(e.target.value))} /></label>
        <select value={tipo} onChange={(e) => redefinirPagina(() => setTipo(e.target.value))}><option value="">Todos os tipos de manutenção</option>{tipos.map((opcao) => <option key={opcao} value={opcao}>{formatarTipo(opcao)}</option>)}</select>
      </div>
      {avisoResponsaveis && <p className={styles.aviso} role="status">{avisoResponsaveis}</p>}
      <div className={styles.tabelaArea}><div className={styles.rolagem}><table className={styles.tabela}><thead><tr><th>Tipo</th><th>Descrição</th><th>Data</th><th>Responsável</th><th>Status</th></tr></thead><tbody>{exibidas.map((item) => {
        const status = STATUS[normalizar(item.status)] ?? { rotulo: item.status, classe: styles.statusPadrao };
        const responsavel = responsavelPorSolicitacao.get(String(item.id)) ?? "Não definido";
        return <tr key={String(item.id)}><td>{formatarTipo(item.tipo)}</td><td>{item.descricao}</td><td>{formatarData(item.criadoEm)}</td><td>{responsavel}</td><td><button type="button" onClick={() => setSolicitacaoSelecionada(String(item.id))} className={`${styles.status} ${status.classe}`}>{status.rotulo}<span aria-hidden="true">›</span></button></td></tr>;
      })}</tbody></table>{filtradas.length === 0 && <p className={styles.vazio}>Nenhuma solicitação encontrada com os filtros informados.</p>}</div>
      {filtradas.length > 0 && <footer className={styles.rodapeTabela}><span>Mostrando {(paginaAtual - 1) * ITENS_POR_PAGINA + 1} a {Math.min(paginaAtual * ITENS_POR_PAGINA, filtradas.length)} de {filtradas.length} registros</span><div className={styles.paginacao} aria-label="Paginação"><button type="button" onClick={() => setPagina((atual) => Math.max(1, atual - 1))} disabled={paginaAtual === 1} aria-label="Página anterior">‹</button>{Array.from({ length: totalPaginas }, (_, indice) => indice + 1).map((numero) => <button key={numero} type="button" onClick={() => setPagina(numero)} aria-current={numero === paginaAtual ? "page" : undefined}>{numero}</button>)}<button type="button" onClick={() => setPagina((atual) => Math.min(totalPaginas, atual + 1))} disabled={paginaAtual === totalPaginas} aria-label="Próxima página">›</button></div></footer>}</div>
    </>}
    {portalPronto && solicitacaoSelecionada && createPortal(<div className={detalheStyles.overlay} role="presentation" onMouseDown={() => setSolicitacaoSelecionada(null)}>
      <section className={detalheStyles.modal} role="dialog" aria-modal="true" aria-label="Detalhes da solicitação" onMouseDown={(event) => event.stopPropagation()}>
        <button type="button" className={detalheStyles.fechar} aria-label="Fechar detalhes" onClick={() => setSolicitacaoSelecionada(null)}>×</button>
        <DetalheSolicitacao id={solicitacaoSelecionada} />
      </section>
    </div>, document.body)}
  </section>;
}
