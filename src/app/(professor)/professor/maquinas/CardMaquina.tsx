"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import type { Maquina } from "./maquina";

const IMAGEM_FALLBACK =
  "https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=800&q=80";

export function CardMaquina({ maquina }: { maquina: Maquina }) {
  const [imgSrc, setImgSrc] = useState(
    maquina.urlFoto || maquina.url_foto || IMAGEM_FALLBACK
  );

  const isOperacional =
    maquina.status?.toLowerCase() === "operacional" ||
    maquina.status?.toLowerCase() === "disponível" ||
    maquina.status?.toLowerCase() === "disponivel";

  return (
    <div className="flex flex-col rounded-2xl border border-gray-200 bg-white p-5 shadow-sm transition hover:shadow-md">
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
              : "bg-amber-100 text-amber-800"
          }`}
        >
          {maquina.status}
        </span>
      </div>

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

      <p className="line-clamp-2 text-xs text-gray-600 leading-relaxed mb-4 flex-1">
        {maquina.descricao || "Sem descrição informada."}
      </p>

      <Link
        href={`/professor/maquinas/${maquina.id}`}
        className="mt-auto block w-full rounded-lg bg-blue-600 py-2.5 text-center text-xs font-semibold text-white shadow-sm transition hover:bg-blue-700"
      >
        Ver Detalhes
      </Link>
    </div>
  );
}
