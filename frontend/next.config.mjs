const usernameAliases = [
  "/username-lookup", "/username-osint", "/find-accounts-by-username",
  "/social-media-username-search", "/check-username-across-platforms",
  "/username-availability-checker", "/digital-footprint-check",
];
const emailAliases = [
  "/email-lookup", "/reverse-email-lookup", "/email-osint", "/email-footprint",
  "/email-breach-check", "/guides/how-reverse-email-lookup-works",
  "/guides/how-to-check-email-breach-exposure", "/guides/email-osint",
];
const phoneAliases = [
  "/phone-lookup", "/reverse-phone-lookup", "/phone-number-lookup", "/phone-osint",
  "/phone-number-information", "/guides/how-reverse-phone-lookup-works", "/guides/phone-osint",
];
const guideAliases = [
  "/guides/username-osint", "/guides/how-to-find-social-media-accounts-by-username",
  "/guides/username-search-vs-username-availability", "/guides/whatsmyname-alternative-web-tool",
  "/guides/best-username-search-tools-osint-comparison", "/guides/sherlock-vs-maigret-vs-osintscan",
  "/guides/whatsmyname-vs-osintscan",
];

function redirect(source, destination) {
  return { source, destination, statusCode: 301 };
}

/** @type {import('next').NextConfig} */
const nextConfig = {
  trailingSlash: false,
  async redirects() {
    return [
      ...usernameAliases.map((source) => redirect(source, "/username-search")),
      ...emailAliases.map((source) => redirect(source, "/guides/secure-old-email-accounts")),
      ...phoneAliases.map((source) => redirect(source, "/guides/account-recovery-checklist")),
      ...guideAliases.map((source) => redirect(source, "/guides/audit-username-reuse")),
      redirect("/faq", "/#faq"),
      redirect("/open-source", "/about"),
      redirect("/guides/osint-methodology", "/how-it-works"),
      redirect("/guides/how-to-verify-a-public-profile", "/guides/why-username-search-results-can-be-wrong"),
      redirect("/comparisons/:slug*", "/guides/audit-username-reuse"),
      redirect("/platforms/github", "/platforms/github-user"),
      redirect("/platforms/github-username-search", "/platforms/github-user"),
      redirect("/platforms/reddit-username-search", "/platforms/reddit"),
      redirect("/platforms/instagram-username-search", "/platforms/instagram"),
      redirect("/platforms/steam-username-search", "/platforms/steam"),
      redirect("/platforms/snapchat-username-search", "/platforms/snapchat"),
      redirect("/platforms/tiktok-username-search", "/platforms/tiktok"),
      redirect("/platforms/twitter", "/platforms/x"),
      redirect("/platforms/twitter-username-search", "/platforms/x"),
      redirect("/platforms/x-username-search", "/platforms/x"),
      redirect("/platforms/youtube", "/platforms/youtube-channel"),
      redirect("/platforms/youtube-username-search", "/platforms/youtube-channel"),
      redirect("/platforms/youtube-user2", "/platforms/youtube-channel"),
    ];
  },
  async headers() {
    return [{
      source: "/:path*",
      headers: [{ key: "Referrer-Policy", value: "no-referrer" }],
    }];
  },
};

export default nextConfig;
