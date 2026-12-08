// app/dashboard/[id]/page.tsx
import Link from "next/link";
import { notFound } from "next/navigation";
import { prisma } from "@/lib/prisma";

export const dynamic = "force-dynamic";

export default async function ServiceDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  const service = await prisma.service.findUnique({ where: { id } });
  if (!service) notFound();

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
        <div>Created: {service.createdAt.toISOString()}</div>
        <div>Updated: {service.updatedAt.toISOString()}</div>
      </dl>
    </div>
  );
}