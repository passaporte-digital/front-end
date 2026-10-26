export default function Loading() {
    return (
        <div className="grid grid-cols-1 gap-6 p-6 md:grid-cols-2 xl:grid-cols-3">
            {Array.from({ length: 6 }).map((_, index) => (
                <div
                    key={index}
                    className="animate-pulse overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm"
                >
                    {/* Imagem da máquina */}
                    <div className="h-48 w-full bg-gray-200" />

                    {/* Informações da máquina */}
                    <div className="space-y-4 p-5">
                        {/* Código */}
                        <div className="h-4 w-1/3 rounded bg-gray-200" />

                        {/* Nome */}
                        <div className="h-6 w-3/4 rounded bg-gray-200" />

                        {/* Status */}
                        <div className="h-6 w-1/4 rounded-full bg-gray-200" />

                        {/* Descrição */}
                        <div className="space-y-2">
                            <div className="h-4 w-full rounded bg-gray-200" />
                            <div className="h-4 w-5/6 rounded bg-gray-200" />
                        </div>

                        {/* Separador */}
                        <div className="border-t border-gray-200" />

                        {/* Botão */}
                        <div className="h-10 w-full rounded-lg bg-gray-200" />
                    </div>
                </div>
            ))}
        </div>
    );
}