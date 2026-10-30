<<<<<<< HEAD
"use client";

import { useState } from "react";
import type { Maquina } from "@/features/maquinas";
import styles from "./page.module.css";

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
              <span className={styles.machineIcon}>⚙</span>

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
              <span className={styles.machineIcon}>⚒</span>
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
=======

"use client";

import { useState } from "react";
import styles from "./page.module.css";

// Status permitidos para uma máquina.
type StatusMaquina = "ATIVA" | "MANUTENCAO" | "PARADA";

// Cores utilizadas nos indicadores.
type CorIndicador = "green" | "blue" | "red" | "yellow";

// Estrutura das máquinas exibidas no mapa.
type MaquinaMapa = {
    id: number;
    codigo: string;
    nome: string;
    status: StatusMaquina;
    x: string;
    y: string;
};

// Estrutura dos indicadores do painel.
type Indicador = {
    titulo: string;
    valor: string;
    descricao: string;
    cor: CorIndicador;
    icone: string;
};

// Máquinas demonstrativas do mapa.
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

// Indicadores do painel.
const indicadores: Indicador[] = [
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
];

// Classes CSS dos indicadores.
const classesIndicador: Record<CorIndicador, string> = {
    green: styles.green ?? "",
    blue: styles.blue ?? "",
    red: styles.red ?? "",
    yellow: styles.yellow ?? "",
};

// Classes CSS dos status das máquinas.
const classesStatus: Record<StatusMaquina, string> = {
    ATIVA: styles.ATIVA ?? "",
    MANUTENCAO: styles.MANUTENCAO ?? "",
    PARADA: styles.PARADA ?? "",
};

// Nomes apresentados ao usuário.
const nomesStatus: Record<StatusMaquina, string> = {
    ATIVA: "Ativa",
    MANUTENCAO: "Em manutenção",
    PARADA: "Parada",
};

// Ícones apresentados no mapa.
const iconesStatus: Record<StatusMaquina, string> = {
    ATIVA: "✓",
    MANUTENCAO: "⚒",
    PARADA: "!",
};

export default function AlunoPrincipalPage() {
    const [maquinaSelecionada, setMaquinaSelecionada] =
        useState<MaquinaMapa | null>(null);

    return (
        <div className={styles.dashboard}>

            {/* Indicadores do painel */}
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
                            <small>{item.descricao}</small>
                        </div>
                    </article>
                ))}
            </section>

            {/* Seção principal das máquinas */}
            <section className={styles.machineSection}>

                {/* Mapa */}
                <div className={styles.mapCard}>
                    <div className={styles.sectionHeader}>
                        <h2>Mapa de Máquinas</h2>
                        <p>
                            Visualize o status das máquinas por aqui.
                        </p>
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
                                aria-pressed={
                                    maquinaSelecionada?.id === maquina.id
                                }
                                onClick={() =>
                                    setMaquinaSelecionada(maquina)
                                }
                                className={[
                                    styles.machinePin,
                                    classesStatus[maquina.status],
                                    maquinaSelecionada?.id === maquina.id
                                        ? styles.selectedPin ?? ""
                                        : "",
                                ].join(" ")}
                                style={{
                                    left: maquina.x,
                                    top: maquina.y,
                                }}
                            >
                                {iconesStatus[maquina.status]}{" "}
                                {maquina.codigo}
                            </button>
                        ))}
                    </div>

                    {/* Legenda */}
                    <div className={styles.legend}>
                        <span>🟢 Ativa</span>
                        <span>🟡 Em manutenção</span>
                        <span>🔴 Parada</span>
                    </div>
                </div>

                {/* Detalhes da máquina selecionada */}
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
                                className={[
                                    styles.status,
                                    classesStatus[maquinaSelecionada.status],
                                ].join(" ")}
                            >
                                {nomesStatus[maquinaSelecionada.status]}
                            </span>

                            <button
                                type="button"
                                className={styles.secondaryButton}
                                onClick={() =>
                                    setMaquinaSelecionada(null)
                                }
                            >
                                Voltar ao mapa
                            </button>
                        </>
                    ) : (
                        <>
                            <span className={styles.machineIcon}>
                                ⚒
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
>>>>>>> 3bf653f01a4099d3e4e29df7e680ed35cb348378
}
