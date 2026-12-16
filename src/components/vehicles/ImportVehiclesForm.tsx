"use client";

import { useActionState } from "react";
import { importFleetVehiclesCsvAction, type VehicleActionState } from "@/app/dashboard/vehicles/actions";

const initialState: VehicleActionState = undefined;

export function ImportVehiclesForm() {
  const [state, formAction, pending] = useActionState(importFleetVehiclesCsvAction, initialState);

  return (
    <form action={formAction} className="space-y-4 rounded-2xl border border-planal-border bg-planal-surface p-5">
      <h2 className="font-[family-name:var(--font-display)] text-lg font-bold">Bulk-add vehicles</h2>
      <p className="text-sm text-planal-ink-muted">
        Upload a CSV with one registration number per line (or as the first column).
      </p>

      <input
        name="csv"
        type="file"
        required
        accept=".csv,text/csv"
        className="w-full text-sm text-planal-ink-muted file:mr-3 file:min-h-11 file:rounded-lg file:border-0 file:bg-planal-brand-tint file:px-3 file:py-2 file:text-sm file:font-medium file:text-planal-brand-dark hover:file:bg-planal-brand-tint-2"
      />

      {state && "error" in state && <p className="text-sm text-planal-danger-text">{state.error}</p>}
      {state && "success" in state && <p className="text-sm text-planal-brand-dark">{state.success}</p>}

      <button
        type="submit"
        disabled={pending}
        className="min-h-11 w-full rounded-2xl bg-planal-brand px-4 py-3 text-base font-semibold text-white transition-opacity hover:opacity-90 focus:outline-none focus-visible:ring-2 focus-visible:ring-planal-brand-dark focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-60"
      >
        {pending ? "Importing..." : "Import vehicles"}
      </button>
    </form>
  );
}
