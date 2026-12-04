// app/dashboard/page.tsx
import Link from "next/link";
import type { Service } from "@/lib/types";
import { addService } from "./actions";
import SubmitButton from "./SubmitButton";

type ItemsResponse = {
  serverTimestamp: string;
  items: Service[];
};

export default async function DashboardPage() {
  const res = await fetch("http://localhost:4001/items", {
    cache: "no-store",
  });

  if (!res.ok) {
    throw new Error(`Failed to load services (HTTP ${res.status})`);
  }

  const data: ItemsResponse = await res.json();

  return (
    <div>
      <h1 className="text-2xl font-bold">Services</h1>
      <p className="text-sm text-gray-500">
        Server timestamp: {data.serverTimestamp}
      </p>

      <form action={addService} className="my-6 grid gap-3 rounded border p-4">
        <h2 className="font-semibold">Add a service</h2>

        <input
          name="name"
          placeholder="Service name"
          required
          className="rounded border p-2"
        />

        <select
          name="status"
          defaultValue="healthy"
          className="rounded border p-2"
        >
          <option value="healthy">healthy</option>
          <option value="degraded">degraded</option>
          <option value="down">down</option>
        </select>

        <input
          name="latencyMs"
          type="number"
          min={0}
          placeholder="Latency (ms)"
          required
          className="rounded border p-2"
        />

        <SubmitButton />
      </form>

      <ul className="grid gap-3">
        {data.items.map((s) => (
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
    </div>
  );
}