"use client";
import styles from "./Header.module.css";
import { usePathname } from "next/navigation";

export default function Header() {
  const pathname = usePathname();
  const perfilAtivo = pathname === "/aluno/meu-perfil";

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