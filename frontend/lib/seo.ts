import type { Metadata } from "next";
import { SITE_URL, brandDescription } from "./site";

export function constructMetadata({
  title,
  description = brandDescription,
  canonical,
  noIndex = false,
}: {
  title: string;
  description?: string;
  canonical: string;
  noIndex?: boolean;
}): Metadata {
  const url = new URL(canonical, SITE_URL);
  return {
    title,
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
