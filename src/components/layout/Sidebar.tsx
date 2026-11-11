"use client";

import { Suspense } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { authService } from "@/features/auth";
import styles from "./Sidebar.module.css";
import IconePrincipal from "./IconePrincipal";
import IconeRegistrarSolicitacao from "./IconeRegistrarSolicitacao";
import IconeMinhasSolicitacoes from "./IconeMinhasSolicitacoes";
import IconeOlaAluno from "./IconeOlaAluno";

function SidebarConteudo() {
  const pathname = usePathname();
  const principalAtivo = pathname === "/aluno/principal";
  const registrarAtivo = pathname === "/aluno/registrar-solicitacao";
  const solicitacoesAtivo = pathname === "/aluno/minhas-solicitacoes";

  return (
    <aside className={styles.sidebar}>
      <div className={styles.sidebarAluno}>
        <div className={styles.user}>
          <div className={styles.userIcon}>
            <IconeOlaAluno size={37} color="#00579D" />
          </div>

          <div className={styles.userInfo}>
            <strong>Olá Aluno(a)! 👋</strong>
            <small>Aluno tal</small>
          </div>
        </div>
      </div>

      <nav className={styles.sidebarLinks}>
        <Link
          href="/aluno/principal"
          className={`${styles.navLink} ${principalAtivo ? styles.active : ""}`}
          aria-current={principalAtivo ? "page" : undefined}
        >
          <IconePrincipal
            size={30}
            color={
              pathname === "/aluno/principal"
                ? "#000000"
                : "#999999"
            }
          />
          <span>Principal</span>
        </Link>

        <Link
          href="/aluno/principal"
          className={`${styles.navLink} ${registrarAtivo ? styles.active : ""}`}
          aria-current={registrarAtivo ? "page" : undefined}
        >
          <IconeRegistrarSolicitacao
            size={30}
            color={registrarAtivo ? "#000000" : "#929292"}
          />
          <span>Registrar solicitação</span>
        </Link>

        <Link
          href="/aluno/principal"
          className={`${styles.navLink} ${solicitacoesAtivo ? styles.active : ""}`}
          aria-current={solicitacoesAtivo ? "page" : undefined}
        >
          <IconeMinhasSolicitacoes
            size={30}
            color={solicitacoesAtivo ? "#000000" : "#929292"}
          />
          <span>Minhas solicitações</span>
        </Link>

        <Link
          href="/login"
          onClick={() => authService.logout()}
          className={styles.logout}
        >
          ↪ Sair
        </Link>
      </nav>
    </aside>
  );
}

export default function Sidebar() {
  return (
    <Suspense fallback={<aside className={styles.sidebar} />}>
      <SidebarConteudo />
    </Suspense>
  );
}
