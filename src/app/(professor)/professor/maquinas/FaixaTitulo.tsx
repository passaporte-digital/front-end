import styles from "./maquinas.module.css";

/**
 * Faixa azul do topo da listagem de equipamentos, conforme o mock
 * `public/images/telaCard.png`. Usada pela página e pelo skeleton de carregamento
 * para que a transição não mude o layout.
 */
export function FaixaTitulo() {
  return (
    <header className={styles.faixa}>
      <img
        src="/images/machine-arm.svg"
        alt=""
        className={styles.faixaIcone}
        aria-hidden="true"
      />

      <div className={styles.titulos}>
        <h1 className={styles.titulo}>Equipamentos</h1>
        <p className={styles.subtitulo}>Máquinas cadastradas</p>
      </div>
    </header>
  );
}
