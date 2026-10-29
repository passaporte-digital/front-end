export default function Loading() {
  return (
    <div className="flex justify-center">
      <div className="w-full max-w-[860px] mx-auto rounded-[20px] border border-[#d6e4f0] p-5 @xl:p-8 animate-pulse">
        {/* Cabeçalho */}
        <div className="flex flex-col gap-4 border-b border-[#9fc2e4] pb-5 @lg:flex-row @lg:items-center @lg:justify-between">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-lg bg-sky-100" />
            <div className="space-y-2">
              <div className="h-7 w-52 max-w-full rounded bg-sky-100" />
              <div className="h-4 w-72 max-w-full rounded bg-slate-100" />
            </div>
          </div>
          <div className="h-10 w-36 rounded-full bg-emerald-100" />
        </div>

        {/* Conteúdo */}
        <div className="grid grid-cols-1 @xl:grid-cols-12 mt-5 gap-6">
          <div className="@xl:col-span-7 space-y-6 @xl:pr-7 @xl:border-r border-[#9fc2e4]">
            <div className="grid grid-cols-1 @md:grid-cols-2 gap-4 pb-4 border-b border-[#9fc2e4]">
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
          <div className="@xl:col-span-5 flex flex-col items-center">
            <div className="h-4 w-24 rounded bg-sky-100 mb-3" />
            <div className="w-full aspect-[16/10] rounded-[18px] bg-slate-100" />
          </div>
        </div>
      </div>
    </div>
  );
}
