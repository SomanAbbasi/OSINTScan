import Link from "@/components/site-link";
import { getAllPlatforms, getRestoredPlatforms } from "@/lib/platforms";
import { PLATFORM_ARTICLES } from "@/lib/platform-articles";
import { constructMetadata } from "@/lib/seo";
import { PlatformsDirectoryClient } from "./client";

export const metadata = constructMetadata({
  title: "Public Profile Coverage",
  description: "Browse the reviewed platforms available for your personal username self-audit.",
  canonical: "/platforms",
});

export default function PlatformsPage() {
  const platforms = getAllPlatforms();
  const categories = Array.from(new Set(platforms.map(({ category }) => category))).sort();
  return (
    <main className="mx-auto w-full max-w-6xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8 lg:py-16 space-y-6">
      <h1 className="max-w-4xl text-3xl font-bold tracking-tight text-balance text-slate-950 sm:text-4xl lg:text-5xl">Public profile coverage</h1>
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
      <section aria-labelledby="manual-review" className="space-y-3">
        <h2 id="manual-review" className="text-2xl font-bold tracking-tight">Platforms you can review by hand</h2>
        <p className="max-w-2xl leading-7 text-slate-600">
          These services are not part of the automated check. Each page explains how to confirm and tidy your own profile on the official site.
        </p>
        <ul className="flex flex-wrap gap-x-5 gap-y-2 text-sm font-medium">
          {getRestoredPlatforms().map(({ slug, displayName }) => (
            <li key={slug}><Link href={`/platforms/${slug}`}>{displayName}</Link></li>
          ))}
        </ul>
      </section>
    </main>
  );
}
