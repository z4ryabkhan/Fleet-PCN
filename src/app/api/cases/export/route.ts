import { NextResponse } from "next/server";
import { getSupabaseServerClient } from "@/lib/supabase/server";
import { ensureAccountProvisioned } from "@/lib/account";

type ExportRow = {
  public_reference: string | null;
  reference_number: string | null;
  issuer_name: string | null;
  status: string;
  route: string | null;
  amount_full: number | null;
  amount_discounted: number | null;
  final_deadline: string | null;
  created_at: string;
  vehicles: { vrm: string } | null;
};

// CSV written by hand, no library — same call as importFleetVehiclesCsvAction's
// own comment: this is simple enough data (no embedded newlines in any
// field here) that a library would be pure overhead. Only commas and
// quotes in free-text fields (issuer_name) need escaping.
function csvField(value: string | number | null): string {
  if (value == null) return "";
  const s = String(value);
  return /[",\n]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s;
}

/** Build brief's fleet dashboard "Download all tickets (CSV)" — org-admin
 * only, same RLS this whole app already relies on: the user-scoped client
 * plus can_view_vehicle() means a plain select with no explicit org filter
 * already returns only this admin's own org's cases, nothing more. */
export async function GET() {
  const supabase = await getSupabaseServerClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const { organisation } = await ensureAccountProvisioned(supabase, user);
  if (!organisation || organisation.role !== "admin") {
    return NextResponse.json({ error: "Only fleet admins can export cases" }, { status: 403 });
  }

  const { data: cases } = await supabase
    .from("cases")
    .select(
      "public_reference, reference_number, issuer_name, status, route, amount_full, amount_discounted, final_deadline, created_at, vehicles(vrm)"
    )
    .order("created_at", { ascending: false })
    .returns<ExportRow[]>();

  const header = [
    "Reference",
    "Issuer reference",
    "VRM",
    "Issuer",
    "Status",
    "Route",
    "Amount",
    "Discounted amount",
    "Final deadline",
    "Created",
  ];

  const lines = [header.join(",")];
  for (const c of cases ?? []) {
    lines.push(
      [
        csvField(c.public_reference),
        csvField(c.reference_number),
        csvField(c.vehicles?.vrm ?? ""),
        csvField(c.issuer_name),
        csvField(c.status),
        csvField(c.route),
        csvField(c.amount_full),
        csvField(c.amount_discounted),
        csvField(c.final_deadline),
        csvField(c.created_at.slice(0, 10)),
      ].join(",")
    );
  }

  return new NextResponse(lines.join("\n"), {
    headers: {
      "Content-Type": "text/csv; charset=utf-8",
      "Content-Disposition": `attachment; filename="planal-cases-${new Date().toISOString().slice(0, 10)}.csv"`,
    },
  });
}
