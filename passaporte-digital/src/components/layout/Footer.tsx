import styles from "./Footer.module.css";

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className="flex justify-items-center gap-2">
        <div className={styles.senaiFundoAzul}></div>
        <div className={styles.wegBrancaPequena}></div>
      </div>
      <span className="text-sm">
        © Centro de Comunicação SENAI/WEG. Todos os direitos reservados.
      </span>

      <section className="grid justify-items-center">
        <div className={styles.senai}></div>
        <div className="flex justify-items-center">
            <div className={styles.facebook}></div>
            <div className={styles.youtube}></div>
            <div className={styles.linkedin}></div>
            <div className={styles.instagram}></div>
        </div>
      </section>
      <div className="grid justify-items-center">
        <div className={styles.weg}></div>
        <div className="flex justify-items-center">
            <div className={styles.facebook}></div>
            <div className={styles.youtube}></div>
            <div className={styles.instagram}></div>
        </div>
      </div>
      <span className="text-sm">Central de Ajuda · Política de Privacidade</span>
    </footer>
  );
}