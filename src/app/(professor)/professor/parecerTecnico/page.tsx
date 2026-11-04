"use client";

import { FormEvent, useState } from "react";
import styles from "./page.module.css";

function Icone({ children }: { children: React.ReactNode }) {
  return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{children}</svg>;
}

export default function ParecerTecnicoPage() {
  const [mensagem, setMensagem] = useState("");

  function concluir(evento: FormEvent<HTMLFormElement>) {
    evento.preventDefault();
    setMensagem("Preencha o parecer e vincule uma solicitação para concluir.");
  }

  return (
    <form className={styles.painel} onSubmit={concluir}>
      <header className={styles.cabecalho}>
        <span className={styles.iconeCabecalho}><Icone><path d="m14.5 4.5 1 1.5 1.7-.2.8 1.5 1.6.6-.1 1.7 1.2 1.2-1 1.4.5 1.6-1.5.8-.5 1.6-1.7.1-1.2 1.2-1.5-.8-1.6.5-.8-1.5-1.7-.5.2-1.7-1.2-1.2.8-1.5-.5-1.6 1.5-.8.5-1.6 1.7-.1 1.2-1.2 1.5.8Z" /><circle cx="12" cy="12" r="2.5" /></Icone></span>
        <div><h1>Parecer Técnico</h1><p>Registre aqui as alterações/melhorias que tal máquina teve</p></div>
      </header>

      <section className={styles.solicitacao} aria-label="Solicitação selecionada">
        <strong>Manutenção preventiva</strong>
        <span>Lubrificação geral | 01/11/26 13:23 | Marco Antonio Grassi</span>
        <b>Parada</b>
      </section>

      <label className={`${styles.campo} ${styles.parecer}`}>
        <span><Icone><path d="M6 3h8l4 4v14H6z" /><path d="M14 3v4h4M9 12h6M9 16h6" /></Icone>Parecer Técnico</span>
        <textarea placeholder="Diagnóstico técnico do problema identificado..." />
      </label>

      <div className={styles.dupla}>
        <label className={styles.campo}>
          <span><Icone><path d="M14 4 20 10M4 20l4-1 11-11-3-3L5 16l-1 4Z" /><path d="m13 7 3 3" /></Icone>Ações Corretivas</span>
          <textarea placeholder="O que foi feito para corrigir..." />
        </label>
        <label className={styles.campo}>
          <span><Icone><path d="m13 3 8 8-4 4-8-8 4-4ZM4 20l5-5M3 14l7 7" /></Icone>Ações Preventivas</span>
          <textarea placeholder="Recomendações pra evitar recorrência..." />
        </label>
      </div>

      <footer className={styles.rodape}>
        <label className={styles.statusMaquina}>
          <span><Icone><rect x="3" y="5" width="14" height="10" rx="1" /><path d="M17 9h4v5h-4M8 19h5" /></Icone>Novo Status da Máquina</span>
          <select defaultValue="EM_MANUTENCAO"><option value="EM_MANUTENCAO">Em manutenção</option><option value="OPERANDO">Operacional</option><option value="PARADA">Parada</option></select>
        </label>
        <div className={styles.conclusao}><button type="submit">Concluir parecer <span aria-hidden="true">✓</span></button>{mensagem && <p role="status">{mensagem}</p>}</div>
      </footer>
    </form>
  );
}
