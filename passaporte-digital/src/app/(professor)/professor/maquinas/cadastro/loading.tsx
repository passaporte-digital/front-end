export default function Loading() {
    return (
        <section className="p-4 md:p-8">
            <div className="mx-auto w-full max-w-5xl animate-pulse rounded-2xl bg-white p-6 shadow-2xl md:p-8">
                <div className="mb-6 space-y-2">
                    <div className="h-6 w-48 rounded bg-gray-200" />
                    <div className="h-4 w-64 rounded bg-gray-200" />
                </div>
                <div className="space-y-6">
                    <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
                        <div className="h-12 rounded-lg bg-gray-100" />
                        <div className="h-12 rounded-lg bg-gray-100" />
                    </div>
                    <div className="h-32 rounded-lg bg-gray-100" />
                    <div className="h-40 rounded-lg bg-gray-100" />
                </div>
            </div>
        </section>
    );
}
