
"use client";

import { useState } from "react";
import styles from "./page.module.css";

type MaquinaMapa = {
  id: number;
  codigo: string;
  nome: string;
  status: "ATIVA" | "MANUTENCAO" | "PARADA";
  x: string;
  y: string;
};

const maquinas: MaquinaMapa[] = [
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
    icone: "✓",
  },
  {
    titulo: "Solicitações pendentes",
    valor: "6",
    descricao: "Aguardando análise",
    cor: "blue",
    icone: "◷",
  },
  {
    titulo: "Máquinas paradas",
    valor: "2",
    descricao: "Indisponíveis",
    cor: "red",
    icone: "⚠",
  },
  {
    titulo: "Em manutenção",
    valor: "34",
    descricao: "Em atendimento",
    cor: "yellow",
    icone: "⚒",
  },
] as const;

type CorIndicador = (typeof indicadores)[number]["cor"];

type ClasseStatus = MaquinaMapa["status"];

function obterClasse(
  classe: string | undefined,
): string {
  return classe ?? "";
}

export default function AlunoPrincipalPage() {
  const [maquinaSelecionada, setMaquinaSelecionada] =
    useState<MaquinaMapa | null>(null);

  const classesIndicador: Record<CorIndicador, string> = {
    green: obterClasse(styles.green),
    blue: obterClasse(styles.blue),
    red: obterClasse(styles.red),
    yellow: obterClasse(styles.yellow),
  };

  const classesStatus: Record<ClasseStatus, string> = {
    ATIVA: obterClasse(styles.ATIVA),
    MANUTENCAO: obterClasse(styles.MANUTENCAO),
    PARADA: obterClasse(styles.PARADA),
  };

  function obterNomeStatus(status: ClasseStatus) {
    switch (status) {
      case "ATIVA":
        return "Ativa";
      case "MANUTENCAO":
        return "Em manutenção";
      case "PARADA":
        return "Parada";
    }
  }

  function obterIconeStatus(status: ClasseStatus) {
    switch (status) {
      case "ATIVA":
        return "✓";
      case "MANUTENCAO":
        return "⚒";
      case "PARADA":
        return "!";
    }
  }

  return (
    <div className={styles.dashboard}>
      <section className={styles.indicators}>
        {indicadores.map((item) => (
          <article
            key={item.titulo}
            className={`${styles.indicator} ${classesIndicador[item.cor]}`}
          >
            <strong>{item.titulo}</strong>

            <div className={styles.indicatorValue}>
              <span>{item.icone}</span>
              <b>{item.valor}</b>
            </div>

            <small>{item.descricao}</small>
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
                aria-pressed={maquinaSelecionada?.id === maquina.id}
                onClick={() => setMaquinaSelecionada(maquina)}
                className={[
                  styles.machinePin,
                  classesStatus[maquina.status],
                  maquinaSelecionada?.id === maquina.id
                    ? obterClasse(styles.selectedPin)
                    : "",
                ]
                  .filter(Boolean)
                  .join(" ")}
                style={{
                  left: maquina.x,
                  top: maquina.y,
                }}
              >
                {obterIconeStatus(maquina.status)} {maquina.codigo}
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
              <span className={styles.machineIcon}>⚙</span>

              <h2>{maquinaSelecionada.nome}</h2>

              <p>Código: {maquinaSelecionada.codigo}</p>

              <span
                className={`${styles.status} ${classesStatus[maquinaSelecionada.status]}`}
              >
                {obterNomeStatus(maquinaSelecionada.status)}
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
              <span className={styles.machineIcon}>⚒</span>
              <h2>Selecione uma máquina</h2>
              <p>
                Clique em um equipamento no mapa para ver
                mais detalhes.
              </p>
            </>
          )}
        </aside>
      </section>
    </div>
  );
}
