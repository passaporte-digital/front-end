"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import Image from "next/image";
import type { ReactNode } from "react";
import styles from "./page.module.css";
import IconeMaquinasAtivas from "@/components/layout/IconeMaquinasAtivas";
import IconeSolicitacoesPendentes from "@/components/layout/IconeSolicitacoesPendentes";
import IconeMaquinasParadas from "@/components/layout/IconeMaquinasParadas";
import IconeMaquinaManutencao from "@/components/layout/IconeMaquinaManutencao";
import IconeSelecionarMaquina from "@/components/layout/IconeSelecionarMaquina";
import IconeMapaMaquinas from "@/components/layout/IconeMapaMaquinas";
import { maquinaService } from "@/features/maquinas/services/maquina-service";
import type { MaquinaApi } from "@/features/maquinas/services/maquina-service";
import { listarMinhasSolicitacoes } from "@/features/solicitacoes/solicitacao.service";

// Os status da API são convertidos para os nomes usados pela interface.
type StatusMaquina = "ATIVA" | "MANUTENCAO" | "PARADA" | "DESCONHECIDO";
type CorIndicador = "green" | "blue" | "red" | "yellow";
type PosicaoMapa = { x: string; y: string };

type MaquinaMapa = {
    id: number;
    codigo: string;
    nome: string;
    descricao?: string | null;
    status: StatusMaquina;
    x: string;
    y: string;
    imagem?: string;
    // O DTO atual do back-end ainda não possui localização nem tipo separados.
    local?: string;
    tipo?: string;
};

type Indicador = {
    titulo: string;
    valor: string;
    descricao: string;
    cor: CorIndicador;
    icone: ReactNode;
};

/**
 * O DTO atual de MaquinaResponse não possui coordenadas x/y.
 * Por isso, as posições dos marcadores ficam configuradas no front-end,
 * usando o código da máquina como chave. Ajuste os pontos conforme a
 * posição física de cada equipamento no desenho do mapa.
 */
const POSICOES_MAPA: Record<string, PosicaoMapa> = {
    "MOT-001": { x: "15%", y: "72%" },
    "INV-001": { x: "16%", y: "22%" },
    "MAQ-011": { x: "43%", y: "18%" },
    "MAQ-012": { x: "75%", y: "22%" },
    "MAQ-013": { x: "27%", y: "69%" },
    "MAQ-014": { x: "47%", y: "70%" },
    "MAQ-015": { x: "77%", y: "70%" },
};

const POSICOES_RESERVA: PosicaoMapa[] = [
    { x: "18%", y: "25%" },
    { x: "44%", y: "34%" },
    { x: "35%", y: "69%" },
    { x: "78%", y: "28%" },
    { x: "20%", y: "52%" },
    { x: "60%", y: "53%" },
    { x: "84%", y: "78%" },
    { x: "50%", y: "86%" },
];

function normalizarStatus(statusApi: string | null | undefined): StatusMaquina {
    const status = (statusApi ?? "")
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "")
        .trim()
        .toUpperCase()
        .replace(/[\s-]+/g, "_");

    switch (status) {
        case "OPERANDO":
        case "ATIVA":
        case "ATIVO":
        case "DISPONIVEL":
            return "ATIVA";
        case "EM_MANUTENCAO":
        case "MANUTENCAO":
            return "MANUTENCAO";
        case "PARADA":
        case "INOPERANTE":
        case "INDISPONIVEL":
            return "PARADA";
        default:
            return "DESCONHECIDO";
    }
}

function normalizarUrlFoto(urlFoto: string | null | undefined): string | undefined {
    const url = urlFoto?.trim();
    if (!url) return undefined;

    if (/^https?:\/\//i.test(url) || url.startsWith("data:")) {
        return url;
    }

    // Fotos servidas pelo próprio back-end passam pelo mesmo proxy da API.
    if (url.startsWith("/api/backend/")) return url;
    if (url.startsWith("/uploads/")) return `${"/api/backend"}${url}`;
    if (url.startsWith("uploads/")) return `/api/backend/${url}`;

    return url.startsWith("/") ? url : `/api/backend/${url}`;
}

function converterMaquinaApi(
    maquina: MaquinaApi,
    indice: number
): MaquinaMapa {
    const codigo = maquina.codigo?.trim() || `MAQ-${maquina.id}`;
    const posicao = POSICOES_MAPA[codigo] ?? POSICOES_RESERVA[indice % POSICOES_RESERVA.length];

    return {
        id: Number(maquina.id),
        codigo,
        nome: maquina.nome?.trim() || "Máquina sem nome",
        descricao: maquina.descricao,
        status: normalizarStatus(maquina.status),
        imagem: normalizarUrlFoto(maquina.urlFoto),
        tipo: maquina.nome?.trim() || "Não informado",
        ...posicao,
    };
}

const classesIndicador: Record<CorIndicador, string> = {
    green: styles.green ?? "",
    blue: styles.blue ?? "",
    red: styles.red ?? "",
    yellow: styles.yellow ?? "",
};

const classesStatus: Record<StatusMaquina, string> = {
    ATIVA: styles.ATIVA ?? "",
    MANUTENCAO: styles.MANUTENCAO ?? "",
    PARADA: styles.PARADA ?? "",
    DESCONHECIDO: styles.DESCONHECIDO ?? "",
};

const classesStatusModal: Record<StatusMaquina, string> = {
    ATIVA: styles.modalStatusATIVA ?? "",
    MANUTENCAO: styles.modalStatusMANUTENCAO ?? "",
    PARADA: styles.modalStatusPARADA ?? "",
    DESCONHECIDO: styles.modalStatusDESCONHECIDO ?? "",
};

const nomesStatus: Record<StatusMaquina, string> = {
    ATIVA: "Ativa",
    MANUTENCAO: "Em manutenção",
    PARADA: "Parada",
    DESCONHECIDO: "Status não informado",
};

const iconesStatus: Record<StatusMaquina, string> = {
    ATIVA: "",
    MANUTENCAO: "",
    PARADA: "",
    DESCONHECIDO: "",
};

export default function AlunoPrincipalPage() {
    const [maquinas, setMaquinas] = useState<MaquinaMapa[]>([]);
    const [maquinaSelecionada, setMaquinaSelecionada] = useState<MaquinaMapa | null>(null);
    const [detalhesAbertos, setDetalhesAbertos] = useState(false);
    const [carregando, setCarregando] = useState(true);
    const [erro, setErro] = useState<string | null>(null);
    const [solicitacoesPendentes, setSolicitacoesPendentes] = useState<number | null>(null);
    const [carregandoSolicitacoes, setCarregandoSolicitacoes] = useState(true);
    const [erroSolicitacoes, setErroSolicitacoes] = useState<string | null>(null);

    const carregarMaquinas = useCallback(async () => {
        setCarregando(true);
        setErro(null);

        try {
            const resposta = await maquinaService.listarMaquinas();
            const ordenadas = [...resposta].sort((a, b) => Number(a.id) - Number(b.id));
            const maquinasConvertidas = ordenadas.map(converterMaquinaApi);

            setMaquinas(maquinasConvertidas);
            setMaquinaSelecionada((selecionada) => {
                if (!selecionada) return null;
                return maquinasConvertidas.find((item) => item.id === selecionada.id) ?? null;
            });
        } catch (erroBusca) {
            setErro(
                erroBusca instanceof Error
                    ? erroBusca.message
                    : "Ocorreu um erro ao carregar as máquinas."
            );
        } finally {
            setCarregando(false);
        }
    }, []);

    useEffect(() => {
        void carregarMaquinas();
    }, [carregarMaquinas]);

    // Busca somente as solicitações do aluno autenticado e conta as que aguardam análise.
    useEffect(() => {
        const controller = new AbortController();

        async function carregarSolicitacoesPendentes() {
            try {
                setCarregandoSolicitacoes(true);
                setErroSolicitacoes(null);

                const solicitacoes = await listarMinhasSolicitacoes(controller.signal);
                const quantidadePendentes = solicitacoes.filter(
                    (solicitacao) =>
                        String(solicitacao.status).trim().toUpperCase() === "EM_ANALISE"
                ).length;

                setSolicitacoesPendentes(quantidadePendentes);
            } catch (erroBusca) {
                if (controller.signal.aborted) return;

                console.error("Erro ao carregar solicitações pendentes:", erroBusca);
                setSolicitacoesPendentes(null);
                setErroSolicitacoes(
                    erroBusca instanceof Error
                        ? erroBusca.message
                        : "Não foi possível carregar as solicitações pendentes."
                );
            } finally {
                if (!controller.signal.aborted) {
                    setCarregandoSolicitacoes(false);
                }
            }
        }

        void carregarSolicitacoesPendentes();

        return () => controller.abort();
    }, []);

    // Fecha o card ampliado com Esc e bloqueia a rolagem do fundo enquanto aberto.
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

    const totais = useMemo(() => ({
        ativas: maquinas.filter((maquina) => maquina.status === "ATIVA").length,
        manutencao: maquinas.filter((maquina) => maquina.status === "MANUTENCAO").length,
        paradas: maquinas.filter((maquina) => maquina.status === "PARADA").length,
    }), [maquinas]);

    const indicadores: Indicador[] = [
        {
            titulo: "Máquinas ativas",
            valor: carregando ? "—" : String(totais.ativas),
            descricao: "Disponíveis",
            cor: "green",
            icone: <IconeMaquinasAtivas />,
        },
        {
            titulo: "Solicitações pendentes",
            // Conta apenas as solicitações EM_ANALISE do aluno autenticado.
            valor: carregandoSolicitacoes
                ? "—"
                : erroSolicitacoes
                    ? "—"
                    : String(solicitacoesPendentes ?? 0),
            descricao: erroSolicitacoes
                ? "Indisponível"
                : "Aguardando análise",
            cor: "blue",
            icone: <IconeSolicitacoesPendentes />,
        },
        {
            titulo: "Máquinas paradas",
            valor: carregando ? "—" : String(totais.paradas),
            descricao: "Indisponíveis",
            cor: "red",
            icone: <IconeMaquinasParadas />,
        },
        {
            titulo: "Em manutenção",
            valor: carregando ? "—" : String(totais.manutencao),
            descricao: "Em atendimento",
            cor: "yellow",
            icone: <IconeMaquinaManutencao />,
        },
    ];

    return (
        <div className={styles.dashboard}>
            {/* Indicadores de máquinas calculados com os dados retornados pela API. */}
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

            <section className={styles.machineSection}>
                <div className={styles.mapCard}>
                    <div className={styles.sectionHeader}>
                        <div className="flex gap-3 justify-items-center align-middle items-center">
                            <IconeMapaMaquinas />
                            <h2>Mapa de Máquinas</h2>
                        </div>
                        <p>Visualize o status das máquinas por aqui.</p>
                    </div>

                    <div
                        className={styles.map}
                        role="group"
                        aria-label="Mapa interativo das máquinas"
                        aria-busy={carregando}
                    >
                        {maquinas.map((maquina) => (
                            <button
                                key={maquina.id}
                                type="button"
                                title={`${maquina.nome} (${maquina.codigo})`}
                                aria-label={`Selecionar ${maquina.codigo}: ${maquina.nome}. Status: ${nomesStatus[maquina.status]}`}
                                aria-pressed={maquinaSelecionada?.id === maquina.id}
                                onClick={() => setMaquinaSelecionada(maquina)}
                                className={[
                                    styles.machinePin,
                                    classesStatus[maquina.status],
                                    maquinaSelecionada?.id === maquina.id
                                        ? styles.selectedPin ?? ""
                                        : "",
                                ].join(" ")}
                                style={{ left: maquina.x, top: maquina.y }}
                            >
                                {iconesStatus[maquina.status]} {maquina.codigo}
                            </button>
                        ))}

                        {carregando && (
                            <div className={styles.mapStateMessage} role="status">
                                Carregando máquinas...
                            </div>
                        )}

                        {!carregando && erro && (
                            <div className={styles.mapStateMessage} role="alert">
                                <span>{erro}</span>
                                <button type="button" onClick={() => void carregarMaquinas()}>
                                    Tentar novamente
                                </button>
                            </div>
                        )}

                        {!carregando && !erro && maquinas.length === 0 && (
                            <div className={styles.mapStateMessage}>
                                Nenhuma máquina cadastrada.
                            </div>
                        )}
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
                            <span className={styles.machineIcon}>⚙️</span>
                            <h2>{maquinaSelecionada.nome}</h2>
                            <p>Código: {maquinaSelecionada.codigo}</p>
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
                                    onClick={() => setMaquinaSelecionada(null)}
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
                            <p>Clique em um equipamento no mapa para ver mais detalhes.</p>
                        </>
                    )}
                </aside>
            </section>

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
                                src={maquinaSelecionada.imagem ?? "/images/maquinas/sem-imagem.svg"}
                                alt={`Imagem de ${maquinaSelecionada.nome}`}
                                fill
                                unoptimized
                                sizes="(max-width: 720px) 90vw, 350px"
                                className={styles.modalImage}
                            />
                            <span className={styles.modalId}>
                                ID #{String(maquinaSelecionada.id).padStart(2, "0")}
                            </span>
                        </div>

                        <div className={styles.modalContent}>-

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
                                        <p>{maquinaSelecionada.local ?? "Localização não informada"}</p>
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
                                {maquinaSelecionada.descricao ||
                                    "Descrição e informações adicionais deste equipamento ainda não foram cadastradas."}
                            </p>
                        </div>
                    </section>
                </div>
            )}
        </div>
    );
}
