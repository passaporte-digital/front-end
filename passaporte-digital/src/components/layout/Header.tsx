import styles from "./Header.module.css";
import Image from "next/image";

export default function Header() {
  return (
    <header className={styles.header}>
      <div className={styles.logo}></div>

      <div className={styles.headerActions}>
        <button className={styles.settings} type="button" aria-label="Configurações"></button>
        <button className={styles.profile} type="button" aria-label="Perfil"></button>
      </div>
    </header>
  );
}