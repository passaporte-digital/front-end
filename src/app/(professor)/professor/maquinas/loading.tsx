import { FaixaTitulo } from "./FaixaTitulo";
import styles from "./maquinas.module.css";

export default function Loading() {
  return (
    <section className={`${styles.pagina} maquinas-lista-page`}>
      <FaixaTitulo />

      <div
        className={styles.grade}
        aria-busy="true"
        aria-label="Carregando equipamentos"
      >
        {[0, 1, 2, 3, 4, 5].map((indice) => (
          <div key={indice} className={styles.esqueleto} />
        ))}
      </div>
    </section>
  );
}
