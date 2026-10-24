import Link from "next/link";
import styles from "./Sidebar.module.css";

export default function Sidebar() {
  return (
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
  );
}