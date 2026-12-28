import type { Metadata } from "next";
import { SITE_URL, brandDescription } from "./site";

export function constructMetadata({
  title,
  absoluteTitle = false,
  description = brandDescription,
  canonical,
  noIndex = false,
}: {
  /** Page title; the layout appends " | OSINTScan". Use `absoluteTitle` to set the full title yourself. */
  title: string;
  absoluteTitle?: boolean;
  description?: string;
  canonical: string;
  noIndex?: boolean;
}): Metadata {
  const url = new URL(canonical, SITE_URL);
  return {
    title: absoluteTitle ? { absolute: title } : title,
    description,
    alternates: { canonical: url },
    robots: { index: !noIndex, follow: true },
    openGraph: {
      title,
      description,
      url,
      siteName: "OSINTScan",
      type: "website",
      images: ["/logo-full.png"],
    },
    twitter: { card: "summary_large_image", title, description, images: ["/logo-full.png"] },
  };
}
