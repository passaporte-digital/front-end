export default function Loading() {
  return (
    <section className="min-h-screen bg-[#f3f5f9] flex items-center justify-center p-4 sm:p-8 md:p-12">
      <div className="w-full max-w-[860px] mx-auto bg-white rounded-[28px] border border-[#d6e4f0] shadow-[0_8px_30px_rgba(0,0,0,0.06)] p-6 sm:p-8 md:p-9 animate-pulse">
        {/* Cabeçalho */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 pb-5 border-b border-[#9fc2e4]">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-lg bg-sky-100" />
            <div className="space-y-2">
              <div className="h-7 w-52 rounded bg-sky-100" />
              <div className="h-4 w-72 rounded bg-slate-100" />
            </div>
          </div>
          <div className="h-10 w-36 rounded-full bg-emerald-100" />
        </div>

        {/* Conteúdo */}
        <div className="grid grid-cols-1 md:grid-cols-12 mt-5 gap-6">
          <div className="md:col-span-7 space-y-6 md:pr-7 md:border-r border-[#9fc2e4]">
            <div className="grid grid-cols-2 gap-4 pb-4 border-b border-[#9fc2e4]">
              <div className="space-y-2">
                <div className="h-4 w-20 rounded bg-sky-100" />
                <div className="h-6 w-32 rounded bg-slate-100" />
              </div>
              <div className="space-y-2">
                <div className="h-4 w-32 rounded bg-sky-100" />
                <div className="h-6 w-36 rounded bg-slate-100" />
              </div>
            </div>
            <div className="space-y-2">
              <div className="h-4 w-24 rounded bg-sky-100" />
              <div className="h-3 w-full rounded bg-slate-100" />
              <div className="h-3 w-full rounded bg-slate-100" />
              <div className="h-3 w-4/5 rounded bg-slate-100" />
            </div>
          </div>
          <div className="md:col-span-5 flex flex-col items-center">
            <div className="h-4 w-24 rounded bg-sky-100 mb-3" />
            <div className="w-full aspect-[16/10] rounded-[18px] bg-slate-100" />
          </div>
        </div>
      </div>
    </section>
  );
}
