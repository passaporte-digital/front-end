"use client";
import Link from "next/link";

import { Suspense } from "react";
import styles from "./HeaderProfessor.module.css";
import { usePathname } from "next/navigation";

function HeaderConteudoProfessor() {
  const pathname = usePathname();
  void pathname;

  return (
    <header className={styles.header}>
      <div className={styles.logo}></div>

      <div className={styles.headerActions}>
        <Link href="/professor/perfil" className={styles.profile} role="button" aria-label="Perfil"></Link>
      </div>
    </header>
  );
}

export default function HeaderProfessor() {
  return (
    <Suspense fallback={<header className={styles.header} />}>
      <HeaderConteudoProfessor />
    </Suspense>
  );
}
