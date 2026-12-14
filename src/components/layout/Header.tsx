
"use client";

import Link from "next/link";
import Image from "next/image";

import { Suspense, type Ref } from "react";
import { Menu } from "lucide-react";
import styles from "./Header.module.css";
import { usePathname } from "next/navigation";

type HeaderProps = {
  idMenu: string;
  menuAberto: boolean;
  botaoMenuRef: Ref<HTMLButtonElement>;
  onAbrirMenu: () => void;
};

function HeaderConteudo({ idMenu, menuAberto, botaoMenuRef, onAbrirMenu }: HeaderProps) {
  const pathname = usePathname();

  const perfilSelecionado =
    pathname === "/aluno/perfil" ||
    pathname.startsWith("/aluno/perfil/");

  return (
    <header className={styles.header} inert={menuAberto}>
      <div className={styles.brand}>
        <button
          type="button"
          ref={botaoMenuRef}
          className={styles.menuButton}
          aria-label="Abrir menu do aluno"
          aria-controls={idMenu}
          aria-expanded={menuAberto}
          aria-haspopup="dialog"
          onClick={onAbrirMenu}
        >
          <Menu size={25} aria-hidden="true" />
        </button>
        <div className={styles.logo} />
      </div>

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

export default function Header(props: HeaderProps) {
  return (
    <Suspense fallback={<header className={styles.header} />}>
      <HeaderConteudo {...props} />
    </Suspense>
  );
}
