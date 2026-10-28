"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { maquinaService } from "./maquinaService";
import { USAR_DADOS_DEMO, listarMaquinasDemo } from "./dadosDemo";
import type { Maquina } from "./maquina";

const IMAGEM_FALLBACK = "/images/maquinas/sem-imagem.svg";

/** Fonte única da listagem: demo ou API, conforme a flag em `dadosDemo.ts`. */
async function carregarMaquinas(): Promise<Maquina[]> {
  if (USAR_DADOS_DEMO) return listarMaquinasDemo();
  return maquinaService.listarMaquinas();
}

function CardMaquina({ maquina }: { maquina: Maquina }) {
  const [imgSrc, setImgSrc] = useState(
    maquina.urlFoto || maquina.url_foto || IMAGEM_FALLBACK
  );

  const statusTexto = maquina.status || "Operacional";
  const stLower = statusTexto.toLowerCase();
  const isOperacional =
    stLower.includes("operacional") ||
    stLower.includes("dispon") ||
    stLower.includes("ativ");
  const isManutencao =
    stLower.includes("manuten") || stLower.includes("reparo");

  return (
    <div className="flex flex-col rounded-2xl border border-gray-200 bg-white p-5 shadow-sm transition hover:shadow-md">
      {/* Cabeçalho do Card */}
      <div className="flex items-start justify-between gap-2 mb-3">
        <div>
          <span className="text-xs font-bold text-blue-600 bg-blue-50 px-2 py-0.5 rounded">
            {maquina.codigo || `#${maquina.id}`}
          </span>
          <h3 className="mt-1 text-lg font-bold text-gray-900 leading-snug">
            {maquina.nome}
          </h3>
        </div>
        <span
          className={`rounded-full px-3 py-1 text-xs font-extrabold ${
            isOperacional
              ? "bg-[#3ca92c] text-black"
              : isManutencao
              ? "bg-amber-100 text-amber-800"
              : "bg-red-100 text-red-800"
          }`}
        >
          {statusTexto}
        </span>
      </div>

      {/* Imagem */}
      <div className="relative w-full aspect-[16/10] overflow-hidden rounded-xl bg-gray-100 border border-gray-100 mb-3">
        <Image
          src={imgSrc}
          alt={maquina.nome}
          fill
          unoptimized
          onError={() => setImgSrc(IMAGEM_FALLBACK)}
          className="object-cover"
          sizes="(max-width: 768px) 100vw, 350px"
        />
      </div>

      {/* Descrição */}
      <p className="line-clamp-2 text-xs text-gray-600 leading-relaxed mb-4 flex-1">
        {maquina.descricao || "Sem descrição informada."}
      </p>

      {/* Ação */}
      <Link
        href={`/professor/maquinas/${maquina.id}`}
        className="mt-auto block w-full rounded-lg bg-blue-600 py-2.5 text-center text-xs font-semibold text-white shadow-sm transition hover:bg-blue-700"
      >
        Ver Detalhes
      </Link>
    </div>
  );
}

export default function MaquinasPage() {
  const [maquinas, setMaquinas] = useState<Maquina[]>([]);
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState<string | null>(null);

  async function buscarMaquinas() {
    setCarregando(true);
    setErro(null);
    try {
      const dados = await carregarMaquinas();
      setMaquinas(dados);
    } catch (e) {
      setErro(
        e instanceof Error
          ? e.message
          : "Erro ao conectar à API (http://localhost:8080/maquinas)"
      );
      setMaquinas([]);
    } finally {
      setCarregando(false);
    }
  }

  useEffect(() => {
    let cancelado = false;

    carregarMaquinas()
      .then((dados) => {
        if (!cancelado) setMaquinas(dados);
      })
      .catch((e: unknown) => {
        if (cancelado) return;
        setErro(
          e instanceof Error
            ? e.message
            : "Erro ao conectar à API (http://localhost:8080/maquinas)"
        );
        setMaquinas([]);
      })
      .finally(() => {
        if (!cancelado) setCarregando(false);
      });

    return () => {
      cancelado = true;
    };
  }, []);

  return (
    <section className="flex flex-col gap-6">
      <div className="flex flex-col gap-4 @md:flex-row @md:items-center @md:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">
            Máquinas e Equipamentos
          </h1>
          <p className="mt-1 text-sm text-gray-500">
            Consulte as máquinas cadastradas no sistema.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <Link
            href="/professor/maquinas/historico"
            className="rounded-lg border border-gray-300 bg-white px-4 py-2 text-sm font-semibold text-gray-700 shadow-sm transition hover:bg-gray-50"
          >
            Histórico
          </Link>
          <Link
            href="/professor/maquinas/cadastro"
            className="flex items-center gap-1.5 rounded-lg bg-blue-600 px-4 py-2 text-sm font-semibold text-white shadow-sm transition hover:bg-blue-700"
          >
            <span>+</span>
            Nova Máquina
          </Link>
        </div>
      </div>

      {erro && (
        <div className="mb-6 rounded-xl border border-red-200 bg-red-50 p-4 text-red-700">
          <div className="flex items-center justify-between">
            <div>
              <p className="font-semibold text-sm">Falha ao buscar máquinas na API:</p>
              <p className="text-xs mt-0.5">{erro}</p>
            </div>
            <button
              onClick={buscarMaquinas}
              className="rounded-lg bg-red-600 px-3 py-1.5 text-xs font-semibold text-white hover:bg-red-700 transition"
            >
              Tentar novamente
            </button>
          </div>
        </div>
      )}

      {carregando ? (
        <div className="grid grid-cols-1 gap-6 @md:grid-cols-2 @3xl:grid-cols-3">
          {[1, 2, 3].map((i) => (
            <div
              key={i}
              className="h-72 rounded-2xl bg-white border border-gray-200 p-5 shadow-sm animate-pulse"
            />
          ))}
        </div>
      ) : maquinas.length === 0 && !erro ? (
        <div className="rounded-xl border border-gray-200 bg-white p-8 text-center">
          <h2 className="text-lg font-semibold text-gray-700">
            Nenhuma máquina encontrada no banco
          </h2>
          <p className="mt-2 text-sm text-gray-500">
            Cadastre uma nova máquina ou verifique a conexão com a API em http://localhost:8080/maquinas.
          </p>
          <Link
            href="/professor/maquinas/cadastro"
            className="mt-4 inline-block rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-blue-700 transition"
          >
            Cadastrar primeira máquina
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-6 @md:grid-cols-2 @3xl:grid-cols-3">
          {maquinas.map((maquina) => (
            <CardMaquina key={maquina.id} maquina={maquina} />
          ))}
        </div>
      )}
    </section>
  );
}
