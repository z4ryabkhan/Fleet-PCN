"use client";

import { useActionState } from "react";
import { addHireRecordAction, type VehicleActionState } from "@/app/dashboard/vehicles/actions";

const initialState: VehicleActionState = undefined;

const LABEL = "block text-sm text-planal-ink";
const INPUT =
  "mt-1 w-full min-h-11 rounded-xl border border-planal-border bg-planal-surface px-3.5 py-2.5 text-base text-planal-ink placeholder:text-planal-ink-muted focus:outline-none focus-visible:ring-2 focus-visible:ring-planal-brand focus-visible:ring-offset-1";

/** Build brief Phase 4: logs who had a fleet/rental vehicle and when, so a
 * PCN landing on that vehicle for a date inside this window gets routed to
 * transfer_liability instead of an appeal (compute_case_route(), 0043). */
export function HireRecordForm({ vehicles }: { vehicles: { id: string; vrm: string }[] }) {
  const [state, formAction, pending] = useActionState(addHireRecordAction, initialState);

  return (
    <form action={formAction} className="space-y-3 rounded-2xl border border-planal-border bg-planal-surface p-5">
      <h3 className="font-[family-name:var(--font-display)] text-base font-bold">Log a hire</h3>
      <p className="text-sm text-planal-ink-muted">
        A PCN dated inside this window gets routed to a transfer-of-liability letter naming the hirer, instead of
        an appeal.
      </p>

      <label className={LABEL}>
        Vehicle
        <select name="vehicleId" required defaultValue="" className={INPUT}>
          <option value="" disabled>
            Choose a vehicle
          </option>
          {vehicles.map((v) => (
            <option key={v.id} value={v.id}>
              {v.vrm}
            </option>
          ))}
        </select>
      </label>

      <label className={LABEL}>
        Hirer name
        <input name="hirerName" required className={INPUT} />
      </label>

      <label className={LABEL}>
        Hirer address <span className="text-planal-ink-muted">(goes on the transfer letter)</span>
        <textarea name="hirerAddress" required rows={2} className={INPUT} />
      </label>

      <label className={LABEL}>
        Hirer email <span className="text-planal-ink-muted">(optional)</span>
        <input name="hirerEmail" type="email" className={INPUT} />
      </label>

      <div className="grid grid-cols-2 gap-3">
        <label className={LABEL}>
          Hire starts
          <input name="startAt" type="datetime-local" required className={INPUT} />
        </label>
        <label className={LABEL}>
          Hire ends
          <input name="endAt" type="datetime-local" required className={INPUT} />
        </label>
      </div>

      <label className={LABEL}>
        Hire agreement <span className="text-planal-ink-muted">(optional — attached to the transfer letter)</span>
        <input
          name="agreement"
          type="file"
          accept="application/pdf,image/*"
          className="mt-1 w-full text-sm text-planal-ink-muted file:mr-3 file:min-h-11 file:rounded-lg file:border-0 file:bg-planal-brand-tint file:px-3 file:py-2 file:text-sm file:font-medium file:text-planal-brand-dark hover:file:bg-planal-brand-tint-2"
        />
      </label>

      {state && "error" in state && <p className="text-sm text-planal-danger-text">{state.error}</p>}
      {state && "success" in state && <p className="text-sm text-planal-brand-dark">{state.success}</p>}

      <button
        type="submit"
        disabled={pending}
        className="min-h-11 w-full rounded-2xl bg-planal-brand px-4 py-3 text-base font-semibold text-white transition-opacity hover:opacity-90 focus:outline-none focus-visible:ring-2 focus-visible:ring-planal-brand-dark focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-60"
      >
        {pending ? "Saving…" : "Log hire"}
      </button>
    </form>
  );
}
