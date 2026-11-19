import styles from "./Footer.module.css";

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.partnerMarks} aria-label="SENAI e WEG">
        <span className={styles.senaiFundoAzul} />
        <span className={styles.wegBrancaPequena} />
      </div>

      <span className={styles.copyright}>
        © 2026 Centro de Comunicação SENAI/WEG. Todos os direitos reservados.
      </span>

      

      <span className={styles.help}>Central de Ajuda · Política de Privacidade · Contato</span>
    </footer>
  );
}
