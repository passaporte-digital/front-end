import styles from "./page.module.css";

export default function Loading() {
  return <div className={styles.carregando} aria-label="Carregando solicitações">Carregando solicitações...</div>;
}
