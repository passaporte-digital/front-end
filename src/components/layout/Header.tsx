"use client";
import Link from "next/link";

import { Suspense } from "react";
import styles from "./Header.module.css";
import { usePathname } from "next/navigation";

function HeaderConteudo() {
  const pathname = usePathname();
  void pathname;

  return (
    <header className={styles.header}>
      <div className={styles.logo}></div>

      <div className={styles.headerActions}>
        <button className={styles.settings} type="button" aria-label="Configurações"></button>
        <Link href="/aluno/perfil" className={styles.profile} role="button" aria-label="Perfil"></Link>
        <button className={styles.profile} type="button" aria-label="Perfil"></button>
      </div>
    </header>
  );
}

export default function Header() {
  return (
    <Suspense fallback={<header className={styles.header} />}>
      <HeaderConteudo />
    </Suspense>
  );
}
