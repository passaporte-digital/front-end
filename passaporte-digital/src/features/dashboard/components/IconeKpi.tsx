import type { ReactNode } from "react";

export type TipoIconeKpi = "chamados" | "analise" | "atendimento" | "concluida";

type IconeKpiProps = {
  tipo: TipoIconeKpi;
  className?: string;
};

/**
 * Ícones dos KPIs, redesenhados a partir do mock `telaPricipalProfessor.png`.
 *
 * Os três primeiros são traçados (herdam a cor do card via `currentColor`);
 * o de "concluídas" é o círculo verde preenchido com o check escuro.
 */
const DESENHOS: Record<TipoIconeKpi, ReactNode> = {
  chamados: (
    <>
      <rect x="4.6" y="2.6" width="14.8" height="18.8" rx="2.4" />
      <path d="M9.6 16.7l1.1-3.2 4.6-4.6 2.1 2.1-4.6 4.6-3.2 1.1z" />
      <path d="M9.2 6.3h5.6" />
    </>
  ),
  analise: (
    <>
      <rect x="4.3" y="2.6" width="15.4" height="18.8" rx="2.4" />
      <circle cx="10.4" cy="12.2" r="3.5" />
      <path d="M13 14.8l3.6 3.6" />
      <path d="M8.6 6.3h6.8" />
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
      <circle cx="12" cy="12" r="11" fill="#71D56E" stroke="none" />
      <path
        d="M7.1 12.4l3.3 3.3 6.5-6.7"
        fill="none"
        stroke="#0BA200"
        strokeWidth="2.6"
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
