export default function Loading() {
  return (
    <div className="mx-auto w-full max-w-5xl animate-pulse">
      <div className="mb-6 space-y-2">
        <div className="h-7 w-64 rounded bg-gray-200" />
        <div className="h-4 w-96 max-w-full rounded bg-gray-200" />
      </div>
      <div className="mb-6 h-12 w-full max-w-md rounded-lg bg-gray-100" />
      <div className="mb-6 h-48 rounded-xl bg-gray-100" />
      <div className="h-64 rounded-xl bg-gray-100" />
    </div>
  );
}
