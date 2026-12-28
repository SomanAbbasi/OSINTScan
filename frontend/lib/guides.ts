import { accountGuides } from "./guide-content/accounts";
import { footprintGuides } from "./guide-content/footprint";
import { lookupGuides } from "./guide-content/lookups";
import { usernameGuides } from "./guide-content/usernames";

export type GuideDraft = {
  slug: string;
  title: string;
  description: string;
  /** ISO date the guide was last substantively revised. Defaults to GUIDE_DATE. */
  date?: string;
  tool?: { href: string; label: string };
  body: string;
};

export const GUIDE_AUTHOR = "OSINTScan";
export const GUIDE_DATE = "2026-12-18";

export function parseGuide(draft: GuideDraft) {
  const [intro, ...sections] = draft.body.trim().split(/^## /m);
  return {
    ...draft,
    date: draft.date || GUIDE_DATE,
    intro: intro.trim(),
    sections: sections.map((section) => {
      const [title, ...lines] = section.trim().split("\n");
      return {
        title,
        paragraphs: lines.join("\n").trim().split(/\n\s*\n/),
      };
    }),
  };
}

export type Guide = ReturnType<typeof parseGuide>;

export const GUIDES = [...accountGuides, ...footprintGuides, ...usernameGuides, ...lookupGuides].map(parseGuide);

export function getGuideBySlug(slug: string) {
  return GUIDES.find((guide) => guide.slug === slug);
}

export function formatGuideDate(date: string) {
  return new Date(`${date}T00:00:00Z`).toLocaleDateString("en-US", {
    year: "numeric", month: "long", day: "numeric", timeZone: "UTC",
  });
}
