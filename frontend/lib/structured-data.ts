import { SITE_URL, brandDescription } from "./site";

export type Crumb = { name: string; path: string };
export type Faq = { question: string; answer: string };

export const websiteSchema = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": `${SITE_URL}/#website`,
  name: "OSINTScan",
  url: `${SITE_URL}/`,
  description: brandDescription,
};

export const usernameSearchDescription =
  "Search your own username across reviewed public profile sources. Compare possible matches, verify accounts you own, and see which profiles need a privacy review.";

export const usernameSearchSchema = {
  "@context": "https://schema.org",
  "@type": "WebApplication",
  "@id": `${SITE_URL}/username-search#application`,
  name: "OSINTScan Username Search",
  url: `${SITE_URL}/username-search`,
  description: usernameSearchDescription,
  applicationCategory: "UtilitiesApplication",
  operatingSystem: "Web",
  isAccessibleForFree: true,
  offers: { "@type": "Offer", price: 0, priceCurrency: "USD" },
};

export function breadcrumbSchema(items: readonly Crumb[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map(({ name, path }, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name,
      item: new URL(path, SITE_URL).href,
    })),
  };
}

export function faqSchema(faqs: readonly Faq[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map(({ question, answer }) => ({
      "@type": "Question",
      name: question,
      acceptedAnswer: { "@type": "Answer", text: answer },
    })),
  };
}
