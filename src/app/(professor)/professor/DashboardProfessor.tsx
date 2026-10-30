"use client";

import {
  GraficoBarras,
  GraficoLinha,
  GraficoPizza,
  KpiCard,
} from "@/features/dashboard";
import { useDadosDashboard } from "./useDadosDashboard";
import styles from "./DashboardProfessor.module.css";

<<<<<<< HEAD
=======
function EstadoDados({ titulo, descricao, vazio = false }: {
  titulo: string;
  descricao: string;
  vazio?: boolean;
}) {
  return (
    <article className={styles.estadoDados} role="status">
      <span className={styles.estadoIcone} aria-hidden="true">
        <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
          <path d="M4 19h16M6 15v-4m6 4V5m6 10V8" />
          {!vazio && <path d="m3 3 18 18" />}
        </svg>
      </span>
      <span className={styles.estadoEtiqueta}>{vazio ? "Aguardando registros" : "Dados indisponíveis"}</span>
      <h2>{titulo}</h2>
      <p>{descricao}</p>
      {!vazio && (
        <button className={styles.tentarNovamente} type="button" onClick={() => window.location.reload()}>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M20 7v5h-5M4 17v-5h5" />
            <path d="M6.1 7a7 7 0 0 1 11.6-1L20 9M4 15l2.3 3A7 7 0 0 0 17.9 17" />
          </svg>
          Tentar novamente
        </button>
      )}
    </article>
  );
}

>>>>>>> 3bf653f01a4099d3e4e29df7e680ed35cb348378
function Esqueleto() {
  return (
    <section
      className={styles.dashboard}
      aria-busy="true"
      aria-label="Carregando indicadores"
    >
      <div className={styles.kpis}>
        {[0, 1, 2, 3].map((indice) => (
          <div
            key={indice}
            className={`${styles.esqueleto} ${styles.esqueletoKpi}`}
          />
        ))}
      </div>

      <div className={styles.tendencia}>
        <div className={`${styles.esqueleto} ${styles.esqueletoGrafico}`} />
      </div>

      <div className={styles.linhaInferior}>
        <div className={`${styles.esqueleto} ${styles.esqueletoGrafico}`} />
        <div className={`${styles.esqueleto} ${styles.esqueletoGrafico}`} />
      </div>
    </section>
  );
}

export default function DashboardProfessor() {
<<<<<<< HEAD
  const { resumo, carregando, erro } = useDadosDashboard();
=======
  const { resumo, carregando, erro, solicitacoesDisponiveis, maquinasDisponiveis, atendimentosDisponiveis, semSolicitacoes, semAtendimentos } = useDadosDashboard();
>>>>>>> 3bf653f01a4099d3e4e29df7e680ed35cb348378

  if (carregando || !resumo) return <Esqueleto />;

  const { kpis, serie, categorias, statusEquipamentos } = resumo;

  return (
    <section className={styles.dashboard}>
      {erro && (
<<<<<<< HEAD
        <p className={styles.erro} role="status">
          {erro}
        </p>
      )}

      <div className={styles.kpis}>
=======
        <div className={styles.erro} role="status">
          <span className={styles.avisoIcone} aria-hidden="true">!</span>
          <div><strong>Algumas informações não puderam ser atualizadas</strong><p>{erro}</p></div>
        </div>
      )}

      {solicitacoesDisponiveis ? <div className={styles.kpis}>
>>>>>>> 3bf653f01a4099d3e4e29df7e680ed35cb348378
        <KpiCard
          titulo="Total de chamados"
          valor={kpis.total}
          fundo="#E3EDFF"
          indice={0}
          icone="chamados"
          unidade="chamados"
        />
        <KpiCard
          titulo="Solicitações em Análise"
          valor={kpis.emAnalise}
          fundo="#FBF7D2"
          indice={1}
          icone="analise"
          unidade="solicitações"
        />
        <KpiCard
          titulo="Solicitações em Atendimento"
          valor={kpis.emAtendimento}
          fundo="#FFEACC"
          indice={2}
          icone="atendimento"
          unidade="solicitações"
        />
        <KpiCard
          titulo="Solicitações Concluídas"
          valor={kpis.concluidas}
          fundo="#D0EFCC"
          indice={3}
          icone="concluida"
          unidade="solicitações"
        />
<<<<<<< HEAD
      </div>

      <div className={styles.tendencia}>
        <GraficoLinha pontos={serie} />
      </div>

      <div className={styles.linhaInferior}>
        <GraficoBarras itens={categorias} />
        <GraficoPizza fatias={statusEquipamentos} />
=======
      </div> : <div className={styles.resumoIndisponivel}><span aria-hidden="true">—</span><div><strong>Indicadores de solicitações</strong><p>Os totais serão exibidos quando os dados estiverem disponíveis.</p></div></div>}

      <div className={styles.tendencia}>
        {solicitacoesDisponiveis ? (semSolicitacoes ? <EstadoDados vazio titulo="Sua visão geral começa aqui" descricao="Assim que houver solicitações cadastradas, você poderá acompanhar a evolução mensal dos chamados neste espaço." /> : <GraficoLinha pontos={serie} />) : <EstadoDados titulo="Não foi possível exibir a tendência mensal" descricao="Não conseguimos consultar as solicitações agora. Tente atualizar os dados em alguns instantes." />}
      </div>

      <div className={styles.linhaInferior}>
        {atendimentosDisponiveis ? (semAtendimentos ? <EstadoDados vazio titulo="Ainda não há categorias para mostrar" descricao="Os atendimentos registrados vão compor a distribuição por categoria técnica." /> : <GraficoBarras itens={categorias} />) : <EstadoDados titulo="Categorias técnicas indisponíveis" descricao="Não conseguimos carregar os atendimentos para montar este gráfico." />}
        {maquinasDisponiveis ? (statusEquipamentos.length ? <GraficoPizza fatias={statusEquipamentos} /> : <EstadoDados vazio titulo="Nenhum equipamento por aqui ainda" descricao="Quando houver máquinas cadastradas, a situação de cada equipamento aparecerá neste gráfico." />) : <EstadoDados titulo="Equipamentos indisponíveis" descricao="Não conseguimos consultar a situação dos equipamentos neste momento." />}
>>>>>>> 3bf653f01a4099d3e4e29df7e680ed35cb348378
      </div>
    </section>
  );
}
