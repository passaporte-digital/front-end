
"use client";

import Link from "next/link";
import Image from "next/image";

import { Suspense } from "react";
import styles from "./Header.module.css";
import { usePathname } from "next/navigation";

function HeaderConteudo({ professor }: { professor: boolean }) {
  const pathname = usePathname();

  const perfilSelecionado =
    pathname === "/aluno/perfil" ||
    pathname.startsWith("/aluno/perfil/");

  return (
    <header className={styles.header}>
      <div className={styles.logo}></div>

      <div className={styles.headerActions}>
        <Link
          href="/aluno/perfil"
          className={styles.profile}
          role="button"
          aria-label="Perfil"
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

export default function Header({
  professor = false,
}: {
  professor?: boolean;
}) {
  return (
    <Suspense fallback={<header className={styles.header} />}>
      <HeaderConteudo professor={professor} />
    </Suspense>
  );
}
