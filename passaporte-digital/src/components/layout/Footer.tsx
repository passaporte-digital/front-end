import styles from "./Footer.module.css";

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className="flex justify-items-end align-bottom gap-2">
        <div className={styles.senaiFundoAzul}></div>
        <div className={styles.wegBrancaPequena}></div>
      </div>
      <span className="text-">
        © Centro de Comunicação SENAI/WEG. Todos os direitos reservados.
      </span>
    <section className="flex gap-20">
      <section className="grid justify-items-center">
        <div className={styles.senai}></div>
        <div className="flex justify-items-center">
            <div className={styles.facebook}></div>
            <div className={styles.youtube}></div>
            <div className={styles.linkedin}></div>
            <div className={styles.instagram}></div>
        </div>
      </section>
      <section className="grid justify-items-center">
        <div className={styles.wegBranca}></div>
        <div className="flex justify-items-center">
            <div className={styles.facebook}></div>
            <div className={styles.youtube}></div>
            <div className={styles.instagram}></div>
        </div>
      </section>
    </section>

      <span className="text-sm">Central de Ajuda · Política de Privacidade</span>
    </footer>
  );
}