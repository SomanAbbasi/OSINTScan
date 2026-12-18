import Link from "@/components/site-link";
import { getAllPlatforms } from "@/lib/platforms";
import { PLATFORM_ARTICLES } from "@/lib/platform-articles";
import { constructMetadata } from "@/lib/seo";
import { PlatformsDirectoryClient } from "./client";

export const metadata = constructMetadata({
  title: "Public Profile Coverage",
  description: "Browse the reviewed platforms available for your personal username self-audit.",
  canonical: "/platforms",
  noIndex: true,
});

export default function PlatformsPage() {
  const platforms = getAllPlatforms();
  const categories = Array.from(new Set(platforms.map(({ category }) => category))).sort();
  return (
    <main className="mx-auto max-w-6xl space-y-6 px-5 py-14">
      <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">Public profile coverage</h1>
      <p className="max-w-2xl leading-7 text-slate-600">
        Browse the {platforms.length} platform rules in the username self-audit. Each check evaluates a public profile signal.
        Results can become stale as platforms change. <Link href="/how-it-works">How the checks work</Link>.
      </p>
      <nav aria-label="Featured account reviews" className="flex flex-wrap gap-4 text-sm font-medium">
        {Object.entries(PLATFORM_ARTICLES).map(([slug, article]) => (
          <Link key={slug} href={`/platforms/${slug}`}>{article.name} account review</Link>
        ))}
      </nav>
      <PlatformsDirectoryClient platforms={platforms} categories={categories} />
    </main>
  );
}
