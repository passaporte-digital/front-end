"use client";
import Link from "next/link";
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
        <Link href="/aluno/perfil" className={styles.profile} role="button" aria-label="Perfil"></Link>
      </div>
    </header>
  );
}