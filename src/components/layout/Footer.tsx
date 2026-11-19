import styles from "./Footer.module.css";

export default function Footer({ professor = false }: { professor?: boolean }) {
  return (
    <footer className={`${styles.footer} ${professor ? styles.professor : ""}`}>
      {!professor && (
        <div className={styles.partnerMarks} aria-label="SENAI e WEG">
          <span className={styles.senaiFundoAzul} />
          <span className={styles.wegBrancaPequena} />
        </div>
      )}
      <span className={styles.copyright}>
        © 2026 Centro de Comunicação SENAI/WEG. Todos os direitos reservados.
      </span>

      

      <span className={styles.help}>Central de Ajuda · Política de Privacidade · Contato</span>
    </footer>
  );
}
