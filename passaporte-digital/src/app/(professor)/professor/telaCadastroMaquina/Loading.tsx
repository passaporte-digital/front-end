export default function Loading() {
  return (
    <section className="p-4 md:p-8">
      <div className="mx-auto w-full max-w-5xl animate-pulse rounded-2xl bg-white p-6 shadow-2xl md:p-8">
        {/* Cabeçalho */}
        <div className="mb-6">
          <div className="h-6 w-40 rounded bg-gray-300" />
          <div className="mt-2 h-4 w-56 rounded bg-gray-200" />
        </div>

        {/* Linha: Máquina + Status */}
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
          <div>
            <div className="mb-2 h-4 w-24 rounded bg-gray-300" />
            <div className="h-11 w-full rounded bg-gray-200" />
          </div>
          <div>
            <div className="mb-2 h-4 w-20 rounded bg-gray-300" />
            <div className="h-11 w-full rounded bg-gray-200" />
          </div>
        </div>

        {/* Descrição */}
        <div className="mt-6">
          <div className="mb-2 h-4 w-24 rounded bg-gray-300" />
          <div className="space-y-2">
            <div className="h-4 w-full rounded bg-gray-200" />
            <div className="h-4 w-5/6 rounded bg-gray-200" />
            <div className="h-4 w-4/6 rounded bg-gray-200" />
          </div>
        </div>

        {/* Anexar imagem */}
        <div className="mt-6">
          <div className="mb-2 h-4 w-28 rounded bg-gray-300" />
          <div className="flex flex-col items-center justify-center rounded-lg border-2 border-dashed border-gray-200 bg-gray-50 px-4 py-8">
            <div className="mb-3 h-10 w-10 rounded-full bg-gray-200" />
            <div className="h-4 w-64 rounded bg-gray-200" />
            <div className="mt-2 h-3 w-48 rounded bg-gray-200" />
          </div>
        </div>

        {/* Botão */}
        <div className="mt-6 flex justify-end">
          <div className="h-11 w-40 rounded bg-gray-300" />
        </div>
      </div>
    </section>
  );
}