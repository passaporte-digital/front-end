import React from "react";
import Image from "next/image";
import { Maquina } from "../types";

export interface MaquinaDetalhesProps {
  id?: string;
  maquina?: Maquina | null;
  nome?: string;
  status?: string;
  ultimaManutencaoData?: string;
  ultimaManutencaoHora?: string;
  descricao?: string;
  evidenciaUrl?: string;
  evidenciaAlt?: string;
}

export function DetalhesMaquina({
  id,
  maquina,
  nome = "Torno CNC",
  status = "Operacional",
  ultimaManutencaoData = "10/09/2026",
  ultimaManutencaoHora = "16:06",
  descricao = "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.",
  evidenciaUrl = "/images/maquinas/evidencia-01.png",
  evidenciaAlt = "Evidências Torno CNC",
}: MaquinaDetalhesProps) {
  // Dados finais combinando objeto maquina e fallbacks fiéis à foto
  const finalId = id || maquina?.id || "01";
  const finalNome = maquina?.nome || nome;
  const finalStatus = maquina?.status || status;
  const finalData = maquina?.ultimaManutencaoData || ultimaManutencaoData;
  const finalHora = maquina?.ultimaManutencaoHora || ultimaManutencaoHora;
  const finalDescricao = maquina?.descricao || descricao;
  const finalEvidencia =
    maquina?.evidenciaUrl ||
    (typeof maquina?.imagem === "string" ? maquina.imagem : undefined) ||
    (typeof maquina?.foto === "string" ? maquina.foto : undefined) ||
    evidenciaUrl;
  const finalEvidenciaAlt = maquina?.evidenciaAlt || evidenciaAlt;

  // Formata o ID para exibir com 2 dígitos se for numérico
  const formattedId = !isNaN(Number(finalId))
    ? String(finalId).padStart(2, "0")
    : String(finalId);

  return (
    <div className="w-full max-w-[860px] mx-auto bg-white rounded-[28px] border border-[#d6e4f0] shadow-[0_8px_30px_rgba(0,0,0,0.06)] p-6 sm:p-8 md:p-9 font-sans">
      {/* Cabeçalho */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 pb-5 border-b border-[#9fc2e4]">
        {/* Esquerda: Ícone do documento + Título e Subtítulo */}
        <div className="flex items-center gap-3">
          <div className="flex-shrink-0 text-[#005eb8]">
            {/* Ícone de documento com dobra/rolo na base igual ao da foto */}
            <svg
              className="w-11 h-11 sm:w-12 sm:h-12"
              viewBox="0 0 44 48"
              fill="none"
              stroke="#005eb8"
              strokeWidth="3"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              {/* Contorno do documento com enrolamento inferior */}
              <path d="M11 5 C11 3.9 11.9 3 13 3 H34 C35.1 3 36 3.9 36 5 V35.5 C36 35.5 36 38.5 32 38.5 H10 C7 38.5 5 36.5 5 34 C5 31.5 7 29.5 10 29.5 H37" />
              {/* Linhas de texto horizontais */}
              <line x1="14" y1="12" x2="28" y2="12" strokeWidth="2.8" />
              <line x1="14" y1="18" x2="28" y2="18" strokeWidth="2.8" />
              <line x1="14" y1="24" x2="22" y2="24" strokeWidth="2.8" />
            </svg>
          </div>

          <div>
            <h1 className="text-2xl sm:text-[28px] font-extrabold text-[#005eb8] tracking-tight leading-none">
              Equipamentos #{formattedId}
            </h1>
            <p className="text-xs sm:text-[13px] text-[#8e9ca7] font-normal mt-1.5">
              Vizualize Informações das máquinas cadastradas no sistema
            </p>
          </div>
        </div>

        {/* Direita: Pílula de Status Operacional */}
        <div className="self-start sm:self-center">
          <span className="inline-flex items-center justify-center px-8 sm:px-11 py-2 sm:py-2.5 rounded-full bg-[#3ca92c] text-black font-extrabold text-sm sm:text-[15px] tracking-wide shadow-sm">
            {finalStatus}
          </span>
        </div>
      </div>

      {/* Seção Central Dividida */}
      <div className="grid grid-cols-1 md:grid-cols-12 mt-5">
        {/* Lado Esquerdo: Informações Técnicas e Descrição (~58%) */}
        <div className="md:col-span-7 flex flex-col justify-between md:pr-7 md:border-r border-[#9fc2e4]">
          {/* Topo do Lado Esquerdo: Máquina e Última Manutenção */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pb-4 border-b border-[#9fc2e4]">
            {/* Bloco Máquina */}
            <div className="sm:pr-4 sm:border-r border-[#9fc2e4]">
              <div className="flex items-center gap-2 text-[#005eb8] font-bold text-sm sm:text-[14px]">
                {/* Ícone de Máquina */}
                <svg
                  className="w-4 h-4 flex-shrink-0"
                  viewBox="0 0 20 20"
                  fill="none"
                  stroke="#005eb8"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <circle cx="5" cy="10" r="3" />
                  <path d="M8 8h9v4H8" />
                  <line x1="12" y1="5" x2="12" y2="8" />
                  <line x1="15" y1="5" x2="15" y2="8" />
                  <circle cx="5" cy="10" r="1" fill="#005eb8" />
                </svg>
                <span>Máquina</span>
              </div>
              <p className="mt-2 text-base sm:text-[17px] font-extrabold text-black tracking-tight">
                {finalNome}
              </p>
            </div>

            {/* Bloco Última Manutenção */}
            <div className="sm:pl-3">
              <div className="flex items-center gap-2 text-[#005eb8] font-bold text-sm sm:text-[14px]">
                {/* Ícone de Calendário */}
                <svg
                  className="w-4 h-4 flex-shrink-0"
                  viewBox="0 0 20 20"
                  fill="none"
                  stroke="#005eb8"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <rect x="2" y="4" width="16" height="14" rx="2" />
                  <line x1="6" y1="2" x2="6" y2="5" />
                  <line x1="14" y1="2" x2="14" y2="5" />
                  <line x1="2" y1="8" x2="18" y2="8" />
                  <rect x="5" y="11" width="2" height="2" fill="#005eb8" />
                  <rect x="9" y="11" width="2" height="2" fill="#005eb8" />
                  <rect x="13" y="11" width="2" height="2" fill="#005eb8" />
                </svg>
                <span>Última Manutenção</span>
              </div>
              <p className="mt-2 text-base sm:text-[17px] font-extrabold text-black tracking-tight whitespace-pre">
                {finalData}   {finalHora}
              </p>
            </div>
          </div>

          {/* Base do Lado Esquerdo: Descrição */}
          <div className="pt-4">
            <h2 className="text-[#005eb8] font-bold text-sm sm:text-[15px] mb-2">
              Descrição
            </h2>
            <p className="text-xs sm:text-[13px] text-[#2b2b2b] leading-[1.65] text-justify sm:text-left">
              {finalDescricao}
            </p>
          </div>
        </div>

        {/* Lado Direito: Evidências (~42%) */}
        <div className="md:col-span-5 flex flex-col items-center justify-start md:pl-7 pt-5 md:pt-0">
          <h2 className="text-[#005eb8] font-bold text-sm sm:text-[15px] mb-2.5 text-center">
            Evidências
          </h2>
          <div className="w-full relative rounded-[18px] overflow-hidden border-2 border-[#3c7fbe] shadow-sm bg-slate-100 aspect-[16/10]">
            <Image
              src={finalEvidencia}
              alt={finalEvidenciaAlt}
              fill
              className="object-cover"
              sizes="(max-width: 768px) 100vw, 360px"
              priority
            />
          </div>
        </div>
      </div>
    </div>
  );
}
