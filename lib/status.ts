// lib/status.ts
import type { ServiceStatus } from "../generated/prisma/client";

export function calculateStatus(latencyMs: number): ServiceStatus {
  if (latencyMs >= 500) return "DOWN";
  if (latencyMs >= 200) return "DEGRADED";
  return "HEALTHY";
}