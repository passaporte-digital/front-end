"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { CardMaquina, maquinaService, type Maquina } from "@/features/maquinas";

export default function MaquinasPage() {
    const [maquinas, setMaquinas] = useState<Maquina[]>([]);

    useEffect(() => {
        async function buscarMaquinas() {
            try {
                const dados = await maquinaService.listarMaquinas();
                setMaquinas(dados);
            } catch {
                setMaquinas([]);
            }
        }

        buscarMaquinas();
    }, []);

    return (
        <section className="p-6">
            <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <div>
                    <h1 className="text-2xl font-bold text-gray-800">
                        Máquinas e Equipamentos
                    </h1>
                    <p className="mt-1 text-sm text-gray-500">
                        Consulte as máquinas e visualize seus detalhes.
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

            {maquinas.length === 0 ? (
                <div className="rounded-xl border border-gray-200 bg-white p-8 text-center">
                    <h2 className="text-lg font-semibold text-gray-700">
                        Nenhuma máquina encontrada
                    </h2>
                    <p className="mt-2 text-sm text-gray-500">
                        As máquinas serão exibidas aqui quando a API estiver implementada.
                    </p>
                </div>
            ) : (
                <div className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3">
                    {maquinas.map((maquina) => (
                        <CardMaquina key={maquina.id} maquina={maquina} />
                    ))}
                </div>
            )}
        </section>
    );
}
