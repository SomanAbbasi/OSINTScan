const PRODUCTION_SITE_URL = "https://www.osintscan.app";
const configuredSiteUrl = new URL(process.env.NEXT_PUBLIC_SITE_URL?.trim() || PRODUCTION_SITE_URL);
const isLocalSite = ["localhost", "127.0.0.1", "0.0.0.0", "[::1]"].includes(configuredSiteUrl.hostname);

// Local .env files also load during next build. Keep the production HTML canonical.
export const SITE_URL = process.env.NODE_ENV === "production" && (isLocalSite || configuredSiteUrl.protocol !== "https:")
  ? PRODUCTION_SITE_URL
  : configuredSiteUrl.origin;

export const PROJECT_URL = "https://github.com/SomanAbbasi/OSINTScan";
export const SUPPORT_URL = `${PROJECT_URL}/issues/new?template=support.yml`;
export const SUPPORT_EMAIL = process.env.OSINTSCAN_SUPPORT_EMAIL?.trim() || "somanabbasi305@gmail.com";
export const PUBLISHER_ID = /^ca-pub-\d{16}$/.test(process.env.ADSENSE_PUBLISHER_ID || "")
  ? process.env.ADSENSE_PUBLISHER_ID
  : undefined;

export const brandDescription =
  "Check where your own username appears online, verify possible matches, and make a plan to secure or close old accounts.";
