"use client";

import { useActionState } from "react";
import Link from "next/link";
import { trackCaseAction, type TrackCaseResult } from "@/app/track/actions";
import { CaseTimeline } from "@/components/cases/CaseTimeline";
import { DeadlineChip } from "@/components/ui/DeadlineChip";

const initialState: TrackCaseResult | undefined = undefined;

const STATUS_LABEL: Record<string, string> = {
  new: "Reading your ticket",
  reviewing: "Reviewing the details",
  appealing: "Preparing your appeal",
  paying: "Awaiting payment",
  paid: "Paid",
  appealed: "Sent — awaiting the issuer's decision",
  evidence_requested: "The issuer has asked for evidence",
  transferred: "Liability transferred to the hirer",
  closed: "Closed",
};

/** Anonymous "Track my case" (2026-12) — no account needed, matching the
 * pattern a competitor's site uses: a case reference plus the email on
 * the account that created it. Deliberately shows status/timeline/deadline
 * only, never the drafted letter or evidence — reading those still needs
 * a real sign-in. */
export function TrackCaseForm() {
  const [state, formAction, pending] = useActionState(trackCaseAction, initialState);
  const result = state && !("error" in state) ? state : null;

  return (
    <main className="min-h-full bg-planal-bg px-5 py-8 pb-16 text-planal-ink">
      <div className="mx-auto max-w-md">
        <div className="flex items-center justify-between">
          <Link href="/" className="font-[family-name:var(--font-display)] text-lg font-bold">
            Planal
          </Link>
          <Link href="/login" className="text-sm font-medium text-planal-ink-muted hover:text-planal-ink">
            Log in
          </Link>
        </div>

        <div className="mt-6">
          <h1 className="font-[family-name:var(--font-display)] text-2xl font-bold">Track your case</h1>
          <p className="mt-2 text-base text-planal-ink-muted">
            Enter your case reference and the email you used, no sign-in needed. You&apos;ll see where it is
            and your deadline — sign in with the same email to read the full appeal or a decision.
          </p>
        </div>

        <form action={formAction} className="mt-6 space-y-3">
          <label htmlFor="reference" className="block text-sm font-medium text-planal-ink">
            Case reference
            <input
              id="reference"
              name="reference"
              required
              placeholder="PL-XXXXXX"
              className="mt-1.5 w-full min-h-11 rounded-xl border border-planal-border bg-planal-surface px-3.5 py-2.5 text-base uppercase text-planal-ink placeholder:text-planal-ink-muted placeholder:normal-case focus:outline-none focus-visible:ring-2 focus-visible:ring-planal-brand focus-visible:ring-offset-1"
            />
            <span className="mt-1 block text-sm font-normal text-planal-ink-muted">
              It starts PL- and is shown on your case page.
            </span>
          </label>

          <label htmlFor="email" className="block text-sm font-medium text-planal-ink">
            Your email
            <input
              id="email"
              name="email"
              type="email"
              required
              className="mt-1.5 w-full min-h-11 rounded-xl border border-planal-border bg-planal-surface px-3.5 py-2.5 text-base text-planal-ink placeholder:text-planal-ink-muted focus:outline-none focus-visible:ring-2 focus-visible:ring-planal-brand focus-visible:ring-offset-1"
            />
          </label>

          {state && "error" in state && (
            <p className="text-sm text-planal-danger-text" role="alert">
              {state.error}
            </p>
          )}

          <button
            type="submit"
            disabled={pending}
            className="min-h-11 w-full rounded-2xl bg-planal-brand px-4 py-3 text-base font-semibold text-white transition-opacity hover:opacity-90 focus:outline-none focus-visible:ring-2 focus-visible:ring-planal-brand-dark focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {pending ? "Looking it up…" : "See my case"}
          </button>
        </form>

        {result && (
          <div className="mt-6 rounded-2xl border border-planal-border bg-planal-surface p-5">
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="font-[family-name:var(--font-display)] text-lg font-bold">{result.vrm ?? "Case"}</p>
                <p className="text-sm text-planal-ink-muted">{result.issuerName ?? "Reading the ticket…"}</p>
              </div>
              <DeadlineChip
                deadline={result.finalDeadline}
                settled={["paid", "closed", "appealed", "transferred"].includes(result.status)}
              />
            </div>

            <p className="mt-3 text-base text-planal-ink">
              {STATUS_LABEL[result.status] ?? result.status}
            </p>

            {result.lastReplySummary && (
              <p className="mt-2 text-sm text-planal-ink-muted">Latest reply: {result.lastReplySummary}</p>
            )}

            <div className="mt-4 rounded-xl bg-planal-bg p-4">
              <CaseTimeline
                uploadedAt={result.createdAt}
                detailsConfirmedAt={result.detailsConfirmedAt}
                appealReadyAt={result.appealReadyAt}
                sentAt={result.sentAt}
              />
            </div>

            <Link
              href="/login"
              className="mt-4 block text-center text-sm font-medium text-planal-brand-dark hover:underline"
            >
              Sign in to read the full appeal or a decision
            </Link>
          </div>
        )}
      </div>
    </main>
  );
}
