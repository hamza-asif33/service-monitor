// app/dashboard/actions.ts
"use server";

import { revalidatePath } from "next/cache";

export async function addService(formData: FormData) {
  const name = String(formData.get("name") ?? "").trim();
  const status = String(formData.get("status") ?? "healthy");
  const latencyMs = Number(formData.get("latencyMs"));

  const res = await fetch("http://localhost:4001/items", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "x-intern-token": "intern-2026",
    },
    body: JSON.stringify({ name, status, latencyMs }),
    cache: "no-store",
  });

  if (!res.ok) {
    throw new Error(`Could not add service (HTTP ${res.status})`);
  }

  revalidatePath("/dashboard");
}