import Link from "next/link";
import { SiteFooter } from "@/components/marketing/SiteFooter";

export const metadata = {
  title: "Terms of Service — Planal",
  description: "The terms that apply when you use Planal to track and appeal parking and traffic penalty notices.",
  alternates: { canonical: "/terms" },
};

export default function TermsPage() {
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
          <Link href="/privacy" className="text-sm font-medium text-planal-ink-muted hover:text-planal-ink">
            Privacy policy
          </Link>
        </div>
      </header>

      <main className="mx-auto max-w-2xl px-6 py-16">
        <h1 className="font-[family-name:var(--font-display)] text-3xl font-bold tracking-tight">
          Terms of Service (draft)
        </h1>
        <p className="mt-4 text-sm text-planal-ink-muted">
          This is an AI-assisted draft, written to accurately describe what Planal actually does.
          It has not yet been reviewed by a solicitor and is not final. See also our{" "}
          <Link href="/privacy" className="underline hover:text-planal-ink">
            privacy policy
          </Link>
          . Questions:{" "}
          <a href="mailto:info.zaryab@gmail.com" className="underline hover:text-planal-ink">
            info.zaryab@gmail.com
          </a>
          .
        </p>

        <h2 className="mt-8 font-[family-name:var(--font-display)] text-xl font-bold">What Planal is</h2>
        <p className="mt-2 leading-relaxed">
          Planal helps you track parking and traffic penalty notices (PCNs) for your vehicle(s),
          understand payment/appeal deadlines, and — if you choose to pay for it — get an AI
          assessment of whether an appeal is worth attempting, plus a draft you can edit and submit
          yourself. Planal is not a law firm, does not provide legal advice, and does not
          guarantee any outcome for any case.
        </p>

        <h2 className="mt-8 font-[family-name:var(--font-display)] text-xl font-bold">
          What Planal is not, and never does
        </h2>
        <ul className="mt-2 list-disc space-y-2 pl-5 leading-relaxed">
          <li>
            Planal never submits an appeal, payment, or any other action into a council, TfL, or
            private operator&apos;s system on your behalf. You always submit yourself, using the
            text Planal helps you draft, after explicitly confirming you&apos;ve reviewed it.
          </li>
          <li>
            Planal never claims to be able to find a ticket you haven&apos;t already received
            correspondence about — we only process notices you&apos;ve uploaded or that arrived in
            an inbox you&apos;ve chosen to connect.
          </li>
          <li>
            The AI appeal-strength assessment is an informed estimate based on the information you
            and the notice provide, not a guarantee. The relevant tribunal, adjudicator, or issuer
            always makes the final decision.
          </li>
        </ul>

        <h2 className="mt-8 font-[family-name:var(--font-display)] text-xl font-bold">Your account</h2>
        <p className="mt-2 leading-relaxed">
          You must be legally entitled to manage the vehicle(s) you add — either as the registered
          keeper/owner (individual accounts) or as an authorised representative of the business
          that owns or operates the vehicle (fleet accounts). We verify this before any case data
          is processed for a vehicle. You&apos;re responsible for keeping your login credentials
          secure and for the accuracy of information you provide.
        </p>

        <h2 className="mt-8 font-[family-name:var(--font-display)] text-xl font-bold">Fees and billing</h2>
        <p className="mt-2 leading-relaxed">
          Free features (case tracking, deadline reminders, manual/email PCN capture, the Track my
          case page) stay free. The AI appeal assessment and draft is a paid feature, and
          individuals can choose between two ways to pay for it:
        </p>
        <ul className="mt-2 list-disc space-y-2 pl-5 leading-relaxed">
          <li>
            <strong>No-win-no-fee (default):</strong> we save a card via Stripe without charging
            it, and only take a fee if you mark the case as won after the issuer or tribunal
            cancels the charge — nothing is taken if the appeal is rejected or you don&apos;t go
            ahead with it.
          </li>
          <li>
            <strong>Unlimited-appeals subscription (optional):</strong> a flat recurring monthly
            fee for unlimited appeal assessments and drafts on your vehicle(s), subject to fair
            use, billed via Stripe until cancelled.
          </li>
        </ul>
        <p className="mt-2 leading-relaxed">
          Fleet accounts pay a recurring platform subscription plus a per-case fee, billed via
          Stripe. Prices are always shown before you pay. Fees are for generating the AI
          assessment/draft itself — we don&apos;t refund the no-win-no-fee charge based on what
          happens after an appeal you go on to submit yourself, since Planal doesn&apos;t control
          or guarantee that outcome.
        </p>

        <h2 className="mt-8 font-[family-name:var(--font-display)] text-xl font-bold">
          Cancellation and refunds
        </h2>
        <p className="mt-2 leading-relaxed">
          If you&apos;re a consumer in the UK, the Consumer Contracts Regulations 2013 normally
          give you 14 days to cancel a distance contract for a full refund. Because the AI
          assessment and draft is generated and delivered to you immediately on request — not held
          back for 14 days — we ask you to expressly confirm you want it generated straight away
          and acknowledge that this means you give up the 14-day cancellation right for that
          specific assessment, as the regulations allow. You can still cancel at any point{" "}
          <em>before</em> requesting the assessment with no charge at all.
        </p>
        <p className="mt-2 leading-relaxed">
          A subscription can be cancelled at any time from your account settings. Cancelling stops
          the next renewal; you keep access until the end of the period you&apos;ve already paid
          for, and we don&apos;t refund the unused part of a current period. If you believe
          you&apos;ve been charged in error — for a subscription renewal, a per-case fee, or a
          no-win-no-fee charge that shouldn&apos;t have been taken — email us and we&apos;ll
          investigate and correct it.
        </p>

        <h2 className="mt-8 font-[family-name:var(--font-display)] text-xl font-bold">Acceptable use</h2>
        <p className="mt-2 leading-relaxed">
          Don&apos;t use Planal to add a vehicle you&apos;re not authorised to manage, to attempt to
          access another person&apos;s or organisation&apos;s vehicle or case data, or to misuse
          the connected-email feature beyond its intended read-only, PCN-detection purpose.
        </p>

        <h2 className="mt-8 font-[family-name:var(--font-display)] text-xl font-bold">Liability</h2>
        <p className="mt-2 leading-relaxed">
          Planal is provided on a reasonable-efforts basis. To the extent permitted by law, we
          aren&apos;t liable for penalty amounts, fees, or losses arising from decisions you make
          based on Planal&apos;s deadline tracking or AI assessment — you remain responsible for
          reviewing every deadline and every piece of AI-generated content yourself before acting
          on it. Nothing in these terms excludes liability that can&apos;t legally be excluded,
          such as for fraud or death/personal injury caused by negligence.
        </p>

        <h2 className="mt-8 font-[family-name:var(--font-display)] text-xl font-bold">Complaints</h2>
        <p className="mt-2 leading-relaxed">
          If something&apos;s gone wrong — a billing issue, a quality problem with an assessment or
          draft, or anything else — email{" "}
          <a href="mailto:info.zaryab@gmail.com" className="underline hover:text-planal-ink">
            info.zaryab@gmail.com
          </a>{" "}
          with &quot;Complaint&quot; in the subject line. We&apos;ll acknowledge it within 2
          business days and aim to resolve it within 14 days. This doesn&apos;t affect your
          statutory rights, including your right to bring a claim in the small claims track of
          the county court if we can&apos;t resolve it between us.
        </p>

        <h2 className="mt-8 font-[family-name:var(--font-display)] text-xl font-bold">Ending your account</h2>
        <p className="mt-2 leading-relaxed">
          You can stop using Planal and ask us to delete your account and data at any time — email
          us and we&apos;ll action it. We may suspend or terminate an account that misuses the
          service or breaches these terms.
        </p>

        <h2 className="mt-8 font-[family-name:var(--font-display)] text-xl font-bold">Governing law</h2>
        <p className="mt-2 leading-relaxed">
          These terms are governed by the law of England and Wales, and the courts of England and
          Wales have exclusive jurisdiction over any dispute.
        </p>
      </main>

      <SiteFooter />
    </div>
  );
}
