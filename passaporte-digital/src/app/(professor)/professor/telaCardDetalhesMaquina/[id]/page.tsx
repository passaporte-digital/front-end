"use client";

import { useState } from "react";
import { useParams } from "next/navigation";

type Maquina = {
    id: number;
    codigo: string;
    nome: string;
    descricao: string | null;
    status: string;
    url_foto: string | null;
};

export default function CardDetalhesMaquina() {
    const { id } = useParams<{ id: string }>();

    const [maquina] = useState<Maquina | null>(null);

    // TODO: Buscar os detalhes da máquina na API utilizando o id da rota.
    // const resposta = await fetch(`URL_DA_API/maquinas/${id}`);
    // const dados: Maquina = await resposta.json();
    // setMaquina(dados);

    return (
        <section className="p-4 md:p-8">
            <div className="mx-auto w-full max-w-5xl rounded-2xl bg-black p-6 text-white shadow-2xl md:p-8">
                {/* Cabeçalho */}
                <div className="flex flex-col gap-5 border-b border-blue-500 pb-6 md:flex-row md:items-center md:justify-between">
                    <div>
                        <p className="text-sm text-gray-400">
                            Detalhes do equipamento
                        </p>

                        <h1 className="mt-1 text-2xl font-bold text-blue-400 md:text-3xl">
                            Equipamento #{id}
                        </h1>

                        <p className="mt-2 text-sm text-gray-400">
                            Informações da máquina cadastrada no sistema.
                        </p>
                    </div>

                    <span className="w-fit rounded-full bg-gray-700 px-6 py-3 text-sm font-semibold text-gray-200">
                        {maquina?.status ?? "Status não informado"}
                    </span>
                </div>

                {/* Conteúdo dos detalhes */}
                <div className="grid grid-cols-1 gap-8 pt-6 md:grid-cols-5">
                    {/* Informações da máquina */}
                    <div className="space-y-6 md:col-span-3">
                        <div className="grid grid-cols-1 gap-5 border-b border-gray-700 pb-6 sm:grid-cols-2">
                            <div>
                                <h2 className="text-sm font-semibold text-blue-400">
                                    Máquina
                                </h2>

                                <p className="mt-2 text-lg font-medium text-white">
                                    {maquina?.nome ?? "Aguardando API"}
                                </p>
                            </div>

                            <div>
                                <h2 className="text-sm font-semibold text-blue-400">
                                    Código
                                </h2>

                                <p className="mt-2 text-lg font-medium text-white">
                                    {maquina?.codigo ?? "Não informado"}
                                </p>
                            </div>
                        </div>

                        {/* Descrição */}
                        <div>
                            <h2 className="text-lg font-semibold text-blue-400">
                                Descrição
                            </h2>

                            <p className="mt-3 text-sm leading-7 text-gray-300">
                                {maquina?.descricao ??
                                    "A descrição da máquina será exibida aqui quando a API estiver implementada."}
                            </p>
                        </div>
                    </div>

                    {/* Evidências */}
                    <div className="flex flex-col border-t border-gray-700 pt-6 md:col-span-2 md:border-l md:border-t-0 md:pl-8 md:pt-0">
                        <h2 className="text-center text-lg font-semibold text-blue-400">
                            Evidências
                        </h2>

                        <div className="relative mt-5 flex min-h-56 flex-1 items-center justify-center overflow-hidden rounded-xl border border-gray-700 bg-gray-900">
                            {maquina?.url_foto ? (
                                <img
                                    src={maquina.url_foto}
                                    alt={`Foto de ${maquina.nome}`}
                                    className="absolute inset-0 h-full w-full object-cover"
                                />
                            ) : (
                                <p className="px-4 text-center text-sm text-gray-500">
                                    Imagem da máquina será exibida aqui.
                                </p>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}