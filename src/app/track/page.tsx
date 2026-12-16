import { TrackCaseForm } from "@/components/track/TrackCaseForm";
import { SiteFooter } from "@/components/marketing/SiteFooter";

export const metadata = {
  title: "Track my case — Planal",
  description: "Check the status and deadline on your Planal case without signing in — just your case reference and email.",
  alternates: { canonical: "/track" },
};

export default function TrackPage() {
  return (
    <div className="min-h-full bg-planal-bg">
      <TrackCaseForm />
      <SiteFooter />
    </div>
  );
}
