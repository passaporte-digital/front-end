"use client";

import { useEffect, useState } from "react";
import { CardMaquina, maquinaService, type Maquina } from "@/features/maquinas";

export default function TelaCardMaquinas() {
    const [maquinas, setMaquinas] = useState<Maquina[]>([]);

    useEffect(() => {
        async function buscarMaquinas() {
            try {
                const dados = await maquinaService.listarMaquinas();
                setMaquinas(dados);
            } catch {
                // Enquanto a API não estiver conectada, mantém array vazio
                setMaquinas([]);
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
                        <CardMaquina key={maquina.id} maquina={maquina} />
                    ))}
                </div>
            )}
        </section>
    );
}
