import Link from "next/link";

const LINKS: { href: string; label: string }[] = [
  { href: "/guides", label: "Appeal guides" },
  { href: "/track", label: "Track my case" },
  { href: "/faq", label: "FAQ" },
  { href: "/contact", label: "Contact" },
  { href: "/privacy", label: "Privacy policy" },
  { href: "/terms", label: "Terms of Service" },
];

export function SiteFooter() {
  return (
    <footer className="border-t border-planal-border">
      <div className="mx-auto max-w-5xl px-6 py-8 text-center text-sm text-planal-ink-muted">
        <p>
          Planal never submits an appeal on your behalf without your explicit confirmation, and
          never claims to find a ticket you haven&apos;t already been notified about.
        </p>
        <nav aria-label="Footer" className="mt-4 flex flex-wrap items-center justify-center gap-x-5 gap-y-2">
          {LINKS.map((link) => (
            <Link key={link.href} href={link.href} className="underline hover:text-planal-ink">
              {link.label}
            </Link>
          ))}
        </nav>
      </div>
    </footer>
  );
}
