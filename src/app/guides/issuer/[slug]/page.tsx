import Link from "next/link";
import { notFound } from "next/navigation";
import { slugify } from "@/lib/slug";
import { getSupabaseAdminClient } from "@/lib/supabase/admin";
import { SiteFooter } from "@/components/marketing/SiteFooter";

export const dynamic = "force-dynamic";

type IssuerRow = {
  name: string;
  issuer_type: string;
  appeal_channel: string | null;
  portal_url: string | null;
  tribunal_name: string | null;
  notes: string | null;
};

async function findIssuer(slug: string): Promise<IssuerRow | null> {
  const supabase = getSupabaseAdminClient();
  const { data } = await supabase
    .from("issuers")
    .select("name, issuer_type, appeal_channel, portal_url, tribunal_name, notes");
  const match = (data ?? []).find((row) => slugify(row.name) === slug);
  return (match as IssuerRow) ?? null;
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const issuer = await findIssuer(slug);
  if (!issuer) return {};
  return {
    title: `${issuer.name} parking charge: how to appeal — Planal`,
    description: `Who decides an appeal against ${issuer.name}, how to submit one, and where the free independent appeal goes if they reject it.`,
    alternates: { canonical: `/guides/issuer/${slug}` },
  };
}

const RELATED_GUIDE: Record<string, { slug: string; title: string }> = {
  tfl_pcn: { slug: "council-parking-tickets-explained", title: "Council parking tickets (PCNs) explained" },
  council_pcn: { slug: "council-parking-tickets-explained", title: "Council parking tickets (PCNs) explained" },
  private_pcn: { slug: "private-parking-charges-explained", title: "Private Parking Charge Notices explained" },
};

const CHANNEL_LABEL: Record<string, string> = {
  portal: "an online appeal portal",
  email: "email",
  post: "post",
};

export default async function IssuerGuidePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const issuer = await findIssuer(slug);
  if (!issuer) notFound();

  const related = RELATED_GUIDE[issuer.issuer_type];
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: `${issuer.name} parking charge: how to appeal`,
    about: issuer.name,
  };

  return (
    <div className="min-h-full bg-planal-bg text-planal-ink">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <header className="border-b border-planal-border">
        <div className="mx-auto flex max-w-2xl items-center justify-between px-6 py-5">
          <Link
            href="/"
            className="font-[family-name:var(--font-display)] text-lg font-bold tracking-tight"
          >
            Planal
          </Link>
          <Link href="/guides" className="text-sm font-medium text-planal-ink-muted hover:text-planal-ink">
            All guides
          </Link>
        </div>
      </header>

      <main className="mx-auto max-w-2xl px-6 py-16">
        <nav aria-label="Breadcrumb" className="text-sm text-planal-ink-muted">
          <Link href="/guides" className="hover:text-planal-ink">
            Guides
          </Link>
          <span className="mx-2">/</span>
          <span>{issuer.name}</span>
        </nav>

        <h1 className="mt-4 font-[family-name:var(--font-display)] text-3xl font-bold tracking-tight">
          {issuer.name} parking charge: how to appeal
        </h1>

        <dl className="mt-8 grid gap-4 rounded-xl border border-planal-border bg-planal-surface p-5 sm:grid-cols-2">
          <div>
            <dt className="text-xs font-semibold uppercase tracking-wide text-planal-ink-muted">
              Who decides a rejected appeal
            </dt>
            <dd className="mt-1 font-medium text-planal-ink">
              {issuer.tribunal_name ?? "Not yet verified"}
            </dd>
          </div>
          <div>
            <dt className="text-xs font-semibold uppercase tracking-wide text-planal-ink-muted">
              How to submit your first appeal
            </dt>
            <dd className="mt-1 font-medium text-planal-ink">
              {issuer.appeal_channel ? CHANNEL_LABEL[issuer.appeal_channel] ?? issuer.appeal_channel : "Not yet verified"}
            </dd>
          </div>
        </dl>

        {issuer.portal_url && (
          <p className="mt-4 text-sm">
            <a
              href={issuer.portal_url}
              target="_blank"
              rel="noopener noreferrer"
              className="text-planal-brand-dark underline hover:opacity-80"
            >
              {issuer.name}&apos;s own appeal page ↗
            </a>
          </p>
        )}

        {issuer.notes && (
          <p className="mt-4 text-sm text-planal-ink-muted">{issuer.notes}</p>
        )}

        <p className="mt-6 leading-relaxed">
          Appeal to {issuer.name} directly first, in writing, before doing anything else — you
          can only escalate to {issuer.tribunal_name ?? "the relevant independent appeal body"}{" "}
          once they&apos;ve rejected that appeal and given you a reference to do so.
          {issuer.tribunal_name === "POPLA" &&
            " POPLA handles appeals against operators who belong to the British Parking Association, and is free to use."}
          {issuer.tribunal_name === "IAS" &&
            " The IAS handles appeals against operators who belong to the International Parking Community, and is free to use."}
        </p>

        {related && (
          <p className="mt-6 rounded-xl bg-planal-brand-tint p-4 text-sm text-planal-brand-dark">
            Read more:{" "}
            <Link href={`/guides/${related.slug}`} className="font-medium underline">
              {related.title}
            </Link>
          </p>
        )}

        <div className="mt-10 rounded-xl border border-planal-border bg-planal-surface p-5 text-center">
          <p className="font-medium text-planal-ink">
            Got a ticket from {issuer.name} to deal with right now?
          </p>
          <Link
            href="/try"
            className="mt-3 inline-flex min-h-11 items-center rounded-xl bg-planal-brand px-5 py-2.5 text-sm font-semibold text-white hover:opacity-90"
          >
            Check my chances and write my appeal
          </Link>
        </div>
      </main>

      <SiteFooter />
    </div>
  );
}
