// app/dashboard/[id]/not-found.tsx
import Link from "next/link";

export default function ServiceNotFound() {
  return (
    <div className="rounded border p-6 text-center">
      <h2 className="text-xl font-bold">Service not found</h2>
      <p className="mt-2 text-gray-600">That service doesn&apos;t exist.</p>
      <Link href="/dashboard" className="mt-4 inline-block underline">
        Back to dashboard
      </Link>
    </div>
  );
}