"use client";

import { useEffect, useState } from "react";
import { historicoService, type MaquinaHistorico, type SolicitacaoHistorico, type AtendimentoHistorico } from "./historicoService";
import Loading from "./loading";
import styles from "./historico.module.css";

const ROTULOS: Record<string, string> = {
  ATIVA: "Operacional", OPERANDO: "Operacional", EM_ANALISE: "Em análise", EM_MANUTENCAO: "Em manutenção",
  PARADA: "Parada", CONCLUIDO: "Concluída", CONCLUIDA: "Concluída", CANCELADO: "Cancelada",
  BAIXA: "Baixa", MEDIA: "Média", ALTA: "Alta", URGENTE: "Urgente",
};
const rotulo = (valor?: string | null) => valor ? ROTULOS[valor.toUpperCase()] ?? valor.replaceAll("_", " ") : "Não informado";
function classePrioridade(valor: string) {
  switch (valor.toUpperCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "")) {
    case "BAIXA": return styles.prioridadeBaixa;
    case "MEDIA": return styles.prioridadeMedia;
    case "ALTA": return styles.prioridadeAlta;
    case "URGENTE": return styles.prioridadeUrgente;
    default: return styles.prioridadePadrao;
  }
}
function classeStatus(valor: string) {
  const status = valor.toUpperCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replaceAll("_", " ");
  if (status.startsWith("CONCLUID")) return styles.statusConcluido;
  if (status.startsWith("CANCELAD")) return styles.statusCancelado;
  if (status.includes("MANUTEN")) return styles.statusManutencao;
  if (status.includes("ANALISE")) return styles.statusAnalise;
  return styles.statusPadrao;
}
function classeStatusMaquina(valor?: string | null) {
  const status = (valor ?? "")
    .toUpperCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replaceAll("_", " ")
    .trim();

  if (status.includes("MANUTEN")) return styles.statusMaquinaManutencao;

  if (["OPERANDO", "OPERACIONAL", "ATIVA", "DISPONIVEL"].includes(status)) {
    return styles.statusMaquinaOperacional;
  }

  if (["PARADA", "PARADO", "INDISPONIVEL", "INATIVA"].includes(status)) {
    return styles.statusMaquinaParada;
  }

  return styles.statusMaquinaPadrao;
}

const dataHora = (valor?: string | null) => {
  if (!valor) return "";
  const data = new Date(valor);
  return Number.isNaN(data.getTime()) ? "" : data.toLocaleString("pt-BR", { day:"2-digit", month:"2-digit", year:"numeric", hour:"2-digit", minute:"2-digit" });
};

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
        historicoService.listarMaquinas(controller.signal), historicoService.listarSolicitacoes(controller.signal), historicoService.listarAtendimentos(controller.signal),
      ]);
      if (controller.signal.aborted) return;
      if (maquinas.status === "fulfilled") { setEquipamentos(maquinas.value); setEquipamentoSelecionado(maquinas.value[0] ? String(maquinas.value[0].id) : ""); }
      else setErroMaquinas(maquinas.reason instanceof Error ? maquinas.reason.message : "Não foi possível carregar as máquinas.");
      if (chamados.status === "fulfilled") setSolicitacoes(chamados.value);
      else setErroHistorico(chamados.reason instanceof Error ? chamados.reason.message : "Histórico indisponível.");
      if (servicos.status === "fulfilled") setAtendimentos(servicos.value);
      else setErroAtendimentos(servicos.reason instanceof Error ? servicos.reason.message : "Atendimentos indisponíveis.");
      setCarregando(false);
    }
    void carregar();
    return () => controller.abort();
  }, []);

  const maquina = equipamentos.find((item) => String(item.id) === equipamentoSelecionado);
  const historico = solicitacoes.filter((item) => String(item.maquinaId) === equipamentoSelecionado).sort((a,b) => Date.parse(b.criadoEm)-Date.parse(a.criadoEm));
  if (carregando) return <Loading />;

  return <main className={`${styles.pagina} historico-pagina`}>
    <header className={styles.cabecalho}>
      <img
        src="/images/history-icon.svg"
        alt=""
        className={styles.icone}
        aria-hidden="true"
      />

      <div>
        <h1>Histórico de Equipamento</h1>
        <p>Visualize aqui seus históricos</p>
      </div>
    </header>

    <div className={styles.seletor}><label htmlFor="equipamento">Selecionar Equipamento:</label>
      <select id="equipamento" value={equipamentoSelecionado} onChange={(e)=>setEquipamentoSelecionado(e.target.value)} disabled={!equipamentos.length}>
        {!equipamentos.length && <option value="">Nenhum equipamento disponível</option>}
        {equipamentos.map((opcao)=><option key={opcao.id} value={String(opcao.id)}>{opcao.codigo} - {opcao.nome}</option>)}
      </select>
    </div>
    {erroMaquinas && <p className={styles.mensagem} role="alert">{erroMaquinas}</p>}

    {maquina && <section className={styles.maquina} aria-label="Máquina selecionada">
      <img
        src="/images/chip-icon.svg"
        alt=""
        className={styles.maquinaIcone}
        aria-hidden="true"
      />
      <div className={styles.codigoNome}><strong>{maquina.codigo}</strong><strong>{maquina.nome}</strong></div>
      <span className={`${styles.statusMaquina} ${classeStatusMaquina(maquina.status)}`}>{rotulo(maquina.status)}</span>
    </section>}

    {maquina && <>
      <h2 className={styles.contagem}>{erroHistorico ? "Histórico indisponível" : `${historico.length} solicitação(ões) registrada(s)`}</h2>
      {erroHistorico ? <p className={styles.mensagem} role="alert">{erroHistorico}</p> : <div className={styles.lista}>
        {erroAtendimentos && <p className={styles.mensagem} role="alert">{erroAtendimentos}</p>}
        {!historico.length && <p className={styles.mensagem}>Nenhuma solicitação registrada para este equipamento.</p>}
        {historico.map((solicitacao)=>{
          const registros=atendimentos.filter((item)=>String(item.solicitacaoId)===String(solicitacao.id)).sort((a,b)=>Date.parse(b.dataInicio)-Date.parse(a.dataInicio));
          const atendimento=registros[0];
          const finalizada=atendimento?.dataFim;
          return <article className={styles.solicitacao} key={solicitacao.id}>
            <div className={styles.solTopo}>
              <span className={`${styles.badge} ${styles.textoStatus} ${classeStatus(solicitacao.status)}`}>{rotulo(solicitacao.status)}</span>
              <span className={`${styles.badge} ${classePrioridade(solicitacao.prioridade)}`} style={{ color: "#fff", WebkitTextFillColor: "#fff" }}>{rotulo(solicitacao.prioridade)}</span>
              <span className={`${styles.badge} ${styles.categoria}`}>{rotulo(atendimento?.categoriaTecnica || solicitacao.tipo)}</span>
              {atendimento?.nomeResponsavel && <span className={styles.responsavel}>Téc. {atendimento.nomeResponsavel}</span>}
              <time className={styles.data}>{dataHora(solicitacao.criadoEm)}</time>
            </div>
            <h3 className={styles.rotuloRelato}>Relato</h3><p className={styles.textoRelato}>{solicitacao.descricao}</p>
            <div className={styles.parecer}><h3>Parecer Técnico</h3>
              {atendimento?.parecerTecnico && <strong>{atendimento.parecerTecnico}</strong>}
              {atendimento?.acoesCorretivas && <p><span>Corretiva:</span> {atendimento.acoesCorretivas}</p>}
              {atendimento?.acoesPreventivas && <p><span>Preventiva:</span> {atendimento.acoesPreventivas}</p>}
              {!atendimento?.parecerTecnico && !atendimento?.acoesCorretivas && !atendimento?.acoesPreventivas && <p>Ainda não registrado.</p>}
              {finalizada && <p className={styles.encerrado}>Encerrado em {dataHora(finalizada)}</p>}
            </div>
          </article>;
        })}
      </div>}
    </>}
  </main>;
}
