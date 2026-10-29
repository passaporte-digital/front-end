"use client";

import { useState } from "react";
import type { Maquina } from "@/app/(professor)/professor/maquinas/maquina";
import styles from "./page.module.css";
import IconeMaquinasAtivas from "@/components/layout/IconeMaquinasAtivas";
import IconeMaquinasParadas from "@/components/layout/IconeMaquinasParadas";
import IconeSolicitacoesPendentes from "@/components/layout/IconeSolicitacoesPendentes";
import IconeMaquinaManutencao from "@/components/layout/IconeMaquinaManutencao";
import IconeSelecionarMaquina from "@/components/layout/IconeSelecionarMaquina";

const maquinas: Maquina[] = [
  {
    id: 1,
    codigo: "M-01",
    nome: "Torno CNC",
    status: "ATIVA",
    x: "18%",
    y: "25%",
  },
  {
    id: 2,
    codigo: "M-02",
    nome: "Fresadora",
    status: "MANUTENCAO",
    x: "44%",
    y: "34%",
  },
  {
    id: 3,
    codigo: "M-03",
    nome: "Centro de usinagem",
    status: "ATIVA",
    x: "35%",
    y: "69%",
  },
  {
    id: 4,
    codigo: "M-04",
    nome: "Equipamento industrial",
    status: "PARADA",
    x: "78%",
    y: "28%",
  },
];

const indicadores = [
  {
    titulo: "Máquinas ativas",
    valor: "10",
    descricao: "Disponíveis",
    cor: "green",
    icone: <IconeMaquinasAtivas />,
  },
  {
    titulo: "Solicitações pendentes",
    valor: "6",
    descricao: "Aguardando análise",
    cor: "blue",
    icone: <IconeSolicitacoesPendentes />,
  },
  {
    titulo: "Máquinas paradas",
    valor: "2",
    descricao: "Indisponíveis",
    cor: "red",
    icone: <IconeMaquinasParadas />,
  },
  {
    titulo: "Máquina em manutenção",
    valor: "34",
    descricao: "Em manutenção",
    cor: "yellow",
    icone: <IconeMaquinaManutencao />,
  },
];

export default function AlunoPrincipalPage() {
  const [maquinaSelecionada, setMaquinaSelecionada] =
    useState<Maquina | null>(null);

  return (
    <div className={styles.dashboard}>
      <section className={styles.indicators}>
        {indicadores.map((item) => (
          <article
            key={item.titulo}
            className={`${styles.indicator} ${styles[item.cor]}`}
          >
            <strong>{item.titulo}</strong>

            <div className={styles.indicatorValue}>
              <span>{item.icone}</span>
              <b>{item.valor}</b>
              <small>{item.descricao}</small>
            </div>

            
          </article>
        ))}
      </section>

      <section className={styles.machineSection}>
        <div className={styles.mapCard}>
          <div className={styles.sectionHeader}>
            <h2>Mapa de Máquinas</h2>
            <p>Visualize o status das máquinas por aqui.</p>
          </div>

          <div
            className={styles.map}
            role="group"
            aria-label="Mapa interativo das máquinas"
          >
            {maquinas.map((maquina) => (
              <button
                key={maquina.id}
                type="button"
                title={maquina.nome}
                aria-label={`Selecionar ${maquina.codigo}: ${maquina.nome}`}
                onClick={() => setMaquinaSelecionada(maquina)}
                className={[
                  styles.machinePin,
                  styles[maquina.status],
                  maquinaSelecionada?.id === maquina.id
                    ? styles.selectedPin
                    : "",
                ].join(" ")}
                style={{
                  left: maquina.x,
                  top: maquina.y,
                }}
              >
                {maquina.status === "ATIVA" && "✓"}
                {maquina.status === "MANUTENCAO" && "⚒"}
                {maquina.status === "PARADA" && "!"}
                {" "}
                {maquina.codigo}
              </button>
            ))}
          </div>

          <div className={styles.legend}>
            <span>🟢 Ativa</span>
            <span>🟡 Em manutenção</span>
            <span>🔴 Parada</span>
          </div>
        </div>

        <aside className={styles.detailsCard}>
          {maquinaSelecionada ? (
            <>
              <span className={styles.machineIcon}>
              ⚙️
              </span>

              <h2>{maquinaSelecionada.nome}</h2>

              <p>
                Código: {maquinaSelecionada.codigo}
              </p>

              <span
                className={`${styles.status} ${
                  styles[maquinaSelecionada.status]
                }`}
              >
                {maquinaSelecionada.status === "ATIVA" &&
                  "Ativa"}
                {maquinaSelecionada.status === "MANUTENCAO" &&
                  "Em manutenção"}
                {maquinaSelecionada.status === "PARADA" &&
                  "Parada"}
              </span>

              <button
                type="button"
                className={styles.secondaryButton}
                onClick={() => setMaquinaSelecionada(null)}
              >
                Voltar ao mapa
              </button>
            </>
          ) : (
            <>
              <span className={styles.machineIcon}>
                <IconeSelecionarMaquina 
                  size={100}
                />
              </span>
              <h2>Selecione uma máquina</h2>
              <p>
                Clique em um equipamento no mapa
                para ver mais detalhes.
              </p>
            </>
          )}
        </aside>
      </section>
    </div>
  );
}
