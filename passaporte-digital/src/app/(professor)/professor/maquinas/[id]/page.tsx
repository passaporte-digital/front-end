"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useParams } from "next/navigation";
import { maquinaService } from "./maquinaService";
import type { MaquinaDetalhes } from "./maquina";

const IMAGEM_FALLBACK = "/images/maquinas/sem-imagem.svg";

export default function DetalhesMaquinaPage() {
  const params = useParams<{ id: string }>();
  const id = params?.id;

  const [maquina, setMaquina] = useState<MaquinaDetalhes | null>(null);
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState<string | null>(null);
  const [fotoComErro, setFotoComErro] = useState(false);

  async function carregar() {
    if (!id) return;
    setCarregando(true);
    setErro(null);
    setFotoComErro(false);
    try {
      const dados = await maquinaService.obterMaquinaPorId(id);
      setMaquina(dados);
    } catch (e) {
      setErro(
        e instanceof Error
          ? e.message
          : "Erro ao conectar à API (http://localhost:8080/maquinas)"
      );
      setMaquina(null);
    } finally {
      setCarregando(false);
    }
  }

  useEffect(() => {
    carregar();
  }, [id]);

  if (carregando) {
    return (
      <main className="min-h-screen bg-[#f3f5f9] flex items-center justify-center p-4 sm:p-8 md:p-12">
        <div className="w-full max-w-[860px] h-[360px] bg-white rounded-[28px] animate-pulse shadow-sm" />
      </main>
    );
  }

  if (erro || !maquina) {
    return (
      <main className="min-h-screen bg-[#f3f5f9] flex items-center justify-center p-4 sm:p-8 md:p-12 font-sans">
        <div className="w-full max-w-[620px] bg-white rounded-[28px] border border-red-200 p-8 shadow-sm text-center">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-red-100 text-red-600 mb-4">
            <span className="text-xl font-bold">!</span>
          </div>
          <h2 className="text-xl font-bold text-gray-800 mb-2">
            Não foi possível carregar a máquina #{id}
          </h2>
          <p className="text-sm text-gray-600 mb-6">
            {erro || "Máquina não encontrada no banco de dados da API."}
          </p>
          <div className="flex justify-center gap-3">
            <button
              onClick={carregar}
              className="rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-blue-700 transition"
            >
              Tentar novamente
            </button>
            <Link
              href="/professor/maquinas"
              className="rounded-lg border border-gray-300 bg-white px-5 py-2.5 text-sm font-semibold text-gray-700 hover:bg-gray-50 transition"
            >
              Voltar para Máquinas
            </Link>
          </div>
        </div>
      </main>
    );
  }

  // Dados reais retornados pela API (localhost:8080)
  const codigoOuId = maquina.codigo || (maquina.id ? String(maquina.id).padStart(2, "0") : String(id).padStart(2, "0"));
  const nome = maquina.nome ?? "";
  const statusTexto = maquina.status || "Operacional";
  const descricao = maquina.descricao || "Nenhuma descrição cadastrada no sistema.";
  
  // Datas vindas do banco
  const dataManutencao = maquina.ultimaManutencaoData || maquina.ultimaManutencao || "Não registrada";
  const horaManutencao = maquina.ultimaManutencaoHora || "";

  const foto = maquina.urlFoto || maquina.url_foto || IMAGEM_FALLBACK;
  const fotoExibida = fotoComErro ? IMAGEM_FALLBACK : foto;

  const stLower = statusTexto.toLowerCase();
  const isOperacional =
    stLower.includes("operacional") ||
    stLower.includes("dispon") ||
    stLower.includes("ativ");
  const isManutencao =
    stLower.includes("manuten") || stLower.includes("reparo");

  return (
    <main className="min-h-screen bg-[#f3f5f9] flex items-center justify-center p-4 sm:p-8 md:p-12 font-sans">
      {/* Card Principal - Idêntico ao da foto, com dados reais da API */}
      <div className="w-full max-w-[860px] mx-auto bg-white rounded-[28px] border border-[#d6e4f0] shadow-[0_8px_30px_rgba(0,0,0,0.06)] p-6 sm:p-8 md:p-9 text-neutral-900">
        
        {/* Cabeçalho */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 pb-5 border-b border-[#9fc2e4]">
          {/* Esquerda: Ícone do documento + Título e Subtítulo */}
          <div className="flex items-center gap-3">
            <div className="flex-shrink-0 text-[#005eb8]">
              {/* Ícone de documento com enrolamento na base igual ao da foto */}
              <svg
                className="w-11 h-11 sm:w-12 sm:h-12"
                viewBox="0 0 44 48"
                fill="none"
                stroke="#005eb8"
                strokeWidth="3"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M11 5 C11 3.9 11.9 3 13 3 H34 C35.1 3 36 3.9 36 5 V35.5 C36 35.5 36 38.5 32 38.5 H10 C7 38.5 5 36.5 5 34 C5 31.5 7 29.5 10 29.5 H37" />
                <line x1="14" y1="12" x2="28" y2="12" strokeWidth="2.8" />
                <line x1="14" y1="18" x2="28" y2="18" strokeWidth="2.8" />
                <line x1="14" y1="24" x2="22" y2="24" strokeWidth="2.8" />
              </svg>
            </div>

            <div>
              <h1 className="text-2xl sm:text-[28px] font-extrabold text-[#005eb8] tracking-tight leading-none">
                Equipamentos #{codigoOuId}
              </h1>
              <p className="text-xs sm:text-[13px] text-[#8e9ca7] font-normal mt-1.5">
                Vizualize Informações das máquinas cadastradas no sistema
              </p>
            </div>
          </div>

          {/* Direita: Pílula de Status vinda da API */}
          <div className="self-start sm:self-center">
            <span
              className={`inline-flex items-center justify-center px-8 sm:px-11 py-2 sm:py-2.5 rounded-full font-extrabold text-sm sm:text-[15px] tracking-wide shadow-sm ${
                isOperacional
                  ? "bg-[#3ca92c] text-black"
                  : isManutencao
                  ? "bg-amber-400 text-black"
                  : "bg-red-500 text-white"
              }`}
            >
              {statusTexto}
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
                  {nome}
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
                  {dataManutencao} {horaManutencao}
                </p>
              </div>
            </div>

            {/* Base do Lado Esquerdo: Descrição */}
            <div className="pt-4">
              <h2 className="text-[#005eb8] font-bold text-sm sm:text-[15px] mb-2">
                Descrição
              </h2>
              <p className="text-xs sm:text-[13px] text-[#2b2b2b] leading-[1.65] text-justify sm:text-left">
                {descricao}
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
                src={fotoExibida}
                alt={`Evidências ${nome}`}
                fill
                unoptimized
                onError={() => setFotoComErro(true)}
                className="object-cover"
                sizes="(max-width: 768px) 100vw, 360px"
                priority
              />
            </div>
          </div>
        </div>

      </div>
    </main>
  );
}
