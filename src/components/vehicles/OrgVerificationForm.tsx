"use client";

import { useActionState } from "react";
import { submitOrgVerificationAction, type VehicleActionState } from "@/app/dashboard/vehicles/actions";

const initialState: VehicleActionState = undefined;

const LABEL = "block text-sm font-medium text-planal-amber-text";
const INPUT =
  "mt-1.5 w-full min-h-11 rounded-xl border border-planal-amber-text/30 bg-planal-surface px-3.5 py-2.5 text-base text-planal-ink placeholder:text-planal-ink-muted focus:outline-none focus-visible:ring-2 focus-visible:ring-planal-brand focus-visible:ring-offset-1";

export function OrgVerificationForm() {
  const [state, formAction, pending] = useActionState(submitOrgVerificationAction, initialState);

  return (
    <form
      action={formAction}
      className="space-y-4 rounded-2xl border border-planal-amber-text/20 bg-planal-amber-bg p-5"
    >
      <h2 className="font-[family-name:var(--font-display)] text-lg font-bold text-planal-amber-text">
        Verify your fleet
      </h2>
      <p className="text-sm text-planal-amber-text">
        One check covers your whole fleet — every vehicle you add afterwards is covered by this
        verification, so you won&apos;t need to re-upload anything per vehicle.
      </p>

      <div>
        <label htmlFor="companiesHouseNumber" className={LABEL}>
          Companies House number
        </label>
        <input
          id="companiesHouseNumber"
          name="companiesHouseNumber"
          required
          maxLength={20}
          placeholder="e.g. 12345678"
          className={INPUT}
        />
      </div>

      <div>
        <label htmlFor="documentType" className={LABEL}>
          Proof the vehicles are the business&apos;s
        </label>
        <select id="documentType" name="documentType" required defaultValue="" className={INPUT}>
          <option value="" disabled>
            Choose a document type
          </option>
          <option value="fleet_insurance_schedule">Fleet insurance schedule</option>
          <option value="lease_agreements">Lease agreements</option>
          <option value="director_attestation">Signed director attestation (owned vehicles)</option>
        </select>
      </div>

      <div>
        <label htmlFor="document" className={LABEL}>
          Upload document
        </label>
        <input
          id="document"
          name="document"
          type="file"
          required
          accept="application/pdf,image/*"
          className="mt-1.5 w-full text-sm text-planal-amber-text file:mr-3 file:min-h-11 file:rounded-lg file:border-0 file:bg-planal-amber-text/10 file:px-3 file:py-2 file:text-sm file:font-medium file:text-planal-amber-text hover:file:bg-planal-amber-text/20"
        />
      </div>

      {state && "error" in state && (
        <p className="text-sm text-planal-danger-text" role="alert">
          {state.error}
        </p>
      )}
      {state && "success" in state && (
        <p className="text-sm text-planal-brand-dark" role="status">
          {state.success}
        </p>
      )}

      <button
        type="submit"
        disabled={pending}
        className="min-h-11 w-full rounded-2xl bg-planal-amber-text px-4 py-3 text-base font-semibold text-white transition-opacity hover:opacity-90 focus:outline-none focus-visible:ring-2 focus-visible:ring-planal-amber-text focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-60"
      >
        {pending ? "Submitting..." : "Verify fleet"}
      </button>
    </form>
  );
}
