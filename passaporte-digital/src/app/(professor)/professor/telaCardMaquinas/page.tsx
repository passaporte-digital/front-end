"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";

type Maquina = {
    id: number;
    codigo: string;
    nome: string;
    descricao: string | null;
    status: string;
    url_foto: string | null;
};

export default function TelaCardMaquinas() {
    const [maquinas, setMaquinas] = useState<Maquina[]>([]);

    useEffect(() => {
        async function buscarMaquinas() {
            try {
                // TODO: Implementar a chamada para a API de máquinas.
                // const resposta = await fetch("URL_DA_API/maquinas");
                // if (!resposta.ok) {
                //     throw new Error("Erro ao buscar máquinas");
                // }
                // const dados: Maquina[] = await resposta.json();
                // setMaquinas(dados);
            } catch (erro) {
                console.error("Erro ao buscar máquinas:", erro);
            }
        }

        buscarMaquinas();
    }, []);

    return (
        <section className="p-6">
            <div className="mb-6">
                <h1 className="text-2xl font-bold text-gray-800">
                    Máquinas e Equipamentos
                </h1>

                <p className="mt-1 text-sm text-gray-500">
                    Consulte as máquinas e visualize seus detalhes.
                </p>
            </div>

            {maquinas.length === 0 ? (
                <div className="rounded-xl border border-gray-200 bg-white p-8 text-center">
                    <h2 className="text-lg font-semibold text-gray-700">
                        Nenhuma máquina encontrada
                    </h2>

                    <p className="mt-2 text-sm text-gray-500">
                        As máquinas serão exibidas aqui quando a API estiver
                        implementada.
                    </p>
                </div>
            ) : (
                <div className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3">
                    {maquinas.map((maquina) => (
                        <article
                            key={maquina.id}
                            className="overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm transition-shadow hover:shadow-md"
                        >
                            {/* Imagem da máquina */}
                            <div className="relative h-48 w-full bg-gray-100">
                                {maquina.url_foto ? (
                                    <Image
                                        src={maquina.url_foto}
                                        alt={maquina.nome}
                                        fill
                                        sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 33vw"
                                        className="object-cover"
                                    />
                                ) : (
                                    <div className="flex h-full items-center justify-center text-sm text-gray-400">
                                        Imagem indisponível
                                    </div>
                                )}
                            </div>

                            {/* Informações da máquina */}
                            <div className="p-5">
                                <p className="text-xs font-medium text-gray-500">
                                    Código: {maquina.codigo}
                                </p>

                                <h2 className="mt-2 text-lg font-semibold text-gray-800">
                                    {maquina.nome}
                                </h2>

                                {/* Status */}
                                <div className="mt-3">
                                    <span
                                        className={`inline-flex rounded-full px-3 py-1 text-xs font-medium ${
                                            maquina.status === "Disponível"
                                                ? "bg-green-100 text-green-700"
                                                : maquina.status === "Em Manutenção"
                                                  ? "bg-yellow-100 text-yellow-700"
                                                  : "bg-red-100 text-red-700"
                                        }`}
                                    >
                                        {maquina.status}
                                    </span>
                                </div>

                                {/* Descrição */}
                                <p className="mt-3 min-h-12 text-sm leading-5 text-gray-600">
                                    {maquina.descricao ||
                                        "Nenhuma descrição disponível."}
                                </p>

                                <div className="my-4 border-t border-gray-200" />

                                {/* Link para os detalhes */}
                                <Link
                                    href={`/professor/telaCardDetalhesMaquina/${maquina.id}`}
                                    className="flex w-full items-center justify-center rounded-lg bg-blue-600 px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-blue-700"
                                >
                                    Ver Detalhes
                                </Link>
                            </div>
                        </article>
                    ))}
                </div>
            )}
        </section>
    );
}