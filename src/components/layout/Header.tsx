"use client";
import styles from "./Header.module.css";
import { Suspense } from "react";
import { usePathname } from "next/navigation";

function HeaderContent() {
  const pathname = usePathname();
  void pathname;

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

export default function Header() {
  return (
    <Suspense fallback={<header className={styles.header} aria-hidden="true" />}>
      <HeaderContent />
    </Suspense>
  );
}
