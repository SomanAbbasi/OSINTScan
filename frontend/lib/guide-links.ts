import { GUIDES } from "./guides";
import { PLATFORM_ARTICLES } from "./platform-articles";

type LinkSet = { guides: string[]; platforms: string[] };

/** Hand-picked related guides (2–3) and platform pages (1–3) for every guide. */
const LINKS: Record<string, LinkSet> = {
  "delete-old-accounts": { guides: ["find-and-remove-old-forum-accounts", "download-your-data-from-major-platforms", "audit-username-reuse"], platforms: ["facebook", "x", "tiktok"] },
  "secure-social-profiles": { guides: ["lock-down-public-social-media-profiles", "set-up-two-step-verification-and-passkeys", "review-public-profile-links"], platforms: ["instagram", "facebook", "snapchat"] },
  "account-recovery-checklist": { guides: ["set-up-two-step-verification-and-passkeys", "secure-accounts-after-phone-lost-or-stolen", "secure-old-email-accounts"], platforms: ["instagram", "github-user"] },
  "review-connected-apps": { guides: ["audit-sign-in-with-google-apple-facebook-accounts", "what-to-do-when-your-password-is-leaked", "secure-social-profiles"], platforms: ["x", "github-user", "spotify"] },
  "secure-old-email-accounts": { guides: ["account-recovery-checklist", "how-to-check-email-breach-exposure", "what-to-do-when-your-password-is-leaked"], platforms: ["github-user", "reddit"] },
  "find-and-remove-old-forum-accounts": { guides: ["delete-old-accounts", "audit-username-reuse", "how-to-find-social-media-accounts-by-username"], platforms: ["reddit", "quora", "deviantart"] },
  "audit-sign-in-with-google-apple-facebook-accounts": { guides: ["review-connected-apps", "account-recovery-checklist", "set-up-two-step-verification-and-passkeys"], platforms: ["facebook", "spotify", "duolingo"] },
  "username-hygiene-gaming-developer-personal": { guides: ["audit-username-reuse", "gaming-account-privacy", "username-osint"], platforms: ["github-user", "steam", "twitch"] },
  "what-to-do-when-your-password-is-leaked": { guides: ["how-to-check-email-breach-exposure", "set-up-two-step-verification-and-passkeys", "review-connected-apps"], platforms: ["instagram", "steam"] },
  "lock-down-public-social-media-profiles": { guides: ["secure-social-profiles", "clean-up-old-social-media-posts", "review-public-profile-links"], platforms: ["instagram", "tiktok", "x"] },
  "download-your-data-from-major-platforms": { guides: ["delete-old-accounts", "clean-up-old-social-media-posts", "secure-accounts-after-phone-lost-or-stolen"], platforms: ["facebook", "instagram", "youtube-channel"] },
  "secure-accounts-after-phone-lost-or-stolen": { guides: ["account-recovery-checklist", "set-up-two-step-verification-and-passkeys", "what-to-do-when-your-password-is-leaked"], platforms: ["telegram", "snapchat"] },
  "review-online-footprint-before-job-search": { guides: ["how-to-check-your-digital-footprint", "clean-up-old-social-media-posts", "remove-personal-information-from-google-search"], platforms: ["github-user", "x", "behance"] },
  "remove-location-data-from-photos": { guides: ["lock-down-public-social-media-profiles", "how-to-reduce-your-digital-footprint", "family-digital-footprint-review-with-teens"], platforms: ["instagram", "pinterest", "dribbble"] },
  "family-digital-footprint-review-with-teens": { guides: ["gaming-account-privacy", "remove-location-data-from-photos", "lock-down-public-social-media-profiles"], platforms: ["roblox", "tiktok", "snapchat"] },
  "how-to-check-your-digital-footprint": { guides: ["how-to-reduce-your-digital-footprint", "audit-username-reuse", "remove-personal-information-from-google-search"], platforms: ["instagram", "reddit", "linktree"] },
  "audit-username-reuse": { guides: ["username-hygiene-gaming-developer-personal", "how-to-find-social-media-accounts-by-username", "why-username-search-results-can-be-wrong"], platforms: ["github-user", "reddit", "steam"] },
  "why-username-search-results-can-be-wrong": { guides: ["username-osint", "best-username-search-tools-osint-comparison", "audit-username-reuse"], platforms: ["instagram", "x"] },
  "how-to-reduce-your-digital-footprint": { guides: ["remove-personal-information-from-people-search-sites", "delete-old-accounts", "clean-up-old-social-media-posts"], platforms: ["facebook", "pinterest"] },
  "review-public-profile-links": { guides: ["secure-social-profiles", "audit-username-reuse", "lock-down-public-social-media-profiles"], platforms: ["linktree", "github-user", "patreon"] },
  "how-reverse-email-lookup-works": { guides: ["email-osint", "how-to-check-email-breach-exposure", "secure-old-email-accounts"], platforms: ["github-user", "gitlab"] },
  "how-to-check-email-breach-exposure": { guides: ["what-to-do-when-your-password-is-leaked", "secure-old-email-accounts", "how-reverse-email-lookup-works"], platforms: ["github-user", "spotify"] },
  "email-osint": { guides: ["how-reverse-email-lookup-works", "how-to-check-email-breach-exposure", "osint-methodology"], platforms: ["github-user", "gitlab", "medium"] },
  "how-reverse-phone-lookup-works": { guides: ["phone-osint", "remove-personal-information-from-people-search-sites", "secure-accounts-after-phone-lost-or-stolen"], platforms: ["telegram", "snapchat"] },
  "phone-osint": { guides: ["how-reverse-phone-lookup-works", "osint-methodology", "secure-accounts-after-phone-lost-or-stolen"], platforms: ["telegram", "snapchat"] },
  "remove-personal-information-from-people-search-sites": { guides: ["remove-personal-information-from-google-search", "how-to-reduce-your-digital-footprint", "how-reverse-phone-lookup-works"], platforms: ["facebook", "x"] },
  "remove-personal-information-from-google-search": { guides: ["remove-personal-information-from-people-search-sites", "clean-up-old-social-media-posts", "review-online-footprint-before-job-search"], platforms: ["youtube-channel", "medium"] },
  "set-up-two-step-verification-and-passkeys": { guides: ["account-recovery-checklist", "what-to-do-when-your-password-is-leaked", "secure-accounts-after-phone-lost-or-stolen"], platforms: ["github-user", "instagram", "steam"] },
  "clean-up-old-social-media-posts": { guides: ["lock-down-public-social-media-profiles", "download-your-data-from-major-platforms", "review-online-footprint-before-job-search"], platforms: ["x", "facebook", "reddit"] },
  "gaming-account-privacy": { guides: ["username-hygiene-gaming-developer-personal", "family-digital-footprint-review-with-teens", "set-up-two-step-verification-and-passkeys"], platforms: ["steam", "roblox", "twitch"] },
  "what-to-do-if-someone-impersonates-you-online": { guides: ["secure-social-profiles", "review-public-profile-links", "account-recovery-checklist"], platforms: ["instagram", "tiktok", "x"] },
  "how-to-find-social-media-accounts-by-username": { guides: ["audit-username-reuse", "why-username-search-results-can-be-wrong", "delete-old-accounts"], platforms: ["instagram", "tiktok", "reddit"] },
  "username-osint": { guides: ["osint-methodology", "why-username-search-results-can-be-wrong", "best-username-search-tools-osint-comparison"], platforms: ["github-user", "reddit", "x"] },
  "username-search-vs-username-availability": { guides: ["username-hygiene-gaming-developer-personal", "how-to-find-social-media-accounts-by-username"], platforms: ["instagram", "twitch", "youtube-channel"] },
  "whatsmyname-alternative-web-tool": { guides: ["best-username-search-tools-osint-comparison", "why-username-search-results-can-be-wrong", "username-osint"], platforms: ["github-user", "reddit"] },
  "best-username-search-tools-osint-comparison": { guides: ["whatsmyname-alternative-web-tool", "why-username-search-results-can-be-wrong", "osint-methodology"], platforms: ["github-user", "x"] },
  "osint-methodology": { guides: ["username-osint", "email-osint", "phone-osint"], platforms: ["github-user", "reddit"] },
};

export function getGuideLinks(slug: string) {
  const set = LINKS[slug];
  if (!set) return { guides: [], platforms: [] };
  const guides = set.guides.flatMap((s) => {
    const guide = GUIDES.find((g) => g.slug === s);
    return guide && s !== slug ? [{ href: `/guides/${s}`, title: guide.title }] : [];
  });
  const platforms = set.platforms.flatMap((s) => {
    const article = PLATFORM_ARTICLES[s];
    return article ? [{ href: `/platforms/${s}`, title: `${article.name} username check and privacy guide` }] : [];
  });
  return { guides, platforms };
}

export const GUIDE_LINK_MAP = LINKS;
