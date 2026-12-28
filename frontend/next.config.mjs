const usernameAliases = [
  "/username-lookup", "/username-osint", "/find-accounts-by-username",
  "/social-media-username-search", "/check-username-across-platforms",
  "/username-availability-checker",
];
const emailAliases = ["/reverse-email-lookup", "/email-osint", "/email-footprint"];
const phoneAliases = ["/reverse-phone-lookup", "/phone-number-lookup", "/phone-osint", "/phone-number-information"];

function redirect(source, destination) {
  return { source, destination, statusCode: 301 };
}

/** @type {import('next').NextConfig} */
const nextConfig = {
  trailingSlash: false,
  async redirects() {
    return [
      ...usernameAliases.map((source) => redirect(source, "/username-search")),
      ...emailAliases.map((source) => redirect(source, "/email-lookup")),
      ...phoneAliases.map((source) => redirect(source, "/phone-lookup")),
      redirect("/guides/sherlock-vs-maigret-vs-osintscan", "/comparisons/sherlock-vs-maigret"),
      redirect("/guides/whatsmyname-vs-osintscan", "/comparisons/whatsmyname-vs-sherlock"),
      redirect("/open-source", "/about"),
      redirect("/privacy-policy", "/privacy"),
      redirect("/guides/how-to-verify-a-public-profile", "/guides/why-username-search-results-can-be-wrong"),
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
      ...["gitlab", "pinterest", "medium", "telegram", "spotify"].map((slug) => redirect(`/platforms/${slug}-username-search`, `/platforms/${slug}`)),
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
