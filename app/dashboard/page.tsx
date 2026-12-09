// app/dashboard/page.tsx
import Link from "next/link";
import Form from "next/form";
import type { Prisma } from "@/generated/prisma/client";
import { prisma } from "@/lib/prisma";
import { STATUS_VALUES, first, parseFilters } from "@/lib/filters";
import ServiceForm from "./ServiceForm";

export const dynamic = "force-dynamic";

type RawParams = {
  q?: string | string[];
  status?: string | string[];
  notice?: string | string[];
};

function noticeText(key: string | undefined) {
  if (key === "deleted") return "Service deleted.";
  if (key === "already-deleted") return "That service was already deleted.";
  return undefined;
}

export default async function DashboardPage({
  searchParams,
}: {
  searchParams: Promise<RawParams>;
}) {
  const params = await searchParams;
  const { q, status } = parseFilters(params);
  const notice = noticeText(first(params.notice));
  const hasFilters = Boolean(q || status);

  const where: Prisma.ServiceWhereInput = {};
  if (q) where.name = { contains: q, mode: "insensitive" };
  if (status) where.status = status;

  const services = await prisma.service.findMany({
    where,
    orderBy: { createdAt: "desc" },
  });

  return (
    <div>
      <h1 className="text-2xl font-bold">Services</h1>
      <p className="text-sm text-gray-500">
        Showing {services.length} service{services.length === 1 ? "" : "s"}
      </p>

      {notice && (
        <p role="status" className="mt-4 rounded bg-green-50 p-2 text-sm text-green-700">
          {notice}
        </p>
      )}

      <ServiceForm />

      <Form
        action="/dashboard"
        key={`${q}|${status ?? ""}`}
        className="my-4 flex flex-wrap gap-2"
      >
        <input
          name="q"
          defaultValue={q}
          placeholder="Search by name"
          className="min-w-0 flex-1 rounded border p-2"
        />
        <select
          name="status"
          defaultValue={status ?? ""}
          className="rounded border p-2"
        >
          <option value="">All statuses</option>
          {STATUS_VALUES.map((s) => (
            <option key={s} value={s}>
              {s}
            </option>
          ))}
        </select>
        <button type="submit" className="rounded bg-black px-4 py-2 text-white">
          Search
        </button>
        {hasFilters && (
          <Link href="/dashboard" className="self-center text-sm underline">
            Clear
          </Link>
        )}
      </Form>

      {services.length === 0 ? (
        <div className="rounded border p-6 text-center text-gray-600">
          {hasFilters ? (
            <>
              <p>No services match your search.</p>
              <Link href="/dashboard" className="mt-2 inline-block underline">
                Clear filters
              </Link>
            </>
          ) : (
            <p>No services yet. Add one above.</p>
          )}
        </div>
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