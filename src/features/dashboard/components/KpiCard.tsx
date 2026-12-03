import type { CSSProperties } from "react";
import Image from "next/image";
import type { TipoIconeKpi } from "./IconeKpi";
import styles from "./KpiCard.module.css";

type KpiCardProps = {
  titulo: string;
  icone: TipoIconeKpi;
  unidade: string;
  valor: number;
  /** Cor de fundo do card (varia por indicador, como no mock). */
  fundo: string;
  /** Posição na fila de entrada, usada para escalonar a animação. */
  indice: number;
  imagem: string;
};
const imagensKpi: Record<TipoIconeKpi, string> = {
  chamados: "/images/kpi_chamados.png",
  analise: "/images/kpi_analise.png",
  atendimento: "/images/kpi_atendimento.png",
  concluida: "/images/kpi_concluida.png",
};

export default function KpiCard({ titulo, valor, fundo, indice, icone, unidade, imagem, }: KpiCardProps) {
  const estilo = {
    "--fundo": fundo,
    "--atraso": `${indice * 70}ms`,
  } as CSSProperties;

  return (
    <article className={styles.card} style={estilo}>
      <h3 className={styles.titulo}>{titulo}</h3>
      <div className={styles.indicador}>
        <span className={`${styles.icone} ${styles[icone]}`}>
          <Image
            src={imagem}
            width={32}
            height={32}
            alt={titulo}
            className="object-contain"
          />
        </span>
        <strong className={styles.valor}>{valor}</strong>
        <span className={styles.unidade}>{unidade}</span>
      </div>
    </article>
  );
}
