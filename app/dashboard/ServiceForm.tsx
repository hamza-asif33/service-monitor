// app/dashboard/ServiceForm.tsx
"use client";

import { useActionState } from "react";
import { createService } from "./actions";
import type { FormState } from "@/lib/validation";
import SubmitButton from "./SubmitButton";

const initialState: FormState = { ok: false };

export default function ServiceForm() {
  const [state, formAction] = useActionState(createService, initialState);

  return (
    <form action={formAction} className="my-6 grid gap-3 rounded border p-4">
      <h2 className="font-semibold">Add a service</h2>

      {state.message && (
        <p role="status" className="rounded bg-green-50 p-2 text-sm text-green-700">
          {state.message}
        </p>
      )}

      <div>
        <input
          name="name"
          placeholder="Service name"
          defaultValue={state.values?.name}
          className="w-full rounded border p-2"
        />
        {state.errors?.name && (
          <p className="mt-1 text-sm text-red-600">{state.errors.name}</p>
        )}
      </div>

      <div>
        <input
          name="latencyMs"
          inputMode="numeric"
          placeholder="Latency (ms)"
          defaultValue={state.values?.latencyMs}
          className="w-full rounded border p-2"
        />
        {state.errors?.latencyMs && (
          <p className="mt-1 text-sm text-red-600">{state.errors.latencyMs}</p>
        )}
      </div>

      <SubmitButton />
    </form>
  );
}