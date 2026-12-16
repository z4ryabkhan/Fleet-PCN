import { redirect } from "next/navigation";
import Link from "next/link";
import { getSupabaseServerClient } from "@/lib/supabase/server";
import { ensureAccountProvisioned } from "@/lib/account";
import { DeadlineChip } from "@/components/ui/DeadlineChip";

export const metadata = { title: "Fleet dashboard — Planal" };

// Part 2.3: "Fleet reporting: monthly summary (tickets caught, value
// managed, deadlines hit, discount value saved)". Never built before this
// — see docs/DPIA.md and the master plan's own feature list, which named
// this explicitly. Scoped to the current calendar month, computed here in
// the app layer (no stored procedure) rather than as a stored report,
// matching how the rest of this codebase favours simple app-layer
// queries over database-side aggregation machinery.
//
// "Deadlines hit" reads as: of the cases whose final_deadline fell in
// this month, how many were actually resolved (paid/appealed/closed)
// rather than left open past their own deadline — the master plan
// doesn't define this term precisely, so this is the most natural
// reading, not an assumption to treat as settled.
//
// "Discount value saved" needs to know a case was paid AT the discounted
// rate specifically, which needs paid_at (0027) compared against
// discount_deadline — a case marked paid after its discount window doesn't
// count, even though it's still "paid".
type CaseForReport = {
  amount_full: number | null;
  amount_discounted: number | null;
  created_at: string;
  final_deadline: string | null;
  paid_at: string | null;
  discount_deadline: string | null;
  status: string;
};

// A competitor's fleet page (ByeFine, 2026-12) frames this as "shows every
// vehicle and every notice, with its deadline and where it stands, and
// flags anything that needs you" — the one thing the stat tiles above
// never did: an actionable worklist, not just an aggregate. "Needs
// action" here means anything not yet settled (paid/closed/transferred),
// surfaced soonest-deadline-first, with the two states that always need a
// human decision (needs_review, evidence_requested) pinned to the top
// regardless of deadline.
type NeedsActionCase = {
  id: string;
  reference_number: string | null;
  issuer_name: string | null;
  final_deadline: string | null;
  status: string;
  route: string | null;
  matched_hire_id: string | null;
  vehicles: { vrm: string; assigned_driver_user_id: string | null } | null;
};

type MemberRow = { user_id: string; users: { email: string; full_name: string | null } | null };

type LatestDecisionCase = {
  id: string;
  issuer_name: string | null;
  amount_full: number | null;
  status: string;
  paid_at: string | null;
  vehicles: { vrm: string } | null;
  appeals: { outcome: string | null; outcome_set_at: string | null }[] | null;
};

const OUTCOME_LABEL: Record<string, string> = {
  won: "Cancelled",
  lost: "Refused",
};

const OUTCOME_STYLE: Record<string, string> = {
  won: "bg-emerald-500/10 text-emerald-300",
  lost: "bg-red-500/10 text-red-300",
  paid: "bg-white/5 text-zinc-300",
};

const ROUTE_LABEL: Record<string, string> = {
  appeal: "Appeal",
  transfer_liability: "Transfer liability",
  needs_review: "Needs review",
  pay: "Pay",
};

const ROUTE_STYLE: Record<string, string> = {
  appeal: "bg-white/5 text-zinc-300",
  transfer_liability: "bg-emerald-500/10 text-emerald-300",
  needs_review: "bg-amber-500/10 text-amber-300",
  pay: "bg-white/5 text-zinc-300",
};

function priorityRank(c: NeedsActionCase): number {
  if (c.route === "needs_review") return 0;
  if (c.status === "evidence_requested") return 1;
  return 2;
}

export default async function ReportingPage() {
  const supabase = await getSupabaseServerClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) redirect("/login");

  const { organisation } = await ensureAccountProvisioned(supabase, user);
  if (!organisation || organisation.role !== "admin") redirect("/dashboard");

  const now = new Date();
  const monthStart = new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), 1));
  const monthEnd = new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth() + 1, 1));
  const monthLabel = monthStart.toLocaleDateString("en-GB", { month: "long", year: "numeric" });

  // RLS (can_view_vehicle) already scopes both queries to the org's own
  // cases — no explicit organisation filter needed, same pattern the
  // cases dashboard page already uses.
  const [{ data: cases }, { data: needsActionCases }, { data: memberRows }, { data: decidedCases }] =
    await Promise.all([
      supabase
        .from("cases")
        .select("amount_full, amount_discounted, created_at, final_deadline, paid_at, discount_deadline, status")
        .returns<CaseForReport[]>(),
      supabase
        .from("cases")
        .select(
          "id, reference_number, issuer_name, final_deadline, status, route, matched_hire_id, vehicles(vrm, assigned_driver_user_id)"
        )
        .order("final_deadline", { ascending: true, nullsFirst: false })
        .returns<NeedsActionCase[]>(),
      supabase
        .from("memberships")
        .select("user_id, users(email, full_name)")
        .eq("organisation_id", organisation.id)
        .returns<MemberRow[]>(),
      // "Latest decisions" (2026-12, modelled on a competitor's fleet
      // panel): a resolved-outcomes feed, separate from the worklist above.
      // "Resolved" here is strictly closed (Won/Lost recorded) or paid —
      // a transferred case has no decision moment to show, just a sent
      // timestamp, so it's deliberately left out rather than faked.
      supabase
        .from("cases")
        .select("id, issuer_name, amount_full, status, paid_at, vehicles(vrm), appeals(outcome, outcome_set_at)")
        .in("status", ["closed", "paid"])
        .returns<LatestDecisionCase[]>(),
    ]);

  const hireIds = Array.from(
    new Set((needsActionCases ?? []).map((c) => c.matched_hire_id).filter((id): id is string => Boolean(id)))
  );
  const { data: hireRows } = hireIds.length
    ? await supabase.from("hire_records").select("id, hirer_name").in("id", hireIds)
    : { data: [] as { id: string; hirer_name: string }[] };
  const hirerNameById = new Map((hireRows ?? []).map((h) => [h.id, h.hirer_name]));
  const driverLabelById = new Map(
    (memberRows ?? []).map((m) => [m.user_id, m.users?.full_name ?? m.users?.email ?? m.user_id])
  );

  const latestDecisions = (decidedCases ?? [])
    .map((c) => {
      const appeal = c.appeals?.[0];
      const decidedAt = c.status === "paid" ? c.paid_at : appeal?.outcome_set_at;
      const outcomeKey = c.status === "paid" ? "paid" : appeal?.outcome ?? null;
      const outcomeLabel = outcomeKey === "paid" ? "Paid" : outcomeKey ? (OUTCOME_LABEL[outcomeKey] ?? outcomeKey) : null;
      return { ...c, decidedAt, outcomeKey, outcomeLabel };
    })
    .filter(
      (c): c is typeof c & { decidedAt: string; outcomeLabel: string } => Boolean(c.decidedAt && c.outcomeLabel)
    )
    .sort((a, b) => new Date(b.decidedAt).getTime() - new Date(a.decidedAt).getTime())
    .slice(0, 10);

  const sortedNeedsAction = [...(needsActionCases ?? [])]
    .filter((c) => !["paid", "closed", "transferred"].includes(c.status))
    .sort((a, b) => priorityRank(a) - priorityRank(b));

  const inMonth = (iso: string | null) => {
    if (!iso) return false;
    const d = new Date(iso);
    return d >= monthStart && d < monthEnd;
  };

  const caughtThisMonth = (cases ?? []).filter((c) => inMonth(c.created_at));
  const ticketsCaught = caughtThisMonth.length;
  const valueManaged = caughtThisMonth.reduce((sum, c) => sum + (c.amount_full ?? 0), 0);

  const deadlinesThisMonth = (cases ?? []).filter((c) => inMonth(c.final_deadline));
  const deadlinesHit = deadlinesThisMonth.filter((c) =>
    ["paid", "appealed", "closed"].includes(c.status)
  ).length;

  const discountValueSaved = (cases ?? [])
    .filter(
      (c) =>
        inMonth(c.paid_at) &&
        c.discount_deadline &&
        c.paid_at &&
        new Date(c.paid_at) <= new Date(`${c.discount_deadline}T23:59:59Z`) &&
        c.amount_full != null &&
        c.amount_discounted != null
    )
    .reduce((sum, c) => sum + ((c.amount_full ?? 0) - (c.amount_discounted ?? 0)), 0);

  const stats = [
    { label: "Tickets caught", value: ticketsCaught.toString() },
    { label: "Value managed", value: `£${valueManaged.toFixed(2)}` },
    { label: "Deadlines hit", value: `${deadlinesHit} / ${deadlinesThisMonth.length}` },
    { label: "Discount value saved", value: `£${discountValueSaved.toFixed(2)}` },
  ];

  return (
    <main className="min-h-full bg-zinc-950 px-6 py-16 text-white">
      <div className="mx-auto max-w-4xl">
        <div className="flex items-center justify-between">
          <h1 className="text-2xl font-semibold">Fleet dashboard</h1>
          <a
            href="/dashboard"
            className="rounded text-sm text-zinc-400 hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400"
          >
            &larr; Dashboard
          </a>
        </div>
        <div className="mt-1 flex items-center justify-between">
          <p className="text-sm text-zinc-400">{monthLabel}</p>
          <a
            href="/api/cases/export"
            className="rounded text-sm font-medium text-emerald-400 hover:text-emerald-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400"
          >
            Download all tickets (CSV)
          </a>
        </div>

        <div className="mt-8 grid gap-4 sm:grid-cols-2">
          {stats.map((s) => (
            <div key={s.label} className="rounded-xl border border-white/10 p-6">
              <p className="text-sm text-zinc-400">{s.label}</p>
              <p className="mt-2 text-2xl font-semibold">{s.value}</p>
            </div>
          ))}
        </div>

        <p className="mt-8 text-sm text-zinc-500">
          &quot;Deadlines hit&quot; counts cases whose final deadline fell this month and that
          were resolved (paid, appealed, or closed) rather than left open past it. &quot;Discount
          value saved&quot; only counts cases actually paid on or before their discount deadline.
        </p>

        <div className="mt-12">
          <h2 className="text-lg font-semibold">Needs action</h2>
          <p className="mt-1 text-sm text-zinc-400">
            Every vehicle and notice that isn&apos;t settled yet, with hire matches needing a
            decision and evidence requests shown first.
          </p>

          {sortedNeedsAction.length === 0 ? (
            <p className="mt-4 rounded-xl border border-dashed border-white/10 p-6 text-center text-sm text-zinc-500">
              Nothing needs your attention right now.
            </p>
          ) : (
            <div className="mt-4 overflow-x-auto rounded-xl border border-white/10">
              <table className="w-full text-left text-sm">
                <thead className="border-b border-white/10 text-zinc-400">
                  <tr>
                    <th className="px-4 py-3 font-medium">Vehicle</th>
                    <th className="px-4 py-3 font-medium">Notice</th>
                    <th className="px-4 py-3 font-medium">Driver</th>
                    <th className="px-4 py-3 font-medium">Route</th>
                    <th className="px-4 py-3 font-medium">Deadline</th>
                  </tr>
                </thead>
                <tbody>
                  {sortedNeedsAction.map((c) => (
                    <tr key={c.id} className="border-b border-white/5 last:border-0 hover:bg-white/5">
                      <td className="px-4 py-3">
                        <Link href={`/dashboard/cases/${c.id}`} className="font-medium hover:underline">
                          {c.vehicles?.vrm ?? "—"}
                        </Link>
                      </td>
                      <td className="px-4 py-3 text-zinc-300">
                        {c.issuer_name ?? "Reading the ticket…"}
                        {c.reference_number ? ` · ${c.reference_number}` : ""}
                        {c.route === "transfer_liability" && c.matched_hire_id && (
                          <span className="block text-xs text-zinc-500">
                            Hirer: {hirerNameById.get(c.matched_hire_id) ?? "—"}
                          </span>
                        )}
                      </td>
                      <td className="px-4 py-3 text-zinc-300">
                        {c.vehicles?.assigned_driver_user_id
                          ? (driverLabelById.get(c.vehicles.assigned_driver_user_id) ?? "—")
                          : "Unassigned"}
                      </td>
                      <td className="px-4 py-3">
                        {c.route && (
                          <span
                            className={`rounded-full px-2 py-0.5 text-xs font-semibold ${ROUTE_STYLE[c.route] ?? "bg-white/5 text-zinc-300"}`}
                          >
                            {ROUTE_LABEL[c.route] ?? c.route}
                          </span>
                        )}
                        {c.status === "evidence_requested" && (
                          <span className="ml-1 rounded-full bg-amber-500/10 px-2 py-0.5 text-xs font-semibold text-amber-300">
                            Evidence requested
                          </span>
                        )}
                      </td>
                      <td className="px-4 py-3">
                        <DeadlineChip deadline={c.final_deadline} settled={false} />
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>

        <div className="mt-12">
          <h2 className="text-lg font-semibold">Latest decisions</h2>
          <p className="mt-1 text-sm text-zinc-400">
            Cases the issuer has settled — a decision recorded, or paid.
          </p>

          {latestDecisions.length === 0 ? (
            <p className="mt-4 rounded-xl border border-dashed border-white/10 p-6 text-center text-sm text-zinc-500">
              No decisions recorded yet.
            </p>
          ) : (
            <ul className="mt-4 divide-y divide-white/5 rounded-xl border border-white/10">
              {latestDecisions.map((c) => (
                <li key={c.id} className="flex items-center justify-between px-4 py-3 text-sm">
                  <div>
                    <Link href={`/dashboard/cases/${c.id}`} className="font-medium hover:underline">
                      {c.vehicles?.vrm ?? "—"}
                    </Link>
                    <span className="ml-2 text-zinc-400">{c.issuer_name ?? "—"}</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="text-zinc-400">
                      {new Date(c.decidedAt).toLocaleDateString("en-GB", { day: "numeric", month: "short" })}
                      {c.amount_full != null ? ` · £${c.amount_full}` : ""}
                    </span>
                    <span
                      className={`rounded-full px-2 py-0.5 text-xs font-semibold ${OUTCOME_STYLE[c.outcomeKey ?? ""] ?? "bg-white/5 text-zinc-300"}`}
                    >
                      {c.outcomeLabel}
                    </span>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </main>
  );
}
