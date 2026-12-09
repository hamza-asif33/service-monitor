// app/dashboard/[id]/edit/page.tsx
import Link from "next/link";
import { notFound } from "next/navigation";
import { prisma } from "@/lib/prisma";
import EditServiceForm from "./EditServiceForm";

export const dynamic = "force-dynamic";

export default async function EditServicePage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  const service = await prisma.service.findUnique({ where: { id } });
  if (!service) notFound();

  return (
    <div>
      <Link href={`/dashboard/${service.id}`} className="text-sm underline">
        ← Back to details
      </Link>
      <h1 className="mt-4 text-2xl font-bold">Edit {service.name}</h1>
      <EditServiceForm
        id={service.id}
        name={service.name}
        latencyMs={service.latencyMs}
      />
    </div>
  );
}