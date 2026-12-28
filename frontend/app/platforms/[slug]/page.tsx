import { AdSenseScript } from "@/components/adsense-script";
import Link from "@/components/site-link";
import { notFound } from "next/navigation";
import { AuthorBio, authorSchema } from "@/components/author";
import { JsonLd } from "@/components/json-ld";
import { GUIDE_LINK_MAP } from "@/lib/guide-links";
import { AUTHOR, GUIDES, formatGuideDate } from "@/lib/guides";
import { SITE_URL } from "@/lib/site";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { FaqList } from "@/components/faq-list";
import { ScanWorkspace } from "@/components/scan-workspace";
import { getPlatformArticle, PLATFORM_ARTICLES } from "@/lib/platform-articles";
import {
  TIER1_PLATFORM_SLUGS,
  getPlatformBySlug,
  getRestoredPlatform,
  isTier1Platform,
  reviewedPlatformIds,
} from "@/lib/platforms";
import { constructMetadata } from "@/lib/seo";

type Props = { params: Promise<{ slug: string }> };

/** Date the platform articles were last reviewed against each platform's help pages. */
const ARTICLES_UPDATED = "2026-12-28";

function relatedGuides(slug: string) {
  const slugs = Object.entries(GUIDE_LINK_MAP)
    .filter(([, links]) => links.platforms.includes(slug))
    .map(([guide]) => guide);
  if (slugs.length < 2) slugs.push("audit-username-reuse", "delete-old-accounts", "lock-down-public-social-media-profiles");
  return GUIDES.filter((guide) => slugs.includes(guide.slug)).slice(0, 3);
}

function getPlatformPage(slug: string) {
  const article = getPlatformArticle(slug);
  const platform = getPlatformBySlug(slug);
  const restored = platform ? undefined : getRestoredPlatform(slug);
  if (!article && !platform && !restored) notFound();
  const name = article?.name || platform?.displayName || restored!.displayName;
  return { article, platform, restored, name };
}

export function generateStaticParams() {
  const slugs = new Set([...Object.keys(PLATFORM_ARTICLES), ...TIER1_PLATFORM_SLUGS]);
  return [...slugs].map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const { article, restored, name } = getPlatformPage(slug);
  const description = article?.description || (restored
    ? `Review your own ${name} username and public profile, check the same handle across other public platforms, and secure or close accounts you no longer use.`
    : `Check whether your username appears on ${name}, verify the public profile through the official site, and review what the profile shows to visitors.`);
  return constructMetadata({
    title: `${name} Username Search`,
    description,
    canonical: `/platforms/${slug}`,
    noIndex: !article && !isTier1Platform(slug),
  });
}

export default async function PlatformPage({ params }: Props) {
  const { slug } = await params;
  const { article, platform, restored, name } = getPlatformPage(slug);

  return (
    <main className="mx-auto w-full max-w-6xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8 lg:py-16 space-y-6">
      <AdSenseScript pathname={`/platforms/${slug}`} />
      <Breadcrumbs items={[
        { name: "Home", path: "/" },
        { name: "Platforms", path: "/platforms" },
        { name, path: `/platforms/${slug}` },
      ]} />
      <h1 className="max-w-4xl text-3xl font-bold tracking-tight text-balance text-slate-950 sm:text-4xl lg:text-5xl">{name} username search</h1>
      {article && (
        <>
          <JsonLd data={{
            "@context": "https://schema.org",
            "@type": "Article",
            headline: `${name} username search and privacy guide`,
            description: article.description,
            dateModified: ARTICLES_UPDATED,
            author: authorSchema,
            publisher: { "@type": "Organization", name: "OSINTScan", url: SITE_URL },
            mainEntityOfPage: `${SITE_URL}/platforms/${slug}`,
          }} />
          <p className="text-sm text-slate-600">
            By <Link href="/about#editorial-standards">{AUTHOR.name}</Link> &middot; Last updated{" "}
            <time dateTime={ARTICLES_UPDATED}>{formatGuideDate(ARTICLES_UPDATED)}</time>
          </p>
        </>
      )}
      <p className="max-w-3xl text-base leading-7 text-slate-600 sm:text-lg sm:leading-8">
        {article?.intro || (restored
          ? `Review a username you have used on ${name}. ${name} is checked by hand rather than by the automated scanner, so confirm the profile on the official website and use the scan below to find the same handle on other public platforms.`
          : `Check a username you have used on ${name}. Use the official website or app to confirm a match and update your account settings.`)}
      </p>
      {platform || restored ? (
        <>
          <ScanWorkspace allowedIds={reviewedPlatformIds} />
          <p className="text-sm text-slate-600">
            {platform
              ? `The check covers the reviewed catalog. Look for ${name} in your results when a match appears.`
              : `The check covers the reviewed catalog, which does not include ${name}. Open ${name} directly to confirm your own profile.`}
          </p>
        </>
      ) : (
        <p className="rounded-xl border border-slate-200 bg-white p-4 text-sm leading-6">
          This guide explains how to check your {name} profile directly. Use the{" "}
          <Link className="underline" href="/username-search">OSINTScan username search</Link> to review the same handle across supported public platforms.
        </p>
      )}
      <div className="reading-copy max-w-3xl">
        {article ? (
          <>
            <h2>How to review your {name} account</h2>
            <ol className="space-y-5">
              {article.steps.map(({ title, text }) => (
                <li key={title}>
                  <h3>{title}</h3>
                  <p>{text}</p>
                </li>
              ))}
            </ol>
            <FaqList faqs={article.faqs} />
            <p><a href={article.help.href}>{article.help.text}</a></p>
            {relatedGuides(slug).length > 0 && (
              <>
                <h2>Related guides</h2>
                <ul>
                  {relatedGuides(slug).map((guide) => (
                    <li key={guide.slug}><Link href={`/guides/${guide.slug}`}>{guide.title}</Link></li>
                  ))}
                </ul>
              </>
            )}
            <AuthorBio />
          </>
        ) : restored ? (
          <>
            <h2>How to check your {name} profile by hand</h2>
            <ol className="space-y-5">
              <li>
                <h3>Start from the official site</h3>
                <p>Type <a href={restored.officialUrl} rel="nofollow noopener">{restored.officialUrl.replace(/^https:\/\//, "")}</a> into your browser rather than following a link from a search result or message. Sign in, open your own profile, and copy the exact username or profile address shown in your account settings.</p>
              </li>
              <li>
                <h3>Look at the profile as a visitor</h3>
                <p>Open that profile address in a private window while signed out. Note what a stranger can see: display name, avatar, bio, links, activity, and any contact option. Compare it with what you expected to share.</p>
              </li>
              <li>
                <h3>Decide whether to keep, tidy, or close it</h3>
                <p>If you still use the account, update the public fields and review its security settings. If you no longer need it, export anything you want to keep and use {name}&apos;s own account settings or help pages to deactivate or delete it.</p>
              </li>
            </ol>
          </>
        ) : (
          <>
            <h2>Verify your own profile</h2>
            <p>Compare the public address with your signed-in account settings. Automated checks can be inconclusive when a platform changes its profile pages or its access rules.</p>
          </>
        )}
        <p><Link href="/guides/why-username-search-results-can-be-wrong">Verify a possible match</Link> &middot; <Link href="/guides/secure-social-profiles">Secure your profiles</Link> &middot; <Link href="/platforms">All platforms</Link></p>
      </div>
    </main>
  );
}
