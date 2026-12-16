"use client";

import { useRef } from "react";
import { useActionState } from "react";
import { assignVehicleDriverAction, type VehicleActionState } from "@/app/dashboard/vehicles/actions";

const initialState: VehicleActionState = undefined;

export function AssignDriverSelect({
  vehicleId,
  currentDriverUserId,
  members,
}: {
  vehicleId: string;
  currentDriverUserId: string | null;
  members: { userId: string; label: string }[];
}) {
  const [state, formAction] = useActionState(assignVehicleDriverAction, initialState);
  const formRef = useRef<HTMLFormElement>(null);

  return (
    <form ref={formRef} action={formAction}>
      <input type="hidden" name="vehicleId" value={vehicleId} />
      <select
        name="driverUserId"
        defaultValue={currentDriverUserId ?? ""}
        onChange={() => formRef.current?.requestSubmit()}
        aria-label="Assigned driver"
        className="min-h-11 rounded-xl border border-planal-border bg-planal-surface px-2 py-1 text-sm text-planal-ink focus:outline-none focus-visible:ring-2 focus-visible:ring-planal-brand focus-visible:ring-offset-1"
      >
        <option value="">Unassigned</option>
        {members.map((m) => (
          <option key={m.userId} value={m.userId}>
            {m.label}
          </option>
        ))}
      </select>
      {state && "error" in state && (
        <p className="mt-1 text-sm text-planal-danger-text" role="alert">
          {state.error}
        </p>
      )}
    </form>
  );
}
