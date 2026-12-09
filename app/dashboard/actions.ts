// app/dashboard/actions.ts
"use server";
import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { Prisma } from "@/generated/prisma/client";
import { prisma } from "@/lib/prisma";
import { calculateStatus } from "@/lib/status";
import { validateServiceInput, type FormState } from "@/lib/validation";

export async function createService(
  _prev: FormState,
  formData: FormData
): Promise<FormState> {
  const values = {
    name: String(formData.get("name") ?? ""),
    latencyMs: String(formData.get("latencyMs") ?? ""),
  };

  const result = validateServiceInput(formData);
  if (!result.ok) return { ok: false, errors: result.errors, values };

  const { name, latencyMs } = result.data;

  try {
    await prisma.service.create({
      data: { name, latencyMs, status: calculateStatus(latencyMs) },
    });
  } catch (e) {
    if (e instanceof Prisma.PrismaClientKnownRequestError && e.code === "P2002") {
      return {
        ok: false,
        errors: { name: "A service with this name already exists." },
        values,
      };
    }
    throw e; // unexpected problem (like the database being down) → error.tsx
  }

  revalidatePath("/dashboard");
  return { ok: true, message: `Service "${name}" was created.` };
}
export async function deleteService(id: string): Promise<void> {
  try {
    await prisma.service.delete({ where: { id } });
  } catch (e) {
    // P2025 = record not found: someone already deleted it
    if (e instanceof Prisma.PrismaClientKnownRequestError && e.code === "P2025") {
      revalidatePath("/dashboard");
      redirect("/dashboard?notice=already-deleted");
    }
    throw e;
  }

  revalidatePath("/dashboard");
  redirect("/dashboard?notice=deleted");
}

export async function updateService(
  id: string,
  _prev: FormState,
  formData: FormData
): Promise<FormState> {
  const values = {
    name: String(formData.get("name") ?? ""),
    latencyMs: String(formData.get("latencyMs") ?? ""),
  };

  const result = validateServiceInput(formData);
  if (!result.ok) return { ok: false, errors: result.errors, values };

  const { name, latencyMs } = result.data;

  try {
    await prisma.service.update({
      where: { id },
      data: { name, latencyMs, status: calculateStatus(latencyMs) },
    });
  } catch (e) {
    if (e instanceof Prisma.PrismaClientKnownRequestError) {
      if (e.code === "P2002") {
        return {
          ok: false,
          errors: { name: "Another service already uses this name." },
          values,
        };
      }
      if (e.code === "P2025") {
        return {
          ok: false,
          formError: "This service no longer exists. It may have been deleted.",
          values,
        };
      }
    }
    throw e;
  }

  revalidatePath("/dashboard");
  revalidatePath(`/dashboard/${id}`);
  return {
    ok: true,
    message: "Service updated.",
    values: { name, latencyMs: String(latencyMs) },
  };
}