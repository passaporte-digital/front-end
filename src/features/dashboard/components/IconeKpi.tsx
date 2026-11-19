import type { ReactNode } from "react";

export type TipoIconeKpi = "chamados" | "analise" | "atendimento" | "concluida";

type IconeKpiProps = {
  tipo: TipoIconeKpi;
  className?: string;
};

/**
 * Ícones dos KPIs, redesenhados a partir do mock `telaPricipalProfessor.png`.
 *
 * Os ícones seguem as figuras do Figma e herdam a cor do indicador via `currentColor`.
 */
const DESENHOS: Record<TipoIconeKpi, ReactNode> = {
  chamados: (
    <>
      <rect x="4.6" y="2.6" width="14.8" height="18.8" rx="2.4" />
      <path d="M8.4 13.2l2.4 2.4 5.2-5.3" />
    </>
  ),
  analise: (
    <>
      <rect x="5" y="5" width="14" height="16" rx="2" />
      <path d="M9 3h6v4H9z" />
      <circle cx="12" cy="13" r="4" />
      <path d="M12 11v2l1.5 1" />
    </>
  ),
  atendimento: (
    <>
      <circle cx="12" cy="12.3" r="8.6" />
      <path d="M12 7.4v5l3.1 2" />
    </>
  ),
  concluida: (
    <>
      <circle cx="12" cy="12" r="10" />
      <path
        d="M6.8 12.2l3.3 3.3 7-7.1"
        fill="none"
        strokeWidth="2.2"
      />
    </>
  ),
};

export default function IconeKpi({ tipo, className }: IconeKpiProps) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={tipo === "atendimento" ? 1.6 : 1.8}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
    >
      {DESENHOS[tipo]}
    </svg>
  );
}
