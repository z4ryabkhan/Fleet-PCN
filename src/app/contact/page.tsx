import Link from "next/link";
import { SiteFooter } from "@/components/marketing/SiteFooter";

export const metadata = {
  title: "Contact — Planal",
  description: "Get in touch with Planal about your account, a case, billing, or anything else.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <div className="min-h-full bg-planal-bg text-planal-ink">
      <header className="border-b border-planal-border">
        <div className="mx-auto flex max-w-2xl items-center justify-between px-6 py-5">
          <Link
            href="/"
            className="font-[family-name:var(--font-display)] text-lg font-bold tracking-tight"
          >
            Planal
          </Link>
          <Link href="/faq" className="text-sm font-medium text-planal-ink-muted hover:text-planal-ink">
            FAQ
          </Link>
        </div>
      </header>

      <main className="mx-auto max-w-2xl px-6 py-16">
        <h1 className="font-[family-name:var(--font-display)] text-3xl font-bold tracking-tight">
          Contact us
        </h1>
        <p className="mt-4 text-lg text-planal-ink-muted">
          Planal is a small, hands-on team — email reaches a real person, not a ticket queue.
        </p>

        <div className="mt-8 rounded-2xl border border-planal-border bg-planal-surface p-6">
          <p className="text-sm font-semibold uppercase tracking-wide text-planal-ink-muted">
            Email
          </p>
          <a
            href="mailto:info.zaryab@gmail.com"
            className="mt-1 block text-xl font-semibold text-planal-brand-dark hover:underline"
          >
            info.zaryab@gmail.com
          </a>
          <p className="mt-3 text-sm text-planal-ink-muted">
            We aim to reply within 2 business days. For account or case questions, include the
            email address your account uses, and your case reference (starts <code>PL-</code>) if
            you have one — it helps us find the right case straight away.
          </p>
        </div>

        <div className="mt-8 grid gap-4 sm:grid-cols-2">
          <div className="rounded-xl border border-planal-border bg-planal-surface p-5">
            <p className="font-medium text-planal-ink">Before you email us</p>
            <p className="mt-2 text-sm text-planal-ink-muted">
              Most billing, pricing, and &quot;how does this work&quot; questions are already
              answered on our{" "}
              <Link href="/faq" className="text-planal-brand-dark underline">
                FAQ page
              </Link>
              .
            </p>
          </div>
          <div className="rounded-xl border border-planal-border bg-planal-surface p-5">
            <p className="font-medium text-planal-ink">Checking on a specific case</p>
            <p className="mt-2 text-sm text-planal-ink-muted">
              You can see its status and deadline yourself, without waiting for a reply, on the{" "}
              <Link href="/track" className="text-planal-brand-dark underline">
                Track my case
              </Link>{" "}
              page.
            </p>
          </div>
        </div>

        <div className="mt-8 rounded-xl bg-planal-amber-bg p-5">
          <p className="text-sm font-medium text-planal-amber-text">
            Data protection requests (access, correction, deletion, export) also go to the email
            above — see our{" "}
            <Link href="/privacy" className="underline">
              privacy policy
            </Link>{" "}
            for what to expect.
          </p>
        </div>
      </main>

      <SiteFooter />
    </div>
  );
}
