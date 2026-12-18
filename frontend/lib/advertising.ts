export const ADSENSE_PUBLISHER_ID = "ca-pub-7120193638077004";

export function isAdSensePage(pathname: string) {
  const path = pathname.replace(/\/$/, "");
  return path === "/how-it-works" || path === "/platforms/x" || /^\/guides\/[^/]+$/.test(path);
}
