import Link from "next/link";
import { GUIDES } from "@/lib/guides";
import { slugify } from "@/lib/slug";
import { getSupabaseAdminClient } from "@/lib/supabase/admin";
import { SiteFooter } from "@/components/marketing/SiteFooter";

export const metadata = {
  title: "Appeal guides — Planal",
  description:
    "Free guides to appealing UK parking tickets: council Penalty Charge Notices, private Parking Charge Notices, POPLA, the IAS, and operator-by-operator appeal routes.",
  alternates: { canonical: "/guides" },
};

export const dynamic = "force-dynamic";

export default async function GuidesIndexPage() {
  const supabase = getSupabaseAdminClient();
  const { data: issuers } = await supabase
    .from("issuers")
    .select("name, tribunal_name")
    .order("name");

  return (
    <div className="min-h-full bg-planal-bg text-planal-ink">
      <header className="border-b border-planal-border">
        <div className="mx-auto flex max-w-4xl items-center justify-between px-6 py-5">
          <Link
            href="/"
            className="font-[family-name:var(--font-display)] text-lg font-bold tracking-tight"
          >
            Planal
          </Link>
          <Link href="/track" className="text-sm font-medium text-planal-ink-muted hover:text-planal-ink">
            Track my case
          </Link>
        </div>
      </header>

      <main className="mx-auto max-w-4xl px-6 py-16">
        <h1 className="font-[family-name:var(--font-display)] text-3xl font-bold tracking-tight">
          Appeal guides
        </h1>
        <p className="mt-3 max-w-2xl text-planal-ink-muted">
          Free, independently-sourced guides to how UK parking appeals actually work — written in
          plain English and checked against GOV.UK, the relevant legislation, and the appeal
          bodies themselves. Nothing here requires an account.
        </p>

        <section className="mt-10">
          <h2 className="font-[family-name:var(--font-display)] text-xl font-bold">General guides</h2>
          <ul className="mt-4 grid gap-3 sm:grid-cols-2">
            {GUIDES.map((guide) => (
              <li key={guide.slug}>
                <Link
                  href={`/guides/${guide.slug}`}
                  className="block rounded-xl border border-planal-border bg-planal-surface p-4 hover:border-planal-brand"
                >
                  <p className="font-medium text-planal-ink">{guide.title}</p>
                  <p className="mt-1 text-sm text-planal-ink-muted">{guide.summary}</p>
                </Link>
              </li>
            ))}
          </ul>
        </section>

        {issuers && issuers.length > 0 && (
          <section className="mt-12">
            <h2 className="font-[family-name:var(--font-display)] text-xl font-bold">
              Appeal routes by operator
            </h2>
            <p className="mt-2 text-sm text-planal-ink-muted">
              Who decides your appeal, and how to reach them, for the operators in our verified
              directory.
            </p>
            <ul className="mt-4 grid gap-2 sm:grid-cols-2">
              {issuers.map((issuer) => (
                <li key={issuer.name}>
                  <Link
                    href={`/guides/issuer/${slugify(issuer.name)}`}
                    className="flex items-center justify-between rounded-lg border border-planal-border bg-planal-surface px-4 py-3 text-sm hover:border-planal-brand"
                  >
                    <span className="font-medium text-planal-ink">{issuer.name}</span>
                    {issuer.tribunal_name && (
                      <span className="text-planal-ink-muted">{issuer.tribunal_name}</span>
                    )}
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        )}
      </main>

      <SiteFooter />
    </div>
  );
}
