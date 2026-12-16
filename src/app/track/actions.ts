"use server";

import { getSupabaseAdminClient } from "@/lib/supabase/admin";

export type TrackCaseResult =
  | { error: string }
  | {
      vrm: string | null;
      issuerName: string | null;
      status: string;
      finalDeadline: string | null;
      createdAt: string;
      detailsConfirmedAt: string | null;
      appealReadyAt: string | null;
      sentAt: string | null;
      lastReplySummary: string | null;
    };

/** Anonymous "Track my case" (2026-12): deliberately runs on the admin
 * client, not a user session — there is no session, that's the point. The
 * only gate is reference + the email of whoever created the case, both of
 * which have to match before anything comes back. Returns the exact same
 * error whether the reference doesn't exist or the email doesn't match it
 * — never confirms which half was wrong, so this can't be used to probe
 * for valid references. Deliberately returns only status/timeline/
 * deadline, never the letter text or evidence — reading those still needs
 * a real sign-in, same as ByeFine's own stated model. */
export async function trackCaseAction(
  _prevState: TrackCaseResult | undefined,
  formData: FormData
): Promise<TrackCaseResult> {
  const reference = String(formData.get("reference") || "")
    .trim()
    .toUpperCase();
  const email = String(formData.get("email") || "")
    .trim()
    .toLowerCase();

  if (!reference || !email) {
    return { error: "Enter your case reference and the email on your account." };
  }

  const admin = getSupabaseAdminClient();

  const { data: caseRow } = await admin
    .from("cases")
    .select(
      "id, status, final_deadline, created_at, details_confirmed_at, created_by, issuer_name, vehicles(vrm)"
    )
    .eq("public_reference", reference)
    .maybeSingle();

  const notFound = { error: "We couldn't find a case with that reference and email. Check both and try again." };
  if (!caseRow) return notFound;

  const { data: creator } = await admin.from("users").select("email").eq("id", caseRow.created_by).maybeSingle();
  if (!creator || creator.email.toLowerCase() !== email) return notFound;

  const { data: appeal } = await admin
    .from("appeals")
    .select("created_at, user_confirmed_at, last_reply_summary")
    .eq("case_id", caseRow.id)
    .maybeSingle();

  const vehicle = caseRow.vehicles as unknown as { vrm: string } | null;

  return {
    vrm: vehicle?.vrm ?? null,
    issuerName: caseRow.issuer_name,
    status: caseRow.status,
    finalDeadline: caseRow.final_deadline,
    createdAt: caseRow.created_at,
    detailsConfirmedAt: caseRow.details_confirmed_at,
    appealReadyAt: appeal?.created_at ?? null,
    sentAt: appeal?.user_confirmed_at ?? null,
    lastReplySummary: appeal?.last_reply_summary ?? null,
  };
}
