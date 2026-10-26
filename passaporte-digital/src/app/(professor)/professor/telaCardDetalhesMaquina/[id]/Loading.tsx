export default function Loading() {
    return (
        <section className="p-4 md:p-8">
            <div className="mx-auto w-full max-w-5xl animate-pulse rounded-2xl bg-black p-6 text-white shadow-2xl md:p-8">
                {/* Cabeçalho */}
                <div className="flex flex-col gap-5 border-b border-blue-500 pb-6 md:flex-row md:items-center md:justify-between">
                    <div className="flex-1 space-y-3">
                        <div className="h-4 w-48 rounded bg-gray-700" />

                        <div className="h-9 w-64 max-w-full rounded bg-gray-700" />

                        <div className="h-4 w-80 max-w-full rounded bg-gray-800" />
                    </div>

                    {/* Status */}
                    <div className="h-12 w-48 max-w-full rounded-full bg-gray-700" />
                </div>

                {/* Conteúdo */}
                <div className="grid grid-cols-1 gap-8 pt-6 md:grid-cols-5">
                    {/* Informações da máquina */}
                    <div className="space-y-6 md:col-span-3">
                        <div className="grid grid-cols-1 gap-5 border-b border-gray-700 pb-6 sm:grid-cols-2">
                            <div className="space-y-3">
                                <div className="h-5 w-24 rounded bg-gray-700" />
                                <div className="h-6 w-40 rounded bg-gray-800" />
                            </div>

                            <div className="space-y-3">
                                <div className="h-5 w-20 rounded bg-gray-700" />
                                <div className="h-6 w-32 rounded bg-gray-800" />
                            </div>
                        </div>

                        {/* Descrição */}
                        <div className="space-y-4">
                            <div className="h-6 w-32 rounded bg-gray-700" />

                            <div className="h-4 w-full rounded bg-gray-800" />
                            <div className="h-4 w-full rounded bg-gray-800" />
                            <div className="h-4 w-4/5 rounded bg-gray-800" />
                            <div className="h-4 w-3/5 rounded bg-gray-800" />
                        </div>
                    </div>

                    {/* Evidências */}
                    <div className="flex flex-col border-t border-gray-700 pt-6 md:col-span-2 md:border-l md:border-t-0 md:pl-8 md:pt-0">
                        <div className="mx-auto h-6 w-28 rounded bg-gray-700" />

                        <div className="mt-5 min-h-56 flex-1 rounded-xl border border-gray-700 bg-gray-900" />
                    </div>
                </div>
            </div>
        </section>
    );
}