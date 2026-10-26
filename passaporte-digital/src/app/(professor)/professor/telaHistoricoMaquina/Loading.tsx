export default function Loading() {
  return (
    <section className="p-4 md:p-8">
      <div className="mx-auto w-full max-w-5xl animate-pulse rounded-xl bg-white shadow-sm md:p-8">
        {/* Cabeçalho */}
        <div className="mb-6">
          <div className="h-6 w-32 rounded bg-gray-200" />
          <div className="mt-2 h-4 w-64 rounded bg-gray-100" />
        </div>

        {/* Seletor de equipamento */}
        <div className="mb-6">
          <div className="h-4 w-48 rounded bg-gray-200 mb-2" />
          <div className="h-11 w-full rounded bg-gray-100" />
        </div>

        {/* Card do equipamento */}
        <div className="rounded-xl border border-gray-200 p-6 mb-6">
          <div className="flex items-center gap-3 mb-4">
            <div className="h-6 w-20 rounded bg-gray-200" />
            <div className="h-6 w-40 rounded bg-gray-100" />
            <div className="ml-auto h-9 w-32 rounded-full bg-gray-200" />
          </div>

          <dl className="grid grid-cols-1 gap-4 sm:grid-cols-4">
            {[1, 2, 3, 4].map((i) => (
              <div key={i}>
                <div className="h-4 w-12 rounded bg-gray-200 mb-1" />
                <div className="h-5 w-full rounded bg-gray-100" />
              </div>
            ))}
          </dl>
        </div>

        {/* Solicitações */}
        <div className="mb-6">
          <div className="h-4 w-32 rounded bg-gray-200 mb-4" />
          <div className="rounded-xl border border-gray-200 p-6">
            {/* Badges */}
            <div className="flex flex-wrap gap-2 mb-4">
              {[1, 2, 3].map((i) => (
                <div key={i} className="h-9 w-24 rounded-full bg-gray-200" />
              ))}
            </div>

            <div className="mb-2 flex items-baseline gap-1">
              <div className="h-4 w-12 rounded bg-gray-200" />
              <div className="ml-1 h-5 w-40 rounded bg-gray-100" />
              <div className="ml-auto h-5 w-24 rounded bg-gray-100" />
            </div>

            {/* Relato */}
            <div className="mt-6 space-y-2">
              <div className="h-4 w-16 rounded bg-gray-200" />
              <div className="h-4 w-1/2 rounded bg-gray-100" />
              <div className="h-4 w-4/5 rounded bg-gray-100" />
              <div className="h-4 w-3/5 rounded bg-gray-100" />
            </div>

            {/* Parecer Técnico */}
            <div className="mt-6 space-y-2">
              <div className="h-4 w-20 rounded bg-gray-200" />
              <div className="h-4 w-full rounded bg-gray-100" />
              <div className="h-4 w-5/6 rounded bg-gray-100" />
              <div className="h-4 w-4/6 rounded bg-gray-100" />
            </div>

            {/* Ações */}
            <div className="mt-6 space-y-3">
              <div>
                <div className="h-4 w-16 rounded bg-gray-200 mb-1" />
                <div className="h-4 w-1/2 rounded bg-gray-100" />
                <div className="h-4 w-4/5 rounded bg-gray-100" />
                <div className="h-4 w-3/5 rounded bg-gray-100" />
              </div>
              <div>
                <div className="h-4 w-16 rounded bg-gray-200 mb-1" />
                <div className="h-4 w-1/2 rounded bg-gray-100" />
                <div className="h-4 w-4/5 rounded bg-gray-100" />
                <div className="h-4 w-3/5 rounded bg-gray-100" />
              </div>
            </div>

            <div className="mt-6 pt-4 border-t border-gray-100 flex justify-between">
              <div className="h-4 w-12 rounded bg-gray-200" />
              <div className="h-4 w-20 rounded bg-gray-200" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
