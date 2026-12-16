import Link from "next/link";
import { notFound } from "next/navigation";
import { GUIDES, getGuideBySlug } from "@/lib/guides";
import { SiteFooter } from "@/components/marketing/SiteFooter";

export const dynamicParams = false;

export function generateStaticParams() {
  return GUIDES.map((g) => ({ slug: g.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const guide = getGuideBySlug(slug);
  if (!guide) return {};
  return {
    title: `${guide.title} — Planal`,
    description: guide.metaDescription,
    alternates: { canonical: `/guides/${guide.slug}` },
  };
}

export default async function GuidePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const guide = getGuideBySlug(slug);
  if (!guide) notFound();

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: guide.title,
    description: guide.metaDescription,
    about: "UK parking ticket appeals",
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
          <span>{guide.title}</span>
        </nav>

        <h1 className="mt-4 font-[family-name:var(--font-display)] text-3xl font-bold tracking-tight">
          {guide.title}
        </h1>
        <p className="mt-4 text-lg text-planal-ink-muted">{guide.summary}</p>

        {guide.sections.map((section) => (
          <section key={section.heading} className="mt-8">
            <h2 className="font-[family-name:var(--font-display)] text-xl font-bold">
              {section.heading}
            </h2>
            {section.body.map((paragraph, i) => (
              <p key={i} className="mt-3 leading-relaxed text-planal-ink">
                {paragraph}
              </p>
            ))}
          </section>
        ))}

        <section className="mt-10 rounded-xl border border-planal-border bg-planal-surface p-5">
          <h2 className="text-sm font-semibold uppercase tracking-wide text-planal-ink-muted">
            Where this comes from
          </h2>
          <ul className="mt-3 space-y-1 text-sm">
            {guide.sources.map((source) => (
              <li key={source.label}>
                {source.url ? (
                  <a
                    href={source.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-planal-brand-dark underline hover:opacity-80"
                  >
                    {source.label}
                  </a>
                ) : (
                  <span className="text-planal-ink-muted">{source.label}</span>
                )}
              </li>
            ))}
          </ul>
          <p className="mt-3 text-xs text-planal-ink-muted">
            This is general information, not legal advice, and rules can change — always check the
            current guidance from the issuer or tribunal named on your own notice.
          </p>
        </section>

        <div className="mt-10 rounded-xl bg-planal-brand-tint p-5 text-center">
          <p className="font-medium text-planal-brand-dark">
            Got an actual ticket to deal with, not just a question?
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
