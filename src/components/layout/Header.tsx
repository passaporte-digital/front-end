"use client";
import Link from "next/link";

import { Suspense } from "react";
import styles from "./Header.module.css";
import { usePathname } from "next/navigation";

function HeaderConteudo({ professor }: { professor: boolean }) {
  const pathname = usePathname();
  void pathname;

  return (
    <header className={styles.header}>
      <div className={styles.logo}></div>

      <div className={styles.headerActions}>
        {!professor && <button className={styles.settings} type="button" aria-label="Configurações"></button>}
        <Link href="/aluno/perfil" className={styles.profile} role="button" aria-label="Perfil"></Link>
      </div>
    </header>
  );
}

export default function Header({ professor = false }: { professor?: boolean }) {
  return (
    <Suspense fallback={<header className={styles.header} />}>
      <HeaderConteudo professor={professor} />
    </Suspense>
  );
}
