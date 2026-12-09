// lib/filters.ts
export const STATUS_VALUES = ["HEALTHY", "DEGRADED", "DOWN"] as const;
export type StatusValue = (typeof STATUS_VALUES)[number];

type Raw = string | string[] | undefined;

// ?q=a&q=b arrives as an array, so take only the first value
export function first(value: Raw): string | undefined {
  return Array.isArray(value) ? value[0] : value;
}

export function parseFilters(params: { q?: Raw; status?: Raw }): {
  q: string;
  status: StatusValue | undefined;
} {
  const q = (first(params.q) ?? "").trim().slice(0, 100);

  const statusRaw = (first(params.status) ?? "").toUpperCase();
  const status = STATUS_VALUES.find((s) => s === statusRaw);

  return { q, status };
}