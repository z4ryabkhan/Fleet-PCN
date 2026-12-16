import Link from "next/link";
import { SiteFooter } from "@/components/marketing/SiteFooter";

export const metadata = {
  title: "FAQ — Planal",
  description:
    "Answers to common questions about how Planal works: pricing and billing, how appeals are drafted, fleets, and data privacy.",
  alternates: { canonical: "/faq" },
};

type Faq = { question: string; answer: string };
type FaqGroup = { heading: string; items: Faq[] };

const GROUPS: FaqGroup[] = [
  {
    heading: "Getting started",
    items: [
      {
        question: "How does Planal actually work?",
        answer:
          "Photograph or upload your parking ticket. Planal reads the registration, issuer, dates, amount, and deadline from it, and tells you whether appealing looks worth attempting. If you want to go ahead, we draft the appeal letter. You review and edit it, then send it yourself — Planal never submits anything to an issuer, council, or tribunal on your behalf.",
      },
      {
        question: "Do I need an account to check my ticket?",
        answer:
          "No — you can photograph a ticket and see the initial read-out and chances assessment before creating an account. You only need to sign up when you're ready to get the drafted appeal or save the case to track its deadline.",
      },
      {
        question: "Can Planal find tickets I don't know about?",
        answer:
          "No, and we never claim to. Planal only processes notices you've uploaded yourself, or — if you choose to connect a mailbox — PCN-related emails that have actually arrived in your inbox. It doesn't search DVLA records or any issuer's system looking for tickets you haven't been told about.",
      },
    ],
  },
  {
    heading: "Pricing & billing",
    items: [
      {
        question: "What does it cost?",
        answer:
          "Checking a ticket and seeing your chances is always free. For individuals, getting the AI-drafted appeal itself is no-win-no-fee by default: we save a card but only take a fee if your appeal actually succeeds — nothing if it's rejected. You can also subscribe for unlimited appeals on your vehicle(s) for a flat monthly fee, if that works out cheaper for how often you get tickets. Fleets pay a monthly platform subscription plus a per-case fee.",
      },
      {
        question: "What counts as a 'win' for the no-win-no-fee fee?",
        answer:
          "The fee is only taken once you've marked the case as won after the issuer or tribunal actually cancels or upholds your appeal against the charge. If the appeal is rejected, or you don't go ahead with it at all, you're not charged — the fee covers generating the assessment and draft, not a guaranteed outcome, since Planal doesn't control what the issuer or tribunal decides.",
      },
      {
        question: "Can I cancel a subscription?",
        answer:
          "Yes, at any time from your account settings — it stops renewing from the next billing cycle, and you keep access until the end of the period you've already paid for. See our Terms for the full cancellation and refund position.",
      },
    ],
  },
  {
    heading: "How appeals work",
    items: [
      {
        question: "Does Planal guarantee my appeal will succeed?",
        answer:
          "No — nobody can guarantee that, and anyone who tells you otherwise is overselling. The AI assessment is an informed estimate based on the evidence and the notice itself; the issuer, tribunal, or adjudicator always makes the final decision.",
      },
      {
        question: "Do I have to send the appeal exactly as drafted?",
        answer:
          "No. You can edit anything before sending, and you must explicitly confirm you've reviewed it before Planal marks the case as sent. We draft it for you to use as a strong starting point, not a final word.",
      },
      {
        question: "What if the issuer asks for more evidence?",
        answer:
          "Your case moves to an 'evidence requested' state and shows up at the top of your dashboard. Upload whatever they've asked for and we'll help you draft the follow-up response the same way as the original appeal.",
      },
    ],
  },
  {
    heading: "Fleets & businesses",
    items: [
      {
        question: "How does Planal handle PCNs for hired or leased vehicles?",
        answer:
          "If you record who was hiring or leasing a vehicle on the date of the contravention, Planal automatically works out whether the case should be appealed by your fleet or routed to the hirer as a transfer-of-liability case, and flags anything ambiguous for manual review rather than guessing.",
      },
      {
        question: "Can I see everything across my whole fleet in one place?",
        answer:
          "Yes — the fleet dashboard shows every case that needs action (sorted by deadline), a feed of recent decisions, and a one-click CSV export of every case for your own records or your finance team.",
      },
      {
        question: "Who can see our fleet's data?",
        answer:
          "Only members of your own organisation. Access is scoped by our database's own row-level security, not just app-level checks — another Planal customer's admin account cannot see your vehicles or cases, and vice versa.",
      },
    ],
  },
  {
    heading: "Data & privacy",
    items: [
      {
        question: "Does Planal store my card details?",
        answer:
          "No. Payments are handled entirely by Stripe — Planal never sees or stores your card number. We only keep a record of the charge itself (amount, status, what it was for).",
      },
      {
        question: "What happens if I connect my email?",
        answer:
          "Connecting Gmail or Outlook is entirely optional — manual upload always works instead. If you do connect one, access is read-only and scoped to detecting PCN-related mail; Planal can never send anything from your account, and you can revoke access at any time, which deletes the stored tokens immediately.",
      },
      {
        question: "Can I get my data deleted?",
        answer:
          "Yes — email us and we'll action it. See our Privacy Policy for the full detail on what we collect, why, and your rights under UK GDPR.",
      },
    ],
  },
];

export default function FaqPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: GROUPS.flatMap((group) =>
      group.items.map((item) => ({
        "@type": "Question",
        name: item.question,
        acceptedAnswer: { "@type": "Answer", text: item.answer },
      })),
    ),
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
          <Link href="/contact" className="text-sm font-medium text-planal-ink-muted hover:text-planal-ink">
            Contact
          </Link>
        </div>
      </header>

      <main className="mx-auto max-w-2xl px-6 py-16">
        <h1 className="font-[family-name:var(--font-display)] text-3xl font-bold tracking-tight">
          Frequently asked questions
        </h1>
        <p className="mt-4 text-lg text-planal-ink-muted">
          Can&apos;t find your answer here?{" "}
          <Link href="/contact" className="text-planal-brand-dark underline">
            Contact us
          </Link>
          .
        </p>

        {GROUPS.map((group) => (
          <section key={group.heading} className="mt-10">
            <h2 className="font-[family-name:var(--font-display)] text-xl font-bold">
              {group.heading}
            </h2>
            <div className="mt-4 space-y-3">
              {group.items.map((item) => (
                <details
                  key={item.question}
                  className="group rounded-xl border border-planal-border bg-planal-surface p-4 open:bg-planal-surface"
                >
                  <summary className="cursor-pointer list-none font-medium text-planal-ink marker:content-none">
                    {item.question}
                  </summary>
                  <p className="mt-2 text-sm leading-relaxed text-planal-ink-muted">{item.answer}</p>
                </details>
              ))}
            </div>
          </section>
        ))}
      </main>

      <SiteFooter />
    </div>
  );
}
