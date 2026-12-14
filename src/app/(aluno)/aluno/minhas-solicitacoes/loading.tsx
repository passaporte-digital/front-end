import EsqueletoSolicitacoes from "./EsqueletoSolicitacoes";
import styles from "./page.module.css";

export default function Loading() {
  return (
    <section className={styles.painel} aria-label="Minhas solicitações">
      <div className={styles.cabecalho} aria-hidden="true">
        <span className={`${styles.esqueleto} ${styles.tituloEsqueleto}`} />
      </div>
      <div className={styles.filtros} aria-hidden="true">
        <div className={`${styles.busca} ${styles.esqueleto} ${styles.campoEsqueleto}`} />
        <div className={`${styles.campoData} ${styles.esqueleto} ${styles.campoEsqueleto}`} />
        <div className={`${styles.campoData} ${styles.esqueleto} ${styles.campoEsqueleto}`} />
        <div className={`${styles.campoTipo} ${styles.esqueleto} ${styles.campoEsqueleto}`} />
      </div>
      <EsqueletoSolicitacoes />
    </section>
  );
}
