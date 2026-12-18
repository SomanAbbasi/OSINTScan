import type { MetadataRoute } from "next";
import { GUIDE_DATE, GUIDES } from "@/lib/guides";
import { PLATFORM_ARTICLES } from "@/lib/platform-articles";
import { SITE_URL } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ["/", "/username-search", "/guides", "/about", "/privacy", "/terms", "/contact", "/how-it-works"];
  return [
    ...pages.map((path) => ({ url: `${SITE_URL}${path}` })),
    ...GUIDES.map(({ slug }) => ({ url: `${SITE_URL}/guides/${slug}`, lastModified: GUIDE_DATE })),
    ...Object.keys(PLATFORM_ARTICLES).map((slug) => ({ url: `${SITE_URL}/platforms/${slug}` })),
  ];
}
