"use client";

import { useActionState } from "react";
import { reportFleetTicketAction, type VehicleActionState } from "@/app/dashboard/vehicles/actions";

const initialState: VehicleActionState = undefined;

const LABEL = "block text-sm text-planal-ink";
const INPUT =
  "mt-1 w-full min-h-11 rounded-xl border border-planal-border bg-planal-surface px-3.5 py-2.5 text-base text-planal-ink placeholder:text-planal-ink-muted focus:outline-none focus-visible:ring-2 focus-visible:ring-planal-brand focus-visible:ring-offset-1";

const ISSUER_TYPES = [
  { value: "council_pcn", label: "Council PCN" },
  { value: "tfl_pcn", label: "TfL PCN" },
  { value: "congestion_charge", label: "Congestion Charge" },
  { value: "ulez", label: "ULEZ" },
  { value: "dart_charge", label: "Dart Charge" },
  { value: "private_pcn", label: "Private parking operator" },
  { value: "bus_lane", label: "Bus lane" },
  { value: "moving_traffic", label: "Moving traffic" },
];

/** The only way to log a ticket against a fleet vehicle from the dashboard
 * today besides the automatic inbound-email scan — typed in, no OCR. Once
 * saved, compute_case_route() (0043) decides appeal vs transfer_liability
 * vs needs_review exactly as it does for an email-scanned case. */
export function ReportFleetTicketForm({ vehicles }: { vehicles: { id: string; vrm: string }[] }) {
  const [state, formAction, pending] = useActionState(reportFleetTicketAction, initialState);

  return (
    <form action={formAction} className="space-y-3 rounded-2xl border border-planal-border bg-planal-surface p-5">
      <h3 className="font-[family-name:var(--font-display)] text-base font-bold">Report a ticket</h3>
      <p className="text-sm text-planal-ink-muted">
        Received a PCN by post rather than to a connected inbox? Add it here.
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

      <div className="grid grid-cols-2 gap-3">
        <label className={LABEL}>
          Issuer name
          <input name="issuerName" required placeholder="e.g. ParkingEye Ltd" className={INPUT} />
        </label>
        <label className={LABEL}>
          Issuer type
          <select name="issuerType" defaultValue="" className={INPUT}>
            <option value="">Not sure</option>
            {ISSUER_TYPES.map((t) => (
              <option key={t.value} value={t.value}>
                {t.label}
              </option>
            ))}
          </select>
        </label>
      </div>

      <label className={LABEL}>
        Reference number <span className="text-planal-ink-muted">(optional)</span>
        <input name="referenceNumber" className={INPUT} />
      </label>

      <label className={LABEL}>
        Date and time of the contravention
        <input name="eventDatetime" type="datetime-local" required className={INPUT} />
      </label>

      <label className={LABEL}>
        Location <span className="text-planal-ink-muted">(optional)</span>
        <input name="locationText" className={INPUT} />
      </label>

      <label className={LABEL}>
        Amount (£) <span className="text-planal-ink-muted">(optional)</span>
        <input name="amountFull" inputMode="decimal" placeholder="70" className={INPUT} />
      </label>

      {state && "error" in state && <p className="text-sm text-planal-danger-text">{state.error}</p>}
      {state && "success" in state && <p className="text-sm text-planal-brand-dark">{state.success}</p>}

      <button
        type="submit"
        disabled={pending}
        className="min-h-11 w-full rounded-2xl bg-planal-brand px-4 py-3 text-base font-semibold text-white transition-opacity hover:opacity-90 focus:outline-none focus-visible:ring-2 focus-visible:ring-planal-brand-dark focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-60"
      >
        {pending ? "Saving…" : "Report ticket"}
      </button>
    </form>
  );
}
