// app/dashboard/loading.tsx
export default function Loading() {
  return (
    <div className="animate-pulse space-y-3">
      <div className="h-8 w-40 rounded bg-gray-200" />
      <div className="h-4 w-64 rounded bg-gray-200" />
      <div className="h-16 rounded bg-gray-200" />
      <div className="h-16 rounded bg-gray-200" />
      <div className="h-16 rounded bg-gray-200" />
    </div>
  );
}