"use client";

import { useCallback, useEffect, useId, useRef, useState, type ReactNode } from "react";
import { X } from "lucide-react";
import Footer from "@/components/layout/Footer";
import Header from "@/components/layout/Header";
import Sidebar from "@/components/layout/Sidebar";
import styles from "./layout.module.css";

export default function EstruturaAluno({ children, className }: {
  children: ReactNode;
  className: string;
}) {
  const [menuAberto, setMenuAberto] = useState(false);
  const idMenu = useId();
  const botaoMenu = useRef<HTMLButtonElement>(null);
  const botaoFechar = useRef<HTMLButtonElement>(null);
  const painelMenu = useRef<HTMLDivElement>(null);
  const fecharMenu = useCallback(() => setMenuAberto(false), []);

  useEffect(() => {
    if (!menuAberto) return;

    const telaMobile = window.matchMedia("(max-width: 760px)");
    const painel = painelMenu.current;
    const gatilho = botaoMenu.current;
    const overflowAnterior = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    botaoFechar.current?.focus({ preventScroll: true });

    function fecharNoDesktop(evento: MediaQueryListEvent) {
      if (!evento.matches) fecharMenu();
    }

    function navegarNoMenu(evento: KeyboardEvent) {
      if (evento.key === "Escape") {
        evento.preventDefault();
        fecharMenu();
        return;
      }
      if (evento.key !== "Tab") return;

      const controles = painel?.querySelectorAll<HTMLElement>("button:not(:disabled), a[href]");
      if (!controles?.length) return;
      const primeiro = controles[0];
      const ultimo = controles[controles.length - 1];
      const foco = document.activeElement;

      if (!painel?.contains(foco) || foco === (evento.shiftKey ? primeiro : ultimo)) {
        evento.preventDefault();
        (evento.shiftKey ? ultimo : primeiro).focus();
      }
    }

    telaMobile.addEventListener("change", fecharNoDesktop);
    window.addEventListener("popstate", fecharMenu);
    document.addEventListener("keydown", navegarNoMenu);

    return () => {
      telaMobile.removeEventListener("change", fecharNoDesktop);
      window.removeEventListener("popstate", fecharMenu);
      document.removeEventListener("keydown", navegarNoMenu);
      document.body.style.overflow = overflowAnterior;
      if (telaMobile.matches) gatilho?.focus({ preventScroll: true });
    };
  }, [fecharMenu, menuAberto]);

  return (
    <div className={`${className} ${styles.shell}`}>
      <Header
        idMenu={idMenu}
        menuAberto={menuAberto}
        botaoMenuRef={botaoMenu}
        onAbrirMenu={() => setMenuAberto(true)}
      />

      <div className={styles.body}>
        {menuAberto && <div className={styles.fundoMenu} onClick={fecharMenu} aria-hidden="true" />}

        <div
          id={idMenu}
          ref={painelMenu}
          className={styles.painelMenu}
          data-aberto={menuAberto}
          role={menuAberto ? "dialog" : undefined}
          aria-modal={menuAberto || undefined}
          aria-label={menuAberto ? "Menu do aluno" : undefined}
        >
          <button
            type="button"
            ref={botaoFechar}
            className={styles.fecharMenu}
            aria-label="Fechar menu do aluno"
            onClick={fecharMenu}
          >
            <X size={23} aria-hidden="true" />
          </button>
          <Sidebar onNavegar={fecharMenu} />
        </div>

        <main className={styles.main} inert={menuAberto}>
          {children}
        </main>
      </div>

      <Footer />
    </div>
  );
}
