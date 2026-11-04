"use client";

import { Suspense, useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { authService } from "@/features/auth";
<<<<<<< HEAD
import styles from "./SidebarProfessor.module.css";
=======
import styles from "./Sidebar.module.css";
import IconePrincipal from "./IconePrincipal";
import IconeRegistrarSolicitacao from "./IconeRegistrarSolicitacao";
import IconeMinhasSolicitacoes from "./IconeMinhasSolicitacoes";
import IconeOlaAluno from "./IconeOlaAluno";
>>>>>>> b71f55717b0fdbd0bb429892de5ca4ccfd704b44

const CAMINHOS_ICONE = {
  principal: "M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4zM14 14h6v6h-6z",
  registrar: "M4 4h16v16H4zM12 8.5v7M8.5 12h7",
  minhas:
    "M9 4h6a1 1 0 0 1 1 1v1H8V5a1 1 0 0 1 1-1Zm-1 2H6a1 1 0 0 0-1 1v13a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1V7a1 1 0 0 0-1-1h-2M9 11h6M9 15h6",
} as const;

type ItemMenu = {
  href: string;
  label: string;
  icone: keyof typeof CAMINHOS_ICONE;
};

const ITENS: ItemMenu[] = [
  { href: "/aluno/principal", label: "Principal", icone: "principal" },
  {
    href: "/aluno/registrar-solicitacao",
    label: "Registrar solicitação",
    icone: "registrar",
  },
  {
    href: "/aluno/minhas-solicitacoes",
    label: "Minhas solicitações",
    icone: "minhas",
  },
];

function Icone({ caminho }: { caminho: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.7}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d={caminho} />
    </svg>
  );
}

function obterHrefAtivo(pathname: string): string | null {
  const correspondentes = ITENS.filter((item) =>
    pathname.startsWith(item.href),
  );

  if (correspondentes.length === 0) return null;

  return correspondentes.reduce((atual, item) =>
    item.href.length > atual.href.length ? item : atual,
  ).href;
}

function SidebarAlunoConteudo() {
  const pathname = usePathname();
  const [nome, setNome] = useState("Aluno tal");
  const hrefAtivo = obterHrefAtivo(pathname ?? "");

  useEffect(() => {
    let cancelado = false;

    authService
      .obterUsuarioAtual()
      .then((usuario) => {
        if (!cancelado && usuario.nome) setNome(usuario.nome);
      })
      .catch(() => {
        // Mantém o texto padrão enquanto a API estiver indisponível.
      });

    return () => {
      cancelado = true;
    };
  }, []);

return (
  <aside className={styles.sidebar}>
    <div className={styles.sidebarAluno}>
      <div className={styles.user}>
        <span className={styles.userIcon}>
          <Icone caminho="M6 3h12v18H6zM9 3v8l3-2 3 2V3M9 17h6" />
        </span>

        <div className={styles.userText}>
          <strong>
            Olá Aluno(a) <span aria-hidden="true">👋</span>
          </strong>
          <small>{nome}</small>
        </div>
      </div>

      <nav className={styles.menu} aria-label="Menu do aluno">
        {ITENS.map((item) => {
          const ativo = item.href === hrefAtivo;

          return (
            <Link
              key={item.href}
              href={item.href}
              className={`${styles.navLink} ${ativo ? styles.active : ""}`}
              aria-current={ativo ? "page" : undefined}
            >
              <Icone caminho={CAMINHOS_ICONE[item.icone]} />
              <span>{item.label}</span>
            </Link>
          );
        })}

        <Link
          href="/login"
          onClick={() => authService.logout()}
          className={styles.logout}
        >
          ↪ Sair
        </Link>
      </nav>
      </div>
    </aside>
  );
}

export default function Sidebar() {
  return (
    <Suspense fallback={<aside className={styles.sidebar} />}>
      <SidebarAlunoConteudo />
    </Suspense>
  );
}
