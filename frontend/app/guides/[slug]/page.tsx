import { AdSenseScript } from "@/components/adsense-script";
import Link from "@/components/site-link";
import { notFound } from "next/navigation";
import { GUIDE_AUTHOR, GUIDE_DATE, GUIDES, getGuideBySlug } from "@/lib/guides";
import { constructMetadata } from "@/lib/seo";
import { SITE_URL } from "@/lib/site";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { JsonLd } from "@/components/json-ld";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return GUIDES.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props) {
  const guide = getGuideBySlug((await params).slug);
  if (!guide) notFound();
  const metadata = constructMetadata({
    title: guide.title,
    description: guide.description,
    canonical: `/guides/${guide.slug}`,
  });
  return { ...metadata, openGraph: { ...metadata.openGraph, type: "article" as const, publishedTime: GUIDE_DATE } };
}

export default async function GuidePage({ params }: Props) {
  const guide = getGuideBySlug((await params).slug);
  if (!guide) notFound();
  const schema = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: guide.title,
    description: guide.description,
    datePublished: GUIDE_DATE,
    author: { "@type": "Organization", name: GUIDE_AUTHOR, url: `${SITE_URL}/about` },
    publisher: { "@type": "Organization", name: GUIDE_AUTHOR, url: `${SITE_URL}/` },
    mainEntityOfPage: `${SITE_URL}/guides/${guide.slug}`,
  };

  return (
    <main className="mx-auto max-w-3xl px-5 py-12 sm:py-16">
      <AdSenseScript pathname={`/guides/${guide.slug}`} />
      <JsonLd data={schema} />
      <Breadcrumbs items={[
        { name: "Home", path: "/" },
        { name: "Privacy guides", path: "/guides" },
        { name: guide.title, path: `/guides/${guide.slug}` },
      ]} />
      <article className="mt-5">
        <h1 className="text-4xl font-bold tracking-tight text-slate-950 sm:text-5xl">{guide.title}</h1>
        <p className="mt-4 text-sm text-slate-600">
          By <Link href="/about">{GUIDE_AUTHOR}</Link> &middot; <time dateTime={GUIDE_DATE}>December 18, 2026</time>
        </p>
        <div className="reading-copy mt-8">
          <p>{guide.intro}</p>
          {guide.sections.map(({ title, paragraphs }) => (
            <section key={title}>
              <h2>{title}</h2>
              {paragraphs.map((paragraph, index) => <p key={index}>{paragraph}</p>)}
            </section>
          ))}
          {guide.slug === "secure-social-profiles" && (
            <p>Review the settings for <Link href="/platforms/snapchat">Snapchat</Link>, <Link href="/platforms/instagram">Instagram</Link>, or <Link href="/platforms/tiktok">TikTok</Link> one account at a time.</p>
          )}
          <p className="mt-8 border-t border-slate-200 pt-4">
            <Link href={guide.tool?.href || "/username-search"}>{guide.tool?.label || "Check your own username"}</Link>
            {" "} &middot; {" "}
            <Link href="/guides">Browse more privacy guides</Link>
          </p>
        </div>
      </article>
    </main>
  );
}
