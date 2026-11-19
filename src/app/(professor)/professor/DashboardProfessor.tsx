"use client";

import {
  GraficoBarras,
  GraficoLinha,
  GraficoPizza,
  KpiCard,
} from "@/features/dashboard";
import { useDadosDashboard } from "./useDadosDashboard";
import styles from "./DashboardProfessor.module.css";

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
  const { resumo, carregando, erro } = useDadosDashboard();

  if (carregando || !resumo) return <Esqueleto />;

  const { kpis, serie, categorias, statusEquipamentos } = resumo;

  return (
    <section className={styles.dashboard}>
      {erro && (
        <p className={styles.erro} role="status">
          {erro}
        </p>
      )}

      <div className={styles.kpis}>
        <KpiCard
          titulo="Total de chamados em aberto"
          valor={kpis.total}
          fundo="#E3EDFF"
          indice={0}
          icone="chamados"
          unidade="chamados"
          imagem="/images/ok_document.png"
        />
        <KpiCard
          titulo="Solicitações em Análise"
          valor={kpis.emAnalise}
          fundo="#FBF7D2"
          indice={1}
          icone="analise"
          unidade="solicitações"
          imagem="/images/pending_document.png"
        />
        <KpiCard
          titulo="Solicitações em Atendimento"
          valor={kpis.emAtendimento}
          fundo="#FFEACC"
          indice={2}
          icone="atendimento"
          unidade="solicitações"
          imagem="/images/orange_clock.png"
        />
        <KpiCard
          titulo="Solicitações Concluídas"
          valor={kpis.concluidas}
          fundo="#D0EFCC"
          indice={3}
          icone="concluida"
          unidade="solicitações"
          imagem="/images/green_ok.png"
        />
      </div>

      <div className={styles.tendencia}>
        <GraficoLinha pontos={serie} />
      </div>

      <div className={styles.linhaInferior}>
        <GraficoBarras itens={categorias} />
        <GraficoPizza fatias={statusEquipamentos} />
      </div>
    </section>
  );
}
