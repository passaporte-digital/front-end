"use client";

import { useEffect, useState } from "react";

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
    const [carregando, setCarregando] = useState(true);

    useEffect(() => {
        async function buscarMaquinas() {
            try {
                // Quando a API estiver pronta, faça a requisição para o endpoint de máquinas.
                // Exemplo futuro:
                // const resposta = await fetch("URL_DA_API/maquinas");
                // if (!resposta.ok) throw new Error("Erro ao buscar máquinas");
                // const dados: Maquina[] = await resposta.json();
                // setMaquinas(dados);
            } catch (erro) {
                console.error("Erro ao buscar máquinas:", erro);
            } finally {
                setCarregando(false);
            }
        }

        buscarMaquinas();
    }, []);

    function handleVerDetalhes(maquina: Maquina) {
        // Implementar navegação para os detalhes da máquina.
        console.log("Máquina selecionada:", maquina);
    }

    if (carregando) {
        return (
            <section className="w-full">
                <p className="text-center text-gray-500">
                    Carregando máquinas...
                </p>
            </section>
        );
    }

    return (
        <section className="w-full">
            <div className="grid grid-cols-1 gap-7 sm:grid-cols-2 xl:grid-cols-3">
                {maquinas.map((maquina) => (
                    <article
                        key={maquina.id}
                        className="flex h-[215px] min-w-0 flex-col rounded-[20px] border border-[#0866c6] bg-white p-[11px] shadow-[1px_2px_2px_rgba(0,0,0,0.18)] transition-shadow duration-200 hover:shadow-md"
                    >
                        <div className="flex min-h-0 flex-1 gap-[10px]">
                            <div className="h-[112px] w-[48%] shrink-0 overflow-hidden rounded-[14px] bg-gray-100">
                                {maquina.url_foto && (
                                    <img
                                        src={maquina.url_foto}
                                        alt={maquina.nome}
                                        className="h-full w-full object-cover"
                                    />
                                )}
                            </div>

                            <div className="flex min-w-0 flex-1 flex-col items-start">
                                <span className="text-[16px] font-bold leading-5 text-[#0066c5]">
                                    #{maquina.codigo}
                                </span>

                                <h2 className="mt-1 line-clamp-1 text-[18px] font-bold leading-6 text-black">
                                    {maquina.nome}
                                </h2>

                                <span
                                    className={`mt-2 rounded-full px-2 py-[3px] text-[10px] font-semibold leading-none text-white ${
                                        maquina.status.toLowerCase() === "disponível"
                                            ? "bg-green-600"
                                            : maquina.status.toLowerCase() === "em manutenção"
                                                ? "bg-yellow-500"
                                                : "bg-red-500"
                                    }`}
                                >
                                    {maquina.status}
                                </span>

                                <p className="mt-2 line-clamp-2 text-[10px] leading-[15px] text-black">
                                    {maquina.descricao || "Sem descrição disponível."}
                                </p>
                            </div>
                        </div>

                        <div className="my-[10px] shrink-0 border-t border-[#0866c6]/70" />

                        <div className="flex shrink-0 items-center justify-end">
                            <button
                                type="button"
                                onClick={() => handleVerDetalhes(maquina)}
                                className="flex h-[28px] min-w-0 flex-1 items-center justify-center rounded-full bg-[#0866c6] px-3 text-[14px] font-semibold text-white transition-colors duration-200 hover:bg-[#004f9f] focus:outline-none focus:ring-2 focus:ring-[#0866c6] focus:ring-offset-2"
                            >
                                Ver Detalhes
                            </button>
                        </div>
                    </article>
                ))}
            </div>

            {!carregando && maquinas.length === 0 && (
                <p className="mt-8 text-center text-gray-500">
                    Nenhuma máquina encontrada.
                </p>
            )}
        </section>
    );
}