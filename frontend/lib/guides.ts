import { accountGuides } from "./guide-content/accounts";
import { cleanupGuides } from "./guide-content/cleanup";
import { everydayGuides } from "./guide-content/everyday";
import { footprintGuides } from "./guide-content/footprint";
import { lookupGuides } from "./guide-content/lookups";
import { protectionGuides } from "./guide-content/protection";
import { usernameGuides } from "./guide-content/usernames";

export type GuideDraft = {
  slug: string;
  title: string;
  description: string;
  /** ISO date the guide was last substantively revised. Defaults to GUIDE_DATE. */
  date?: string;
  /** ISO date the guide URL was first published, when earlier than `date`. */
  published?: string;
  tool?: { href: string; label: string };
  /** Optional FAQs rendered after the article with FAQPage structured data. */
  faqs?: { question: string; answer: string }[];
  body: string;
};

export const GUIDE_AUTHOR = "OSINTScan";
export const GUIDE_DATE = "2026-12-18";

/** Visible byline and bio for editorial pages. Change here to update every article. */
export const AUTHOR = {
  name: "OSINTScan Editorial Team",
  role: "Privacy and account-security guides",
  founder: "Soman Abbasi",
  bio: "The OSINTScan Editorial Team writes and maintains these guides. OSINTScan was founded and is maintained by Soman Abbasi, who builds the scanner and reviews every guide before publication. Each guide is checked against the platform's official help pages at the time of writing and updated when settings or processes change.",
} as const;

/** First publication dates for guide URLs that existed before their current revision. */
const FIRST_PUBLISHED: Record<string, string> = {
  "how-to-check-your-digital-footprint": "2026-09-01",
  "how-to-find-social-media-accounts-by-username": "2026-08-28",
  "how-reverse-email-lookup-works": "2026-08-22",
  "how-reverse-phone-lookup-works": "2026-08-18",
  "how-to-check-email-breach-exposure": "2026-08-14",
  "how-to-reduce-your-digital-footprint": "2026-08-10",
  "osint-methodology": "2026-08-04",
  "username-osint": "2026-07-30",
  "email-osint": "2026-07-24",
  "phone-osint": "2026-07-18",
  "username-search-vs-username-availability": "2026-07-10",
  "why-username-search-results-can-be-wrong": "2026-07-02",
  "whatsmyname-alternative-web-tool": "2026-09-20",
  "best-username-search-tools-osint-comparison": "2026-09-22",
};

export function headingId(title: string) {
  return title.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
}

export function parseGuide(draft: GuideDraft) {
  const [intro, ...sections] = draft.body.trim().split(/^## /m);
  const date = draft.date || GUIDE_DATE;
  return {
    ...draft,
    date,
    published: draft.published || FIRST_PUBLISHED[draft.slug] || date,
    intro: intro.trim(),
    sections: sections.map((section) => {
      const [title, ...lines] = section.trim().split("\n");
      return {
        title,
        id: headingId(title),
        paragraphs: lines.join("\n").trim().split(/\n\s*\n/),
      };
    }),
  };
}

export type Guide = ReturnType<typeof parseGuide>;

export const GUIDES = [...accountGuides, ...footprintGuides, ...usernameGuides, ...lookupGuides, ...protectionGuides, ...cleanupGuides, ...everydayGuides].map(parseGuide);

export function getGuideBySlug(slug: string) {
  return GUIDES.find((guide) => guide.slug === slug);
}

export function formatGuideDate(date: string) {
  return new Date(`${date}T00:00:00Z`).toLocaleDateString("en-US", {
    year: "numeric", month: "long", day: "numeric", timeZone: "UTC",
  });
}
