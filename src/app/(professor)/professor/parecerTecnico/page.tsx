"use client";

import { FormEvent, useCallback, useEffect, useState, useSyncExternalStore } from "react";
import { createPortal } from "react-dom";
import styles from "./page.module.css";
import { solicitacoesService } from "../solicitacoes/solicitacoesService";
import { authService } from "@/features/auth";

const noopSubscribe = () => () => {};

export interface SolicitacaoItem {
  id: number | string;
  tipo: string;
  descricao: string;
  data: string;
  responsavel: string;
  status: string;
  prioridade?: string;
  tipoOriginal?: string;
}

type TipoFeedback = "feedbackVerde" | "feedbackLaranja" | "feedbackVermelho";

interface MensagemFeedback {
  tipo: TipoFeedback;
  texto: string;
}

export function obterInfoStatus(status: string) {
  const norm = (status || "").trim().toUpperCase().replace(/\s+/g, "_");
  if (norm.includes("ANALISE") || norm.includes("ANÁLISE")) {
    return {
      classe: styles.statusAmarelo,
      rotulo: "Em análise",
    };
  }
  if (norm.includes("MANUTENCAO") || norm.includes("MANUTENÇÃO")) {
    return {
      classe: styles.statusLaranja,
      rotulo: "Em manutenção",
    };
  }
  if (norm.includes("CONCLUID") || norm.includes("CONCLUÍD")) {
    return {
      classe: styles.statusVerde,
      rotulo: "Concluído",
    };
  }
  if (norm.includes("CANCELAD")) {
    return {
      classe: styles.statusVermelho,
      rotulo: "Cancelado",
    };
  }
  return {
    classe: styles.statusPadrao,
    rotulo: status || "Pendente",
  };
}

function formatarTipo(tipo?: string) {
  if (!tipo) return "Solicitação";
  return tipo
    .replace(/_/g, " ")
    .toLocaleLowerCase("pt-BR")
    .replace(/(^| )\p{L}/gu, (letra) => letra.toLocaleUpperCase("pt-BR"));
}

function formatarData(dataIso?: string) {
  if (!dataIso) return "-";
  const data = new Date(dataIso);
  if (Number.isNaN(data.getTime())) return dataIso;
  return data.toLocaleDateString("pt-BR", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
  });
}

function IconeEngrenagem() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <circle cx="12" cy="12" r="3" />
      <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z" />
    </svg>
  );
}

function IconeParecer() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
      <polyline points="14 2 14 8 20 8" />
      <line x1="16" y1="13" x2="8" y2="13" />
      <line x1="16" y1="17" x2="8" y2="17" />
      <polyline points="10 9 9 9 8 9" />
    </svg>
  );
}

function IconeAlvo() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <circle cx="12" cy="12" r="10" />
      <circle cx="12" cy="6" r="1" />
      <circle cx="12" cy="12" r="4" />
    </svg>
  );
}

function IconeMegafone() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="m3 11 18-5v12L3 14v-3z" />
      <path d="M11.6 16.8a3 3 0 1 1-5.8-1.6" />
    </svg>
  );
}

function IconeMonitor() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="2" y="3" width="20" height="14" rx="2" ry="2" />
      <line x1="8" y1="21" x2="16" y2="21" />
      <line x1="12" y1="17" x2="12" y2="21" />
    </svg>
  );
}

function IconeCheck() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <polyline points="20 6 9 17 4 12" />
    </svg>
  );
}

export default function ParecerTecnicoPage() {
  const [modalAberto, setModalAberto] = useState(false);
  const [solicitacaoSelecionada, setSolicitacaoSelecionada] = useState<SolicitacaoItem | null>(null);
  const [solicitacoes, setSolicitacoes] = useState<SolicitacaoItem[]>([]);
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState<string | null>(null);

  const [parecer, setParecer] = useState("");
  const [acoesCorretivas, setAcoesCorretivas] = useState("");
  const [acoesPreventivas, setAcoesPreventivas] = useState("");
  const [statusMaquina, setStatusMaquina] = useState("EM_MANUTENCAO");
  const [enviando, setEnviando] = useState(false);
  const [feedback, setFeedback] = useState<MensagemFeedback | null>(null);

  const montado = useSyncExternalStore(noopSubscribe, () => true, () => false);

  // Carrega as solicitações reais da API
  const carregarSolicitacoes = useCallback(async () => {
    setCarregando(true);
    setErro(null);
    try {
      const [resultadoSolicitacoes, resultadoAtendimentos] = await Promise.allSettled([
        solicitacoesService.listarSolicitacoes(),
        solicitacoesService.listarAtendimentos(),
      ]);

      if (resultadoSolicitacoes.status === "rejected") {
        throw new Error(
          resultadoSolicitacoes.reason instanceof Error
            ? resultadoSolicitacoes.reason.message
            : "Não foi possível carregar as solicitações da API."
        );
      }

      const mapaResponsaveis = new Map<string, string>();
      if (resultadoAtendimentos.status === "fulfilled" && Array.isArray(resultadoAtendimentos.value)) {
        for (const a of resultadoAtendimentos.value) {
          if (a.solicitacaoId) {
            mapaResponsaveis.set(String(a.solicitacaoId), a.nomeResponsavel);
          }
        }
      }

      const listaApi = resultadoSolicitacoes.value || [];
      const mapeadas: SolicitacaoItem[] = listaApi.map((s, idx) => ({
        id: s.id,
        tipo: s.numero || (s.tipo ? formatarTipo(s.tipo) : `Solicitação ${idx + 1}`),
        descricao: s.descricao || formatarTipo(s.tipo) || "Sem descrição",
        data: formatarData(s.criadoEm),
        responsavel: mapaResponsaveis.get(String(s.id)) || "Não atribuído",
        status: s.status || "EM_ANALISE",
        prioridade: s.prioridade || "MEDIA",
        tipoOriginal: s.tipo || "Geral",
      }));

      setSolicitacoes(mapeadas);
    } catch (err) {
      setErro(err instanceof Error ? err.message : "Erro ao carregar solicitações.");
      setSolicitacoes([]);
    } finally {
      setCarregando(false);
    }
  }, []);

  useEffect(() => {
    void Promise.resolve().then(carregarSolicitacoes);
  }, [carregarSolicitacoes]);

  // Fecha o modal ao pressionar Escape
  useEffect(() => {
    function aoPressionarTecla(e: KeyboardEvent) {
      if (e.key === "Escape" && modalAberto) {
        setModalAberto(false);
      }
    }
    window.addEventListener("keydown", aoPressionarTecla);
    return () => window.removeEventListener("keydown", aoPressionarTecla);
  }, [modalAberto]);

  function selecionarSolicitacao(item: SolicitacaoItem) {
    setSolicitacaoSelecionada(item);
    setModalAberto(false);
    setFeedback(null);
  }

  async function concluir(evento: FormEvent<HTMLFormElement>) {
    evento.preventDefault();

    if (!solicitacaoSelecionada) {
      setFeedback({
        tipo: "feedbackLaranja",
        texto: "Escolha uma solicitação para registrar o parecer.",
      });
      return;
    }

    if (!parecer.trim()) {
      setFeedback({
        tipo: "feedbackLaranja",
        texto: "Preencha o parecer técnico antes de concluir.",
      });
      return;
    }

    if (!acoesCorretivas.trim()) {
      setFeedback({
        tipo: "feedbackLaranja",
        texto: "Preencha as ações corretivas antes de concluir.",
      });
      return;
    }

    if (!acoesPreventivas.trim()) {
      setFeedback({
        tipo: "feedbackLaranja",
        texto: "Preencha as ações preventivas antes de concluir.",
      });
      return;
    }

    setEnviando(true);
    setFeedback(null);

    try {
      const token = authService.getToken();
      const solicitacaoIdNumerico = Number(solicitacaoSelecionada.id);

      const payload = {
        solicitacaoId: solicitacaoIdNumerico,
        dataFim: new Date().toISOString(),
        nomeResponsavel:
          solicitacaoSelecionada.responsavel && solicitacaoSelecionada.responsavel !== "Não atribuído"
            ? solicitacaoSelecionada.responsavel
            : "Professor Responsável",
        prioridade: solicitacaoSelecionada.prioridade || "MEDIA",
        categoriaTecnica: (solicitacaoSelecionada.tipoOriginal || solicitacaoSelecionada.tipo || "Geral").slice(0, 50),
        status: "Concluído",
        parecerTecnico: parecer.trim(),
        acoesPreventivas: acoesPreventivas.trim(),
        acoesCorretivas: acoesCorretivas.trim(),
        statusMaquina,
      };

      const resposta = await fetch("/api/backend/atendimentos", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          ...(token ? { Authorization: `Bearer ${token}` } : {}),
        },
        body: JSON.stringify(payload),
      });

      if (resposta.status === 201 || (resposta.ok && resposta.status < 300)) {
        setFeedback({
          tipo: "feedbackVerde",
          texto: "Parecer técnico concluído e gravado com sucesso no banco!",
        });
        setParecer("");
        setAcoesCorretivas("");
        setAcoesPreventivas("");
        // Recarrega as solicitações para atualizar o status na lista
        void Promise.resolve().then(carregarSolicitacoes);
        return;
      }

      const detalheTexto = (await resposta.text().catch(() => "")).trim();

      if (resposta.status === 401) {
        setFeedback({
          tipo: "feedbackVermelho",
          texto: "Erro 401: Sessão expirada ou não autenticado. Faça login novamente.",
        });
        return;
      }

      if (resposta.status === 403) {
        setFeedback({
          tipo: "feedbackVermelho",
          texto: "Erro 403: Acesso negado. Apenas professores podem registrar atendimento.",
        });
        return;
      }

      if (resposta.status >= 500) {
        setFeedback({
          tipo: "feedbackVermelho",
          texto: `Erro ${resposta.status}: Falha interna no servidor do back-end.`,
        });
        return;
      }

      // Erros 400 ou outros avisos de validação
      setFeedback({
        tipo: "feedbackLaranja",
        texto: detalheTexto
          ? `Erro ${resposta.status}: ${detalheTexto}`
          : `Erro ${resposta.status}: Dados inválidos ao registrar atendimento.`,
      });
    } catch (err) {
      setFeedback({
        tipo: "feedbackLaranja",
        texto: err instanceof Error ? err.message : "Falha na comunicação com o servidor.",
      });
    } finally {
      setEnviando(false);
    }
  }

  const modalElemento = modalAberto ? (
    <div
      className={styles.modalOverlay}
      onClick={() => setModalAberto(false)}
      role="dialog"
      aria-modal="true"
      aria-label="Escolher solicitação"
    >
      <div
        className={styles.modalConteudo}
        onClick={(e) => e.stopPropagation()}
      >
        <header className={styles.modalTabelaCabecalho}>
          <span className={styles.modalColunaCabecalho}>Tipo</span>
          <span className={styles.modalColunaCabecalho}>Descrição</span>
          <span className={styles.modalColunaCabecalho}>Data</span>
          <span className={styles.modalColunaCabecalho}>Responsável</span>
          <span className={styles.modalColunaCabecalho}>Status</span>
        </header>

        <div className={styles.modalTabelaLinhas}>
          {carregando && (
            <div className={styles.modalMensagem}>
              Carregando solicitações da API...
            </div>
          )}

          {erro && !carregando && (
            <div className={styles.modalMensagemErro}>
              <p>{erro}</p>
              <button
                type="button"
                className={styles.botaoRecarregar}
                onClick={carregarSolicitacoes}
              >
                Tentar novamente
              </button>
            </div>
          )}

          {!carregando && !erro && solicitacoes.length === 0 && (
            <div className={styles.modalMensagem}>
              Nenhuma solicitação encontrada no momento.
            </div>
          )}

          {!carregando &&
            !erro &&
            solicitacoes.map((item) => {
              const infoStatus = obterInfoStatus(item.status);
              return (
                <button
                  type="button"
                  key={item.id}
                  className={styles.modalLinha}
                  onClick={() => selecionarSolicitacao(item)}
                >
                  <span className={styles.colunaTipo}>{item.tipo}</span>
                  <span className={styles.colunaTextoAzul}>{item.descricao}</span>
                  <span className={styles.colunaTextoAzul}>{item.data}</span>
                  <span className={styles.colunaTextoAzul}>{item.responsavel}</span>
                  <span className={styles.colunaStatus}>
                    <span className={`${styles.badgeStatus} ${infoStatus.classe}`}>
                      {infoStatus.rotulo}
                    </span>
                  </span>
                </button>
              );
            })}
        </div>
      </div>
    </div>
  ) : null;

  const infoStatusSelecionado = solicitacaoSelecionada
    ? obterInfoStatus(solicitacaoSelecionada.status)
    : null;

  return (
    <>
      <form className={styles.painel} onSubmit={concluir}>
        {/* Cabeçalho */}
        <header className={styles.cabecalho}>
          <span className={styles.iconeCabecalho}>
            <IconeEngrenagem />
          </span>
          <div>
            <h1>Parecer Técnico</h1>
            <p>Registre aqui as alterações/melhorias que tal máquina teve</p>
          </div>
        </header>

        {/* Bloco de opção de solicitação (substituindo o antigo bloco fixo) */}
        <button
          type="button"
          className={styles.seletorSolicitacao}
          onClick={() => setModalAberto(true)}
          aria-haspopup="dialog"
          aria-expanded={modalAberto}
        >
          {solicitacaoSelecionada ? (
            <div className={styles.seletorSelecionado}>
              <strong>{solicitacaoSelecionada.tipo}</strong>
              <span className={styles.seletorDescricao}>- {solicitacaoSelecionada.descricao}</span>
              {infoStatusSelecionado && (
                <span className={`${styles.badgeStatusPequeno} ${infoStatusSelecionado.classe}`}>
                  {infoStatusSelecionado.rotulo}
                </span>
              )}
            </div>
          ) : (
            <span className={styles.seletorPlaceholder}>
              Escolha uma solicitação..
            </span>
          )}
        </button>

        {/* Parecer Técnico */}
        <label className={`${styles.campo} ${styles.parecer}`}>
          <span>
            <IconeParecer />
            Parecer Técnico
          </span>
          <textarea
            placeholder="Diagnóstico técnico do problema identificado..."
            value={parecer}
            onChange={(e) => setParecer(e.target.value)}
          />
        </label>

        {/* Ações Corretivas e Preventivas */}
        <div className={styles.dupla}>
          <label className={styles.campo}>
            <span>
              <IconeAlvo />
              Ações Corretivas
            </span>
            <textarea
              placeholder="O que foi feito para corrigir..."
              value={acoesCorretivas}
              onChange={(e) => setAcoesCorretivas(e.target.value)}
            />
          </label>
          <label className={styles.campo}>
            <span>
              <IconeMegafone />
              Ações Preventivas
            </span>
            <textarea
              placeholder="Recomendações pra evitar recorrência..."
              value={acoesPreventivas}
              onChange={(e) => setAcoesPreventivas(e.target.value)}
            />
          </label>
        </div>

        {/* Rodapé: Novo Status da Máquina e Concluir parecer */}
        <footer className={styles.rodape}>
          <label className={styles.statusMaquina}>
            <span>
              <IconeMonitor />
              Novo Status da Máquina
            </span>
            <select
              value={statusMaquina}
              onChange={(e) => setStatusMaquina(e.target.value)}
            >
              <option value="EM_MANUTENCAO">Em manutenção</option>
              <option value="OPERANDO">Operacional</option>
              <option value="PARADA">Parada</option>
            </select>
          </label>

          <div className={styles.conclusao}>
            {feedback && (
              <p
                role="status"
                className={`${styles.mensagemFeedback} ${styles[feedback.tipo]}`}
              >
                {feedback.texto}
              </p>
            )}

            <button type="submit" disabled={enviando}>
              {enviando ? "Registrando..." : "Concluir parecer"}
              <IconeCheck />
            </button>
          </div>
        </footer>
      </form>

      {/* Modal no meio da tela com fundo embaçado e escuro */}
      {montado && modalElemento ? createPortal(modalElemento, document.body) : null}
    </>
  );
}
