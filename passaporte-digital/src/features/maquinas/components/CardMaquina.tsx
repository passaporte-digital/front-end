import Image from "next/image";
import Link from "next/link";
import type { Maquina } from "../types/maquina.types";

type CardMaquinaProps = {
    maquina: Maquina;
};

export function CardMaquina({ maquina }: CardMaquinaProps) {
    const isDisponivel = maquina.status === "Disponível" || maquina.status === "ATIVA";
    const isManutencao = maquina.status === "Em Manutenção" || maquina.status === "MANUTENCAO";

    const badgeClass = isDisponivel
        ? "bg-green-100 text-green-700"
        : isManutencao
          ? "bg-yellow-100 text-yellow-700"
          : "bg-red-100 text-red-700";

    return (
        <article className="overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm transition-shadow hover:shadow-md">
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
                        className={`inline-flex rounded-full px-3 py-1 text-xs font-medium ${badgeClass}`}
                    >
                        {maquina.status}
                    </span>
                </div>

                {/* Descrição */}
                <p className="mt-3 min-h-12 text-sm leading-5 text-gray-600">
                    {maquina.descricao || "Nenhuma descrição disponível."}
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
    );
}
