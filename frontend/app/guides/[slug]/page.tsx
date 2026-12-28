import { AdSenseScript } from "@/components/adsense-script";
import Link from "@/components/site-link";
import { notFound } from "next/navigation";
import { GuideArticle } from "@/components/guide-article";
import { GUIDES, getGuideBySlug } from "@/lib/guides";
import { constructMetadata } from "@/lib/seo";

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
  return { ...metadata, openGraph: { ...metadata.openGraph, type: "article" as const, publishedTime: guide.published, modifiedTime: guide.date } };
}

export default async function GuidePage({ params }: Props) {
  const guide = getGuideBySlug((await params).slug);
  if (!guide) notFound();
  const path = `/guides/${guide.slug}`;

  return (
    <>
      <AdSenseScript pathname={path} />
      <GuideArticle
        guide={guide}
        path={path}
        breadcrumbs={[
          { name: "Home", path: "/" },
          { name: "Privacy guides", path: "/guides" },
          { name: guide.title, path },
        ]}
      >
        {guide.slug === "gaming-account-privacy" && (
          <p>Step-by-step platform pages: <Link href="/platforms/roblox">Roblox</Link>, <Link href="/platforms/steam">Steam</Link>, <Link href="/platforms/twitch">Twitch</Link>.</p>
        )}
        {guide.slug === "secure-social-profiles" && (
          <p>Review the settings for <Link href="/platforms/snapchat">Snapchat</Link>, <Link href="/platforms/instagram">Instagram</Link>, or <Link href="/platforms/tiktok">TikTok</Link> one account at a time.</p>
        )}
      </GuideArticle>
    </>
  );
}
