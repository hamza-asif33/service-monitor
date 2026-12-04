// app/dashboard/[id]/page.tsx
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Service } from "@/lib/types";

export default async function ServiceDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  const res = await fetch(
    `http://localhost:4001/items/${encodeURIComponent(id)}`,
    { cache: "no-store" }
  );

  if (res.status === 404) notFound();
  if (!res.ok) throw new Error(`Failed to load service (HTTP ${res.status})`);

  const service: Service = await res.json();

  return (
    <div>
      <Link href="/dashboard" className="text-sm underline">
        ← Back to dashboard
      </Link>
      <h1 className="mt-4 text-2xl font-bold">{service.name}</h1>
      <dl className="mt-4 space-y-1">
        <div>Status: {service.status}</div>
        <div>Latency: {service.latencyMs} ms</div>
        <div>ID: {service.id}</div>
      </dl>
    </div>
  );
}