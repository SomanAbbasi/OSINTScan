import catalog from "../../data/platform-display.json";

export function getAllPlatforms() {
  return catalog.platforms;
}

export function getPlatformBySlug(slug: string) {
  return catalog.platforms.find((platform) => platform.slug === slug);
}

export const reviewedPlatformIds = catalog.platforms.map(({ id }) => id);
