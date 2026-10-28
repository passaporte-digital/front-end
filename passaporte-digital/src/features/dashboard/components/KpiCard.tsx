import type { CSSProperties } from "react";
import styles from "./KpiCard.module.css";

type KpiCardProps = {
  titulo: string;
  valor: number;
  /** Cor de fundo do card (varia por indicador, como no mock). */
  fundo: string;
  /** Posição na fila de entrada, usada para escalonar a animação. */
  indice: number;
};

export default function KpiCard({ titulo, valor, fundo, indice }: KpiCardProps) {
  const estilo = {
    "--fundo": fundo,
    "--atraso": `${indice * 70}ms`,
  } as CSSProperties;

  return (
    <article className={styles.card} style={estilo}>
      <h3 className={styles.titulo}>{titulo}</h3>
      <strong className={styles.valor}>{valor}</strong>
    </article>
  );
}
