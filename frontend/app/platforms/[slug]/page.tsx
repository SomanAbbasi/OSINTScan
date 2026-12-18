import { AdSenseScript } from "@/components/adsense-script";
import Link from "@/components/site-link";
import { notFound } from "next/navigation";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { FaqList } from "@/components/faq-list";
import { ScanWorkspace } from "@/components/scan-workspace";
import { getPlatformArticle, PLATFORM_ARTICLES } from "@/lib/platform-articles";
import { getPlatformBySlug, reviewedPlatformIds } from "@/lib/platforms";
import { constructMetadata } from "@/lib/seo";

type Props = { params: Promise<{ slug: string }> };

function getPlatformPage(slug: string) {
  const article = getPlatformArticle(slug);
  const platform = getPlatformBySlug(slug);
  if (article) return { article, platform, name: article.name };
  if (!platform) notFound();
  return { article, platform, name: platform.displayName };
}

export function generateStaticParams() {
  return Object.keys(PLATFORM_ARTICLES).map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const { article, platform, name } = getPlatformPage(slug);
  return constructMetadata({
    title: platform ? `${name} Username Search and Profile Privacy` : `${name} Username Lookup and Profile Privacy`,
    description: article?.description || `Review your own public username on ${name} and verify any match through the official platform.`,
    canonical: `/platforms/${slug}`,
    noIndex: !article,
  });
}

export default async function PlatformPage({ params }: Props) {
  const { slug } = await params;
  const { article, platform, name } = getPlatformPage(slug);

  return (
    <main className="mx-auto max-w-5xl space-y-6 px-5 py-14 sm:py-16">
      <AdSenseScript pathname={`/platforms/${slug}`} />
      <Breadcrumbs items={[
        { name: "Home", path: "/" },
        { name: "Platforms", path: "/platforms" },
        { name, path: `/platforms/${slug}` },
      ]} />
      <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">
        {platform ? `${name} username search` : `${name} username lookup`}
      </h1>
      <p className="max-w-3xl text-lg leading-8 text-slate-600">
        {article?.intro || `Check a username you have used on ${name}. Use the official website or app to confirm a match and update your account settings.`}
      </p>
      {platform ? (
        <>
          <ScanWorkspace allowedIds={reviewedPlatformIds} />
          <p className="text-sm text-slate-600">The check covers the reviewed catalog. Look for {name} in your results when a match appears.</p>
        </>
      ) : (
        <p className="rounded-xl border border-slate-200 bg-white p-4 text-sm leading-6">
          This guide explains how to check your {name} profile directly. Use the{" "}
          <Link className="underline" href="/username-search">OSINTScan username search</Link> to review the same handle across supported public platforms.
        </p>
      )}
      <div className="reading-copy mx-auto max-w-3xl">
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
          </>
        ) : (
          <>
            <h2>Verify your own profile</h2>
            <p>Compare the public address with your signed-in account settings. Automated checks can be inconclusive when a platform changes its profile pages or its access rules.</p>
          </>
        )}
        <p><Link href="/guides/why-username-search-results-can-be-wrong">Verify a possible match</Link> &middot; <Link href="/guides/secure-social-profiles">Secure your profiles</Link></p>
      </div>
    </main>
  );
}
