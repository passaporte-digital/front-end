export default function Loading() {
    return (
        <section className="p-4 md:p-8">
            <div className="mx-auto w-full max-w-5xl animate-pulse rounded-xl bg-white p-6 shadow-sm md:p-8">
                <div className="mb-6 space-y-2">
                    <div className="h-7 w-64 rounded bg-gray-200" />
                    <div className="h-4 w-96 rounded bg-gray-200" />
                </div>
                <div className="mb-6 h-12 w-full max-w-md rounded-lg bg-gray-100" />
                <div className="h-48 rounded-xl bg-gray-100 mb-6" />
                <div className="h-64 rounded-xl bg-gray-100" />
            </div>
        </section>
    );
}
