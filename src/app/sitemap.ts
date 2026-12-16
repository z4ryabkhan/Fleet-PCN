import type { MetadataRoute } from "next";
import { GUIDES } from "@/lib/guides";
import { slugify } from "@/lib/slug";
import { getSupabaseAdminClient } from "@/lib/supabase/admin";

const SITE_URL = process.env.VERCEL_PROJECT_PRODUCTION_URL
  ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
  : "http://localhost:3000";

const STATIC_ROUTES = ["", "/try", "/login", "/signup", "/track", "/guides", "/faq", "/contact", "/terms", "/privacy"];

export const dynamic = "force-dynamic";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const supabase = getSupabaseAdminClient();
  const { data: issuers } = await supabase.from("issuers").select("name");

  const staticEntries: MetadataRoute.Sitemap = STATIC_ROUTES.map((route) => ({
    url: `${SITE_URL}${route}`,
    changeFrequency: route === "" ? "weekly" : "monthly",
    priority: route === "" ? 1 : 0.6,
  }));

  const guideEntries: MetadataRoute.Sitemap = GUIDES.map((guide) => ({
    url: `${SITE_URL}/guides/${guide.slug}`,
    changeFrequency: "monthly",
    priority: 0.7,
  }));

  const issuerEntries: MetadataRoute.Sitemap = (issuers ?? []).map((issuer) => ({
    url: `${SITE_URL}/guides/issuer/${slugify(issuer.name)}`,
    changeFrequency: "monthly",
    priority: 0.6,
  }));

  return [...staticEntries, ...guideEntries, ...issuerEntries];
}
