import Link from "next/link";
import { SiteFooter } from "@/components/marketing/SiteFooter";

export const metadata = {
  title: "Privacy Policy — Planal",
  description: "How Planal collects, uses, and protects your personal data.",
  alternates: { canonical: "/privacy" },
};

export default function PrivacyPage() {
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
          <Link href="/terms" className="text-sm font-medium text-planal-ink-muted hover:text-planal-ink">
            Terms of Service
          </Link>
        </div>
      </header>

      <main className="mx-auto max-w-2xl px-6 py-16">
        <h1 className="font-[family-name:var(--font-display)] text-3xl font-bold tracking-tight">
          Privacy policy (draft)
        </h1>
        <p className="mt-4 text-sm text-planal-ink-muted">
          This policy describes how Planal handles personal data across the full product —
          accounts, vehicles, penalty-notice cases, email monitoring, AI appeal assessment, and
          billing. It is an AI-assisted draft, written to be accurate to what the product actually
          does today. It has not yet been reviewed by a solicitor, and per our own working rules we
          will not process real user data at scale, and will not treat this as final, until that
          review is complete. If anything here is unclear or you have questions about your data,
          email{" "}
          <a href="mailto:info.zaryab@gmail.com" className="underline hover:text-planal-ink">
            info.zaryab@gmail.com
          </a>
          .
        </p>

        <h2 className="mt-8 font-[family-name:var(--font-display)] text-xl font-bold">Who we are</h2>
        <p className="mt-2 leading-relaxed">
          Zaryab Khan is the data controller for Planal. Planal helps individual motorists and
          vehicle fleets in the UK track parking and traffic penalty notices (PCNs), understand
          deadlines, and — if they choose to pay for it — get an AI assessment and draft of a
          possible appeal. Planal never submits an appeal on your behalf and never claims to be
          able to find a ticket you haven&apos;t already received correspondence about.
        </p>

        <h2 className="mt-8 font-[family-name:var(--font-display)] text-xl font-bold">
          What we collect, and why
        </h2>

        <h3 className="mt-4 font-semibold text-planal-ink">Account details</h3>
        <p className="mt-2 leading-relaxed">
          Name, email address, and (optionally, for SMS reminders) phone number. Used to run your
          account and contact you about your cases and deadlines.
        </p>

        <h3 className="mt-4 font-semibold text-planal-ink">Vehicle and ownership data</h3>
        <p className="mt-2 leading-relaxed">
          Vehicle registration mark (VRM), and cosmetic details (make, colour, tax/MOT status)
          looked up from the DVLA&apos;s Vehicle Enquiry Service — display only, never treated as
          proof of who owns or keeps the vehicle. Separately, we require a document proving you
          (or your organisation) actually own or are authorised to manage the vehicle — a V5C
          logbook, insurance certificate, or lease/finance agreement (fleets: a fleet insurance
          schedule, lease agreements, or a director attestation, plus a Companies House check on
          the business). No penalty-notice case is created for a vehicle until this verification
          passes — this is a hard technical gate, not just a policy.
        </p>

        <h3 className="mt-4 font-semibold text-planal-ink">Penalty notice (case) data</h3>
        <p className="mt-2 leading-relaxed">
          Issuer, contravention code, location, date/time of the alleged contravention, amounts,
          and deadlines — extracted either from a photo/PDF you upload, or (if you connect your
          email) from PCN-related messages in your inbox. This is inherently a record of where and
          when a specific vehicle was, which is why it&apos;s gated behind the ownership
          verification above — we treat it the way regulators treat identifying location-trail
          data, not the way an anonymous vehicle-history checker treats mechanical facts.
        </p>

        <h3 className="mt-4 font-semibold text-planal-ink">Email access (if you connect it)</h3>
        <p className="mt-2 leading-relaxed">
          Connecting Gmail or Outlook is optional — manual photo/PDF upload always works instead.
          If you connect an inbox, we request read-only access (Gmail: <code>gmail.readonly</code>;
          Microsoft: <code>Mail.Read</code>), scoped to detecting PCN-related mail. For Gmail, we
          also request <code>gmail.compose</code> — this only lets Planal create a draft email in
          your own Gmail account (the AI-drafted appeal, when you ask for it); it cannot read,
          modify, delete, or send anything on your behalf, and Planal never sends a draft it
          creates — you review it and send it yourself, in Gmail. Access tokens are encrypted at
          rest and never stored in plain text. You can revoke access at any time from your account
          settings — this immediately deletes the stored tokens.
        </p>

        <h3 className="mt-4 font-semibold text-planal-ink">Evidence you upload</h3>
        <p className="mt-2 leading-relaxed">
          Photos or documents you attach to a case as evidence — receipts, permits, a Blue Badge,
          breakdown documentation, or similar. If a file you&apos;re uploading includes health or
          medical information (for example, to support a medical mitigating-circumstances appeal),
          you&apos;ll be asked to flag this and give explicit consent to us processing it, before
          the upload completes. We only use it to support your own appeal, and only because you
          chose to provide it.
        </p>

        <h3 className="mt-4 font-semibold text-planal-ink">AI appeal assessment</h3>
        <p className="mt-2 leading-relaxed">
          If you pay to unlock it (individuals) or your organisation has an active subscription
          (fleets), your case details are sent to Anthropic&apos;s Claude API to generate an appeal
          strength rating, reasoning, and a draft you can edit. This is always a human-reviewed
          assessment, never a fully automated decision — you must explicitly confirm before a case
          is marked as appealed, and Planal never submits anything to a tribunal, adjudicator, or
          issuer on your behalf. Every assessment carries this disclaimer:{" "}
          <em>
            &quot;This is our assessment based on the evidence provided, not a guarantee. The
            relevant tribunal or adjudicator makes the final decision.&quot;
          </em>
        </p>

        <h3 className="mt-4 font-semibold text-planal-ink">Billing</h3>
        <p className="mt-2 leading-relaxed">
          Payment is handled entirely by Stripe — Planal never sees or stores your card details.
          We keep a record of the charge (amount, status, what it was for) linked to your account
          or organisation.
        </p>

        <h3 className="mt-4 font-semibold text-planal-ink">Access/audit log</h3>
        <p className="mt-2 leading-relaxed">
          We log who accessed or changed a vehicle&apos;s data and when, for security and
          accountability. This log is kept separately from the data it describes, so it isn&apos;t
          automatically deleted when you delete a vehicle, case, or your account.
        </p>

        <h2 className="mt-8 font-[family-name:var(--font-display)] text-xl font-bold">Cookies</h2>
        <p className="mt-2 leading-relaxed">
          Planal uses only the cookies needed to run the service — principally a session cookie
          set by Supabase Auth when you log in, so you stay signed in between pages. We don&apos;t
          use advertising or cross-site tracking cookies, and we don&apos;t run third-party
          analytics that sets cookies on your device. If that changes, this section will be
          updated and, where the law requires it, we&apos;ll ask for your consent first.
        </p>

        <h2 className="mt-8 font-[family-name:var(--font-display)] text-xl font-bold">
          Who we share data with
        </h2>
        <p className="mt-2 leading-relaxed">
          We use a small number of service providers to run Planal, each only for the purpose
          described above: Supabase (database, authentication, file storage), Anthropic (AI
          extraction and appeal assessment), Stripe (payments), Resend (email delivery), Twilio
          (SMS reminders), and Google/Microsoft (only if you connect your email — we read via
          their APIs, they don&apos;t receive an export of your data). We do not sell your data,
          and we do not share it with anyone else, including other Planal customers — a fleet
          admin can only ever see their own organisation&apos;s vehicles and cases, and vice versa.
        </p>

        <h2 className="mt-8 font-[family-name:var(--font-display)] text-xl font-bold">
          How long we keep data
        </h2>
        <p className="mt-2 leading-relaxed">
          The raw AI extraction result behind a case (the full OCR output, before it&apos;s copied
          into the case&apos;s own fields) is automatically cleared 90 days after the case is
          created — the structured fields you actually see stay on the case, only the duplicate
          raw copy is removed. Revoking email access deletes the stored access tokens immediately.
          We don&apos;t yet have an automatic deletion window for closed case/evidence data more
          generally — if you&apos;d like your data deleted, email us and we&apos;ll action it
          manually in the meantime.
        </p>

        <h2 className="mt-8 font-[family-name:var(--font-display)] text-xl font-bold">Your rights</h2>
        <p className="mt-2 leading-relaxed">
          Under UK GDPR you can ask to access, correct, delete, or export your data, object to or
          restrict certain processing, and withdraw consent (e.g. by revoking email access) at any
          time. Email{" "}
          <a href="mailto:info.zaryab@gmail.com" className="underline hover:text-planal-ink">
            info.zaryab@gmail.com
          </a>{" "}
          and we&apos;ll respond within a month. You can also complain to the Information
          Commissioner&apos;s Office (ico.org.uk) if you&apos;re unhappy with how we&apos;ve
          handled your data.
        </p>

        <h2 className="mt-8 font-[family-name:var(--font-display)] text-xl font-bold">
          Waitlist entries
        </h2>
        <p className="mt-2 leading-relaxed">
          If you signed up to our pre-launch waitlist, see the separate notice covering that data
          specifically: we only use it to follow up about Planal, and delete it once we launch or
          conclude this validation phase, unless you become a customer or ask to stay in touch.
        </p>
      </main>

      <SiteFooter />
    </div>
  );
}
