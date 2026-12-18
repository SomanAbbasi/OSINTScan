import { accountGuides } from "./guide-content/accounts";
import { footprintGuides } from "./guide-content/footprint";

export type GuideDraft = {
  slug: string;
  title: string;
  description: string;
  tool?: { href: string; label: string };
  body: string;
};

export const GUIDE_AUTHOR = "OSINTScan";
export const GUIDE_DATE = "2026-12-18";

export const GUIDES = [...accountGuides, ...footprintGuides].map((draft) => {
  const [intro, ...sections] = draft.body.trim().split(/^## /m);
  return {
    ...draft,
    intro: intro.trim(),
    sections: sections.map((section) => {
      const [title, ...lines] = section.trim().split("\n");
      return {
        title,
        paragraphs: lines.join("\n").trim().split(/\n\s*\n/),
      };
    }),
  };
});

export function getGuideBySlug(slug: string) {
  return GUIDES.find((guide) => guide.slug === slug);
}
