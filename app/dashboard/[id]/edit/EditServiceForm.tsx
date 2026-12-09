// app/dashboard/[id]/edit/EditServiceForm.tsx
"use client";

import { useActionState } from "react";
import { updateService } from "@/app/dashboard/actions";
import type { FormState } from "@/lib/validation";
import SubmitButton from "@/app/dashboard/SubmitButton";

const initialState: FormState = { ok: false };

type Props = { id: string; name: string; latencyMs: number };

export default function EditServiceForm({ id, name, latencyMs }: Props) {
  const [state, formAction] = useActionState(
    updateService.bind(null, id),
    initialState
  );

  return (
    <form action={formAction} className="mt-4 grid max-w-md gap-3">
      {state.message && (
        <p role="status" className="rounded bg-green-50 p-2 text-sm text-green-700">
          {state.message}
        </p>
      )}
      {state.formError && (
        <p role="alert" className="rounded bg-red-50 p-2 text-sm text-red-700">
          {state.formError}
        </p>
      )}

      <div>
        <label htmlFor="name" className="text-sm font-medium">Name</label>
        <input
          id="name"
          name="name"
          defaultValue={state.values?.name ?? name}
          className="mt-1 w-full rounded border p-2"
        />
        {state.errors?.name && (
          <p className="mt-1 text-sm text-red-600">{state.errors.name}</p>
        )}
      </div>

      <div>
        <label htmlFor="latencyMs" className="text-sm font-medium">Latency (ms)</label>
        <input
          id="latencyMs"
          name="latencyMs"
          inputMode="numeric"
          defaultValue={state.values?.latencyMs ?? String(latencyMs)}
          className="mt-1 w-full rounded border p-2"
        />
        {state.errors?.latencyMs && (
          <p className="mt-1 text-sm text-red-600">{state.errors.latencyMs}</p>
        )}
      </div>

      <p className="text-sm text-gray-500">
        Status is calculated automatically from latency.
      </p>

      <SubmitButton label="Save changes" pendingLabel="Saving..." />
    </form>
  );
}