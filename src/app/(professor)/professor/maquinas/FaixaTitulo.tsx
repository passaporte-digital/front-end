import styles from "./maquinas.module.css";

/**
 * Faixa azul do topo da listagem de equipamentos, conforme o mock
 * `public/images/telaCard.png`. Usada pela página e pelo skeleton de carregamento
 * para que a transição não mude o layout.
 */
export function FaixaTitulo() {
  return (
    <header className={styles.faixa}>
      <svg
        className={styles.faixaIcone}
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth={1.7}
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M4 5h16v10H4zM9 19h6M12 15v4" />
      </svg>

      <div className={styles.titulos}>
        <h1 className={styles.titulo}>Equipamentos</h1>
        <p className={styles.subtitulo}>Máquinas cadastradas</p>
      </div>
    </header>
  );
}
