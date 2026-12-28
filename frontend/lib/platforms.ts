import catalog from "../../data/platform-display.json";
import restoredCatalog from "../../data/restored-platforms.json";

export function getAllPlatforms() {
  return catalog.platforms;
}

export function getPlatformBySlug(slug: string) {
  return catalog.platforms.find((platform) => platform.slug === slug);
}

export const reviewedPlatformIds = catalog.platforms.map(({ id }) => id);

export type RestoredPlatform = (typeof restoredCatalog.platforms)[number];

/** Pages kept for readers after their automated check left the reviewed catalog. Not scanned. */
export function getRestoredPlatforms(): RestoredPlatform[] {
  return restoredCatalog.platforms;
}

export function getRestoredPlatform(slug: string) {
  return restoredCatalog.platforms.find((platform) => platform.slug === slug);
}

/** Platform pages that were indexed and listed in the sitemap before 2026-12-18. */
export const TIER1_PLATFORM_SLUGS = [
  "instagram", "tiktok", "youtube-channel", "x", "reddit", "spotify", "github-user", "gitlab",
  "telegram", "snapchat", "pinterest", "twitch", "steam", "roblox", "medium", "substack",
  "linktree", "patreon", "soundcloud", "vimeo", "quora", "behance", "dribbble", "deviantart",
  "chesscom", "huggingface", "leetcode", "kaggle", "duolingo",
] as const;

const tier1 = new Set<string>(TIER1_PLATFORM_SLUGS);

export function isTier1Platform(slug: string) {
  return tier1.has(slug);
}
