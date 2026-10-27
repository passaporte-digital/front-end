"use client";

import { Suspense, useEffect, useState } from "react";
import { useParams } from "next/navigation";
import { DetalhesMaquina, maquinaService, type Maquina } from "@/features/maquinas";

function ConteudoDetalhesMaquina() {
    const { id } = useParams<{ id: string }>();
    const [maquina, setMaquina] = useState<Maquina | null>(null);

    useEffect(() => {
        if (!id) return;
        async function carregar() {
            try {
                const dados = await maquinaService.obterMaquinaPorId(id);
                setMaquina(dados);
            } catch {
                // Fallback enquanto a API não responde
            }
        }
        carregar();
    }, [id]);

    return <DetalhesMaquina id={id} maquina={maquina} />;
}

export default function CardDetalhesMaquinaPage() {
    return (
        <Suspense fallback={<div className="p-8 text-center text-gray-400">Carregando detalhes...</div>}>
            <ConteudoDetalhesMaquina />
        </Suspense>
    );
}
