// app/dashboard/error.tsx
"use client";

import { startTransition } from "react";
import { useRouter } from "next/navigation";

export default function DashboardError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  const router = useRouter();

  return (
    <div className="rounded border border-red-300 bg-red-50 p-6">
      <h2 className="text-lg font-bold text-red-700">Something went wrong</h2>
      <p className="mt-1 text-sm text-red-600">{error.message}</p>
      <button
        onClick={() =>
          startTransition(() => {
            router.refresh();
            reset();
          })
        }
        className="mt-4 rounded bg-red-600 px-4 py-2 text-white"
      >
        Try Again
      </button>
    </div>
  );
}