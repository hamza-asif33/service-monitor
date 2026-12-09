// app/dashboard/[id]/DeleteButton.tsx
"use client";

import { useState } from "react";
import { deleteService } from "@/app/dashboard/actions";
import SubmitButton from "@/app/dashboard/SubmitButton";

export default function DeleteButton({ id, name }: { id: string; name: string }) {
  const [confirming, setConfirming] = useState(false);

  if (!confirming) {
    return (
      <button
        type="button"
        onClick={() => setConfirming(true)}
        className="rounded border border-red-300 px-4 py-2 text-red-700"
      >
        Delete
      </button>
    );
  }

  return (
    <form
      action={deleteService.bind(null, id)}
      className="rounded border border-red-300 bg-red-50 p-4"
    >
      <p className="text-sm text-red-800">
        Permanently delete <strong>{name}</strong>? This cannot be undone.
      </p>
      <div className="mt-3 flex gap-2">
        <SubmitButton
          label="Yes, delete"
          pendingLabel="Deleting..."
          className="bg-red-600 text-white"
        />
        <button
          type="button"
          onClick={() => setConfirming(false)}
          className="rounded border px-4 py-2"
        >
          Cancel
        </button>
      </div>
    </form>
  );
}