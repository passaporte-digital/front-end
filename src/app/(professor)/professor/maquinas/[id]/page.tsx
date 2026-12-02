"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useParams } from "next/navigation";
import { maquinaService } from "./maquinaService";
import type { MaquinaDetalhes } from "./maquina";
import IconeCalendarioCard from "@/components/layout/IconeCalendarioCard";
import IconeMaquinaCard from "@/components/layout/IconeMaquinaCard";
import IconeDocumento from "@/components/layout/IconeDocumento";

const IMAGEM_FALLBACK = "/images/maquinas/sem-imagem.svg";

function formatarDataHoraManutencao(valor?: string | null): string | null {
  if (!valor) return null;
  const data = new Date(valor);
  if (Number.isNaN(data.getTime())) return null;
  return new Intl.DateTimeFormat("pt-BR", { dateStyle: "short", timeStyle: "short" }).format(data);
}

export default function DetalhesMaquinaPage({ id: idInformado }: { id?: string } = {}) {
  const params = useParams<{ id: string }>();
  const id = idInformado ?? params?.id;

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
    if (!id) return;
    let cancelado = false;

    maquinaService
      .obterMaquinaPorId(id)
      .then((dados) => {
        if (!cancelado) setMaquina(dados);
      })
      .catch((e: unknown) => {
        if (cancelado) return;
        setErro(
          e instanceof Error
            ? e.message
            : "Erro ao conectar à API (http://localhost:8080/maquinas)"
        );
        setMaquina(null);
      })
      .finally(() => {
        if (!cancelado) setCarregando(false);
      });

    return () => {
      cancelado = true;
    };
  }, [id]);

  if (carregando) {
    return (
      <div className="flex justify-center">
        <div className="h-[360px] w-full max-w-[860px] animate-pulse rounded-[20px] bg-gray-100" />
      </div>
    );
  }

  if (erro || !maquina) {
    return (
      <div className="flex justify-center font-sans">
        <div className="w-full max-w-[620px] rounded-[20px] border border-red-200 p-8 text-center">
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
      </div>
    );
  }

  // Dados reais retornados pela API (localhost:8080)
  const codigoOuId = maquina.codigo || (maquina.id ? String(maquina.id).padStart(2, "0") : String(id).padStart(2, "0"));
  const nome = maquina.nome ?? "";
  const statusOriginal = maquina.status || "Status não informado";
  const statusTexto = statusOriginal.replaceAll("_", " ");
  const descricao = maquina.descricao || "Nenhuma descrição cadastrada no sistema.";
  
  // Datas vindas do banco
  const dataHoraManutencao = formatarDataHoraManutencao(maquina.ultimaManutencaoEm);
  const dataManutencao = dataHoraManutencao || maquina.ultimaManutencaoData || maquina.ultimaManutencao || "Não foi registrada ainda";
  const horaManutencao = dataHoraManutencao ? "" : maquina.ultimaManutencaoHora || "";

  const foto = maquina.urlFoto || maquina.url_foto || IMAGEM_FALLBACK;
  const fotoExibida = fotoComErro ? IMAGEM_FALLBACK : foto;

  const stLower = statusTexto.toLowerCase();
  const isOperacional =
    stLower.includes("operacional") ||
    stLower.includes("dispon") ||
    stLower.includes("ativ") ||
    stLower.includes("operando");
  const isManutencao =
    stLower.includes("manuten") || stLower.includes("reparo");

  return (
    <div className="flex justify-center font-sans">
      {/* Card Principal - Idêntico ao da foto, com dados reais da API */}
      <div className="mx-auto w-full max-w-[860px] p-3 text-neutral-900 xl:p-5">
        
        {/* Cabeçalho */}
        <div className="flex flex-col gap-4 border-b border-[#9fc2e4] pb-2 lg:flex-row lg:items-center lg:justify-between">
          {/* Esquerda: Ícone do documento + Título e Subtítulo */}
          <div className="flex items-center gap-3">
            <div className="mb-5">
              {/* Ícone de documento com enrolamento na base igual ao da foto */}
              <IconeDocumento
                width={40}
                height={40}
              />
            </div>

            <div>
              <h1 className="text-2xl md:text-[28px] font-extrabold text-[#005eb8] tracking-tight leading-none">
                Equipamentos #{codigoOuId}
              </h1>
              <p className="text-xs md:text-[13px] text-[#8e9ca7] font-normal mt-1.5">
                Vizualize Informações das máquinas cadastradas no sistema
              </p>
            </div>
          </div>

          {/* Direita: Pílula de Status vinda da API */}
          <div className="self-start md:self-center">
            <span
              className={`inline-flex items-center justify-center px-8 md:px-11 py-2 md:py-2.5 rounded-full font-extrabold text-sm md:text-[15px] tracking-wide shadow-sm ${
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
        <div className="grid grid-cols-1 gap-5 xl:grid-cols-12 mt-2">
          {/* Lado Esquerdo: Informações Técnicas e Descrição (~58%) */}
          <div className="xl:col-span-7 flex flex-col gap-6 xl:pr-7 xl:border-r border-[#9fc2e4]">
            {/* Topo do Lado Esquerdo: Máquina e Última Manutenção */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pb-2 border-b border-[#9fc2e4]">
              {/* Bloco Máquina */}
              <div className="md:pr-4 md:border-r border-[#9fc2e4]">
                <div className="flex items-center justify-center gap-2 text-[#005eb8] font-bold text-lg md:text-[20px]">
                  {/* Ícone de Máquina */}
                  <IconeMaquinaCard
                    width={22}
                    height={22}
                  />
                  <span>Máquina</span>
                </div>
                <p className="mt-0 min-w-0 items-center justify-self-center break-words [overflow-wrap:anywhere] text-base md:text-[15px] font-semibold text-black tracking-tight">
                  {nome}
                </p>
              </div>

              {/* Bloco Última Manutenção */}
              <div className="md:pl-3">
                <div className="flex items-center justify-center gap-1 text-[#005eb8] font-bold text-sm md:text-[17px]">
                  {/* Ícone de Calendário */}
                  <IconeCalendarioCard
                    width={22}
                    height={22}
                  />
                  <span>Última Manutenção</span>
                </div>
                <p className="mt-2 items-center justify-self-center text-base md:text-[15px] font-semibold text-black tracking-tight whitespace-pre">
                  {dataManutencao} {horaManutencao}
                </p>
              </div>
            </div>

            {/* Base do Lado Esquerdo: Descrição */}
            <div className="">
              <h2 className="text-[#005eb8] font-bold text-sm md:text-[20px] mb-0">
                Descrição
              </h2>
              <p className="min-w-0 break-words [overflow-wrap:anywhere] font-semibold text-xs md:text-[15px] text-[#2b2b2b] leading-[1.65] text-justify md:text-left">
                {descricao}
              </p>
            </div>
          </div>

          {/* Lado Direito: Evidências (~42%) */}
          <div className="xl:col-span-5 flex flex-col items-center justify-start xl:pl-7 pt-5 xl:pt-0">
            <h2 className="text-[#005eb8] font-bold text-sm md:text-[20px] mb-2.5 text-center">
              Evidências
            </h2>
            <div className="w-full relative rounded-[18px] overflow-hidden border-1 border-[#3c7fbe] shadow-sm bg-slate-100 aspect-[16/10]">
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
    </div>
  );
}
