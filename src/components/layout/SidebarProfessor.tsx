
"use client";

import { Suspense, useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { authService } from "@/features/auth";
import IconeSair from "./IconeSair";
import styles from "./SidebarProfessor.module.css";

const CAMINHOS_ICONE = {
  dashboard: "M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4zM14 14h6v6h-6z",
  solicitacoes:
    "M6 3h8l4 4v14H6zM14 3v4h4M9 11h6M9 15h6M9 18h4",
  novaMaquina: "M8 4h8v3h3v14H5V7h3zM12 10v7M8.5 13.5h7",
  equipamentos: "M4 20h16M7 20v-5l4-2 1-4 4-3 3 2-2 3-3-1-1 4-4 2v4M15 10l3 4 2-1",
  historico: "M3 12a9 9 0 1 0 2.64-6.36L3 8M3 3v5h5M12 7v5l3 2",
  parecer:
    "M12 3.5l1.4 1.1 1.8-.2.7 1.7 1.7.7-.2 1.8 1.1 1.4-1.1 1.4.2 1.8-1.7.7-.7 1.7-1.8-.2-1.4 1.1-1.4-1.1-1.8.2-.7-1.7-1.7-.7.2-1.8-1.1-1.4 1.1-1.4-.2-1.8 1.7-.7.7-1.7 1.8.2zM12 8.5a2.5 2.5 0 1 0 0 5 2.5 2.5 0 0 0 0-5zM5 5l1 .8 1.1-.1.4 1.1 1.1.4-.1 1.1 1 .8-1 .8.1 1.1-1.1.4-.4 1.1-1.1-.1-1 .8-1-.8-1.1.1-.4-1.1-1.1-.4.1-1.1-1-.8 1-.8-.1-1.1 1.1-.4.4-1.1 1.1.1z",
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
          <Icone caminho="M7 3h12v18H7a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2zM11 3v8l3-2 3 2V3M8 17h8" />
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
              className={`${styles.navLink} ${item.href === "/professor" ? styles.dashboard : ""} ${ativo ? styles.active : ""}`}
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
          <IconeSair size={23} />
          <span>Sair</span>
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
