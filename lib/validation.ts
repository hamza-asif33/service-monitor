// lib/validation.ts
export type FieldErrors = { name?: string; latencyMs?: string };

export type FormState = {
  ok: boolean;
  message?: string;
  formError?: string;
  errors?: FieldErrors;
  values?: { name: string; latencyMs: string };
};

type Result =
  | { ok: true; data: { name: string; latencyMs: number } }
  | { ok: false; errors: FieldErrors };

export function validateServiceInput(formData: FormData): Result {
  const errors: FieldErrors = {};

  const rawName = formData.get("name");
  const name = typeof rawName === "string" ? rawName.trim() : "";
  if (!name) errors.name = "Name is required.";
  else if (name.length > 100) errors.name = "Name must be 100 characters or fewer.";

  const rawLatency = formData.get("latencyMs");
  const latencyText = typeof rawLatency === "string" ? rawLatency.trim() : "";
  let latencyMs = 0;

  if (!latencyText) {
    errors.latencyMs = "Latency is required.";
  } else if (!/^\d+$/.test(latencyText)) {
    errors.latencyMs = "Latency must be a whole number of 0 or more.";
  } else {
    latencyMs = Number(latencyText);
    if (latencyMs > 2_147_483_647) errors.latencyMs = "Latency is too large.";
  }

  if (Object.keys(errors).length > 0) return { ok: false, errors };
  return { ok: true, data: { name, latencyMs } };
}