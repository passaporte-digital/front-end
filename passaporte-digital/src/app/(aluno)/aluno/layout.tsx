import type { ReactNode } from "react";
import Link from "next/link";
import styles from "./layout.module.css";
console.log("CSS MODULE:", styles);

type AlunoLayoutProps = {
  children: ReactNode;
};

export default function AlunoLayout({
  children,
}: AlunoLayoutProps) {
  return (
    <div className={styles.shell}>
      <header className={styles.header}>
        <div className={styles.logo}>PD</div>

        <div className={styles.headerActions}>
          <button type="button" aria-label="Configurações">
            ⚙
          </button>

          <button type="button" aria-label="Perfil">
            ◎
          </button>
        </div>
      </header>

      <div className={styles.body}>
        <aside className={styles.sidebar}>
          <div className={styles.user}>
            <strong>Olá Aluno(a)! 👋</strong>
            <small>Aluno</small>
          </div>

          <nav className={styles.navigation}>
            <Link href="/aluno/principal">
              ▦ Principal
            </Link>

            <Link href="/aluno/solicitacoes/nova">
              ＋ Registrar solicitação
            </Link>

            <Link href="/aluno/solicitacoes">
              ▤ Minhas solicitações
            </Link>
          </nav>

          <Link href="/login" className={styles.logout}>
            ↪ Sair
          </Link>
        </aside>

        <main className={styles.main}>
          {children}
        </main>
      </div>

      <footer className={styles.footer}>
        <strong>SENAI</strong>
        <span>© Centro de Comunicação SENAI/WEG</span>
        <span>Central de Ajuda · Política de Privacidade</span>
      </footer>
    </div>
  );
}