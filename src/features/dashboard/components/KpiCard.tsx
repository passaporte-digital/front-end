import type { CSSProperties } from "react";
import IconeKpi, { type TipoIconeKpi } from "./IconeKpi";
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
};

export default function KpiCard({ titulo, valor, fundo, indice, icone, unidade }: KpiCardProps) {
  const estilo = {
    "--fundo": fundo,
    "--atraso": `${indice * 70}ms`,
  } as CSSProperties;

  return (
    <article className={styles.card} style={estilo}>
      <h3 className={styles.titulo}>{titulo}</h3>
      <div className={styles.indicador}>
        <span className={`${styles.icone} ${styles[icone]}`}><IconeKpi tipo={icone} /></span>
        <strong className={styles.valor}>{valor}</strong>
        <span className={styles.unidade}>{unidade}</span>
      </div>
    </article>
  );
}
