
"use client";

import { Suspense, useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { authService } from "@/features/auth";
import IconeSair from "./IconeSair";
import styles from "./SidebarProfessor.module.css";

const CAMINHOS_ICONE = {
  dashboard: "/images/icone-principal.svg",
  solicitacoes:
    "/images/document_icon.svg",
  novaMaquina: "/images/add_machine.svg",
  equipamentos: "/images/machine_icon.svg",
  historico: "/images/history_icon.svg",
  parecer:
    "/images/settings_icon.svg",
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

function IconeArquivo({ caminho }: { caminho: string }) {
  return (
    <span
      aria-hidden="true"
      className={styles.iconeArquivo}
      style={{
        maskImage: `url("${caminho}")`,
        WebkitMaskImage: `url("${caminho}")`,
      }}
    />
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
          <IconeArquivo caminho="/images/IconeOlaAluno.svg" />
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
                <IconeArquivo caminho={CAMINHOS_ICONE[item.icone]} />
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
              <IconeArquivo caminho={CAMINHOS_ICONE[item.icone]} />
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
