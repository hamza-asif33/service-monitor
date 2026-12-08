// app/dashboard/page.tsx
import Link from "next/link";
import { prisma } from "@/lib/prisma";
import ServiceForm from "./ServiceForm";

export const dynamic = "force-dynamic";

export default async function DashboardPage() {
  const services = await prisma.service.findMany({
    orderBy: { createdAt: "desc" },
  });

  return (
    <div>
      <h1 className="text-2xl font-bold">Services</h1>
      <p className="text-sm text-gray-500">{services.length} total</p>

      <ServiceForm />

      {services.length === 0 ? (
        <p className="rounded border p-6 text-center text-gray-600">
          No services yet. Add one above.
        </p>
      ) : (
        <ul className="grid gap-3">
          {services.map((s) => (
            <li key={s.id}>
              <Link
                href={`/dashboard/${s.id}`}
                className="block rounded border p-4 hover:bg-gray-50"
              >
                <div className="font-semibold">{s.name}</div>
                <div className="text-sm text-gray-600">
                  {s.status} · {s.latencyMs} ms
                </div>
              </Link>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}