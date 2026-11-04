
"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import styles from "./page.module.css";
import type { ReactNode } from "react";
import IconeMaquinasAtivas from "@/components/layout/IconeMaquinasAtivas";
import IconeSolicitacoesPendentes from "@/components/layout/IconeSolicitacoesPendentes";
import IconeMaquinasParadas from "@/components/layout/IconeMaquinasParadas";
import IconeMaquinaManutencao from "@/components/layout/IconeMaquinaManutencao";
import IconeSelecionarMaquina from "@/components/layout/IconeSelecionarMaquina";
import IconeMapaMaquinas from "@/components/layout/IconeMapaMaquinas";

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
    local?: string;
    tipo?: string;
    descricao?: string;
    imagem?: string;
};

// Estrutura dos indicadores do painel.
type Indicador = {
    titulo: string;
    valor: string;
    descricao: string;
    cor: CorIndicador;
    icone: ReactNode;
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
        local: "Laboratório 02 - Bancada de Motores",
        tipo: "Torno CNC",
        descricao:
            "Equipamento utilizado em atividades práticas de usinagem. Consulte o responsável antes de realizar qualquer intervenção ou manutenção.",
        imagem: "/images/maquinas/evidencia-01.png",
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
        titulo: "Em manutenção",
        valor: "34",
        descricao: "Em atendimento",
        cor: "yellow",
        icone: <IconeMaquinaManutencao />,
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

// Classes específicas do selo de status no card ampliado.
const classesStatusModal: Record<StatusMaquina, string> = {
    ATIVA: styles.modalStatusATIVA ?? "",
    MANUTENCAO: styles.modalStatusMANUTENCAO ?? "",
    PARADA: styles.modalStatusPARADA ?? "",
};

// Nomes apresentados ao usuário.
const nomesStatus: Record<StatusMaquina, string> = {
    ATIVA: "Ativa",
    MANUTENCAO: "Em manutenção",
    PARADA: "Parada",
};

// Ícones apresentados no mapa.
const iconesStatus: Record<StatusMaquina, string> = {
    ATIVA: "",
    MANUTENCAO: "",
    PARADA: "",
};

export default function AlunoPrincipalPage() {
    const [maquinaSelecionada, setMaquinaSelecionada] =
        useState<MaquinaMapa | null>(null);
    const [detalhesAbertos, setDetalhesAbertos] = useState(false);

    // Fecha o card de detalhes com Esc e impede a rolagem do fundo enquanto aberto.
    useEffect(() => {
        if (!detalhesAbertos) return;

        const fecharComEsc = (event: KeyboardEvent) => {
            if (event.key === "Escape") setDetalhesAbertos(false);
        };

        const overflowAnterior = document.body.style.overflow;
        document.body.style.overflow = "hidden";
        window.addEventListener("keydown", fecharComEsc);

        return () => {
            document.body.style.overflow = overflowAnterior;
            window.removeEventListener("keydown", fecharComEsc);
        };
    }, [detalhesAbertos]);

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
                      <div className="flex gap-3 justify-items-center align-middle items-center">
                        <IconeMapaMaquinas />
                        <h2>Mapa de Máquinas</h2>
                      </div>
                        
                        <p className="">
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

                            <div className={styles.detailActions}>
                                <button
                                    type="button"
                                    className={styles.secondaryButton}
                                    onClick={() =>
                                        setMaquinaSelecionada(null)
                                    }
                                >
                                    Voltar ao mapa
                                </button>

                                <button
                                    type="button"
                                    className={styles.detailsButton}
                                    onClick={() => setDetalhesAbertos(true)}
                                >
                                    Ver mais detalhes
                                </button>
                            </div>
                        </>
                    ) : (
                        <>
                            <span className={styles.machineIcon}>
                                <IconeSelecionarMaquina />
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

            {/* Card ampliado de detalhes: abre ao clicar em "Ver mais detalhes". */}
            {detalhesAbertos && maquinaSelecionada && (
                <div
                    className={styles.detailsOverlay}
                    role="presentation"
                    onMouseDown={() => setDetalhesAbertos(false)}
                >
                    <section
                        className={styles.detailsModal}
                        role="dialog"
                        aria-modal="true"
                        aria-labelledby="machine-details-title"
                        onMouseDown={(event) => event.stopPropagation()}
                    >
                        <div className={styles.modalImageWrap}>
                            <Image
                                src={
                                    maquinaSelecionada.imagem ??
                                    "/images/maquinas/sem-imagem.svg"
                                }
                                alt={`Imagem de ${maquinaSelecionada.nome}`}
                                fill
                                sizes="(max-width: 720px) 90vw, 350px"
                                className={styles.modalImage}
                            />
                            <span className={styles.modalId}>
                                ID #{String(maquinaSelecionada.id).padStart(2, "0")}
                            </span>
                        </div>

                        <div className={styles.modalContent}>
                            <button
                                type="button"
                                className={styles.modalClose}
                                aria-label="Fechar detalhes da máquina"
                                onClick={() => setDetalhesAbertos(false)}
                            >
                                ×
                            </button>

                            <div className={styles.modalHeader}>
                                <div className={styles.modalTitleGroup}>
                                    <span className={styles.modalDocumentIcon} aria-hidden="true">
                                        <svg
                                            viewBox="0 0 24 24"
                                            width="24"
                                            height="24"
                                            fill="none"
                                            stroke="currentColor"
                                            strokeWidth="1.8"
                                            strokeLinecap="round"
                                            strokeLinejoin="round"
                                        >
                                            <path d="M6 3.75h9l3 3V20.25H6z" />
                                            <path d="M15 3.75v3h3M9 11h6M9 14.5h6M9 18h4" />
                                        </svg>
                                    </span>
                                    <div>
                                        <h2 id="machine-details-title">Detalhes da Máquina</h2>
                                        <p>
                                            {maquinaSelecionada.local ?? "Localização não informada"}
                                        </p>
                                    </div>
                                </div>

                                <span
                                    className={`${styles.modalStatus} ${classesStatusModal[maquinaSelecionada.status]}`}
                                >
                                    {nomesStatus[maquinaSelecionada.status]}
                                </span>
                            </div>

                            <p className={styles.modalType}>
                                <strong>Tipo:</strong> {maquinaSelecionada.tipo ?? maquinaSelecionada.nome}
                            </p>

                            <div className={styles.modalDivider} />

                            <p className={styles.modalDescription}>
                                {maquinaSelecionada.descricao ??
                                    "Descrição e informações adicionais deste equipamento ainda não foram cadastradas."}
                            </p>
                        </div>
                    </section>
                </div>
            )}
        </div>
    );
}
