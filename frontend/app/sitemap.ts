import type { MetadataRoute } from "next";
import { COMPARISONS } from "@/lib/comparisons";
import { GUIDES } from "@/lib/guides";
import { PLATFORM_ARTICLES } from "@/lib/platform-articles";
import { TIER1_PLATFORM_SLUGS } from "@/lib/platforms";
import { SITE_URL } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = [
    "/", "/username-search", "/digital-footprint-check", "/email-lookup", "/email-breach-check",
    "/phone-lookup", "/how-it-works", "/platforms", "/guides", "/comparisons", "/faq",
    "/about", "/privacy", "/terms", "/contact",
  ];
  // Pages that are indexable: hand-written platform articles and the former tier-1 pages.
  const platforms = new Set([...Object.keys(PLATFORM_ARTICLES), ...TIER1_PLATFORM_SLUGS]);
  return [
    ...pages.map((path) => ({ url: `${SITE_URL}${path}` })),
    ...GUIDES.map(({ slug, date }) => ({ url: `${SITE_URL}/guides/${slug}`, lastModified: date })),
    ...COMPARISONS.map(({ slug, date }) => ({ url: `${SITE_URL}/comparisons/${slug}`, lastModified: date })),
    ...[...platforms].map((slug) => ({ url: `${SITE_URL}/platforms/${slug}` })),
  ];
}
