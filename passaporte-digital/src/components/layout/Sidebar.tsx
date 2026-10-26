"use client";

import Link from "next/link";
import styles from "./Sidebar.module.css";
import { usePathname } from "next/navigation";
import IconePrincipal from "./IconePrincipal";

export default function Sidebar() {
  const pathname = usePathname();
  return (
    <aside className={styles.sidebar}>
      <div className={styles.user}>
        <strong>Olá Aluno(a)! 👋</strong>
        <small>Aluno</small>
      </div>

       <Link
        href="/aluno/principal"
        className={`${styles.navLink} ${
          pathname === "/aluno/principal" ? styles.active : ""
        }`}
        aria-current={
          pathname === "/aluno/principal" ? "page" : undefined
        }
      >
        <IconePrincipal />
        <span className="text-x1">Principal</span>
      </Link>

      <Link
        href="/aluno/principal"
        className={`${styles.navLink} ${
          pathname === "/aluno/principal" ? styles.active : ""
        }`}
        aria-current={
          pathname === "/aluno/principal" ? "page" : undefined
        }
      >
        <IconePrincipal />
        <span className="text-x1">Registrar Solicitação</span>
      </Link>

      <Link
        href="/aluno/principal"
        className={`${styles.navLink} ${
          pathname === "/aluno/principal" ? styles.active : ""
        }`}
        aria-current={
          pathname === "/aluno/principal" ? "page" : undefined
        }
      >
        <IconePrincipal />
        <span className="text-x1">Minhas Solicitações</span>
      </Link>

      <Link href="/login" className={styles.logout}>
        ↪ Sair
      </Link>
    </aside>
  );
}