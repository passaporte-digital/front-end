
"use client";

import Link from "next/link";
import Image from "next/image";

import { Suspense } from "react";
import styles from "./HeaderProfessor.module.css";
import { usePathname } from "next/navigation";

function HeaderConteudoProfessor() {
  const pathname = usePathname();

  // Verifica se a página de perfil do professor está selecionada
  const perfilSelecionado =
    pathname === "/professor/perfil" ||
    pathname.startsWith("/professor/perfil/");

  return (
    <header className={styles.header}>
      <div className={styles.logo}></div>

      <div className={styles.headerActions}>
        <Link
          href="/professor/perfil"
          className={styles.profile}
          aria-label="Perfil"
          aria-current={perfilSelecionado ? "page" : undefined}
        >
          <Image
            src={
              perfilSelecionado
                ? "/images/selected-profile.png"
                : "/images/profile.png"
            }
            alt="Perfil"
            width={40}
            height={40}
          />
        </Link>
      </div>
    </header>
  );
}

export default function HeaderProfessor() {
  return (
    <Suspense
      fallback={<header className={styles.header} />}
    >
      <HeaderConteudoProfessor />
    </Suspense>
  );
}
