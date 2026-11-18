"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { authService } from "@/features/auth";
import styles from "./Sidebar.module.css";
import IconePrincipal from "./IconePrincipal";
import IconeRegistrarSolicitacao from "./IconeRegistrarSolicitacao";
import IconeMinhasSolicitacoes from "./IconeMinhasSolicitacoes";
import IconeOlaAluno from "./IconeOlaAluno";
import IconeSair from "./IconeSair";

export default function SidebarConteudo() {
  const pathname = usePathname();
  const [nomeAluno, setNomeAluno] = useState("");

  const principalAtivo = pathname === "/aluno/principal";
  const registrarAtivo = pathname === "/aluno/registrar-solicitacao";
  const solicitacoesAtivo = pathname === "/aluno/minhas-solicitacoes";

  useEffect(() => {
    let cancelado = false;

    async function carregarNomeAluno() {
      try {
        // O serviço envia o JWT salvo no login para o endpoint GET /users/me.
        const usuario = await authService.obterUsuarioAtual();

        if (!cancelado && usuario.role === "ALUNO") {
          setNomeAluno(usuario.nome?.trim() || "Aluno");
        }
      } catch (erro) {
        console.error("Não foi possível carregar os dados do aluno logado:", erro);

        if (!cancelado) {
          setNomeAluno("Aluno");
        }
      }
    }

    carregarNomeAluno();

    return () => {
      cancelado = true;
    };
  }, []);

  return (
    <aside className={styles.sidebar}>
      <div className={styles.sidebarAluno}>
        <div className={styles.user}>
          <div className={styles.userIcon}>
            <IconeOlaAluno size={37} color="#00579D" />
          </div>

          <div className={styles.userInfo}>
            <strong>Olá Aluno(a)! 👋</strong>
            <small>{nomeAluno || "Carregando..."}</small>
          </div>
        </div>
      </div>

      <nav className={styles.sidebarLinks} aria-label="Menu do aluno">
        <Link
          href="/aluno/principal"
          className={`${styles.navLink} ${principalAtivo ? styles.active : ""}`}
          aria-current={principalAtivo ? "page" : undefined}
        >
          <IconePrincipal
            size={30}
            color={principalAtivo ? "#000000" : "#999999"}
          />
          <span>Principal</span>
        </Link>

        <Link
          href="/aluno/registrar-solicitacao"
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
          href="/aluno/minhas-solicitacoes"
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
          <IconeSair />
          Sair
        </Link>
      </nav>
    </aside>
  );
}
