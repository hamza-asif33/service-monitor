// app/dashboard/SubmitButton.tsx
"use client";

import { useFormStatus } from "react-dom";

type Props = {
  label?: string;
  pendingLabel?: string;
  className?: string;
};

export default function SubmitButton({
  label = "Add service",
  pendingLabel = "Saving...",
  className = "bg-black text-white",
}: Props) {
  const { pending } = useFormStatus();

  return (
    <button
      type="submit"
      disabled={pending}
      className={`rounded px-4 py-2 disabled:opacity-50 ${className}`}
    >
      {pending ? pendingLabel : label}
    </button>
  );
}