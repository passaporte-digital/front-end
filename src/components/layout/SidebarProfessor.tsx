
"use client";

import { Suspense, useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { authService } from "@/features/auth";
import styles from "./SidebarProfessor.module.css";
import IconeSair from "./IconeSair";

const CAMINHOS_ICONE = {
  dashboard: "M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4zM14 14h6v6h-6z",
  solicitacoes:
    "M9 4h6a1 1 0 0 1 1 1v1H8V5a1 1 0 0 1 1-1Zm-1 2H6a1 1 0 0 0-1 1v13a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1V7a1 1 0 0 0-1-1h-2M9 11h6M9 15h6",
  novaMaquina: "M4 4h16v16H4zM12 8.5v7M8.5 12h7",
  equipamentos: "M4 5h16v10H4zM9 19h6M12 15v4",
  historico: "M12 4a8 8 0 1 0 0 16 8 8 0 0 0 0-16zM12 8v5l3 2",
  parecer: "M6 3h8l4 4v14H6zM14 3v4h4M9 12h6M9 16h6",
} as const;

type ItemMenu = {
  href: string;
  label: string;
  icone: keyof typeof CAMINHOS_ICONE;
  /** Funcionalidade ainda não implementada. */
  disponivel?: boolean;
};

const ITENS: ItemMenu[] = [
  { href: "/professor", label: "Dashboard", icone: "dashboard" },
  {
    href: "/professor/solicitacoes",
    label: "Solicitações",
    icone: "solicitacoes",
  },
  {
    href: "/professor/maquinas/cadastro",
    label: "Nova Máquina",
    icone: "novaMaquina",
  },
  {
    href: "/professor/maquinas",
    label: "Equipamentos",
    icone: "equipamentos",
  },
  {
    href: "/professor/maquinas/historico",
    label: "Histórico",
    icone: "historico",
  },
  {
    href: "/professor/parecerTecnico",
    label: "Parecer Técnico",
    icone: "parecer",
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
    item.href === "/professor"
      ? pathname === "/professor"
      : pathname.startsWith(item.href)
  );

  if (correspondentes.length === 0) return null;

  // Em rotas aninhadas, vence o item mais específico.
  return correspondentes.reduce((atual, item) =>
    item.href.length > atual.href.length ? item : atual
  ).href;
}

function SidebarProfessorConteudo() {
  const pathname = usePathname();
  const [nome, setNome] = useState("");
  const hrefAtivo = obterHrefAtivo(pathname ?? "");

  useEffect(() => {
    let cancelado = false;

    authService
      .obterUsuarioAtual()
      .then((usuario) => {
        if (!cancelado && usuario.nome) {
          setNome(usuario.nome);
        }
      })
      .catch(() => {
        // Sem resposta da API, o nome permanece em branco.
      });

    return () => {
      cancelado = true;
    };
  }, []);

  return (
    <aside className={styles.sidebar}>
      <div className={styles.user}>
        <span className={styles.userIcon}>
          <Icone caminho="M6 3h12v18H6zM9 3v8l3-2 3 2V3M9 17h6" />
        </span>

        <div className={styles.userText}>
          <strong>
            Olá Docente <span aria-hidden="true">👋</span>
          </strong>
          {nome && <small>{nome}</small>}
        </div>
      </div>

      <nav className={styles.menu} aria-label="Menu do professor">
        {ITENS.map((item) => {
          const ativo = item.href === hrefAtivo;

          if (item.disponivel === false) {
            return (
              <span
                key={item.href}
                className={`${styles.navLink} ${styles.disabled}`}
                aria-disabled="true"
                title="Disponível em breve"
              >
                <Icone caminho={CAMINHOS_ICONE[item.icone]} />
                <span>{item.label}</span>
              </span>
            );
          }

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
          <IconeSair />
          Sair
        </Link>
      </nav>
    </aside>
  );
}

export default function SidebarProfessor() {
  return (
    <Suspense fallback={<aside className={styles.sidebar} />}>
      <SidebarProfessorConteudo />
    </Suspense>
  );
}
