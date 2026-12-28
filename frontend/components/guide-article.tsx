import type { ReactNode } from "react";
import Link from "@/components/site-link";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { JsonLd } from "@/components/json-ld";
import { GUIDE_AUTHOR, formatGuideDate, type Guide } from "@/lib/guides";
import type { Crumb } from "@/lib/structured-data";
import { SITE_URL } from "@/lib/site";

export function GuideArticle({
  guide,
  path,
  breadcrumbs,
  notice,
  children,
}: {
  guide: Guide;
  path: string;
  breadcrumbs: readonly Crumb[];
  notice?: ReactNode;
  children?: ReactNode;
}) {
  const schema = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: guide.title,
    description: guide.description,
    datePublished: guide.date,
    author: { "@type": "Organization", name: GUIDE_AUTHOR, url: `${SITE_URL}/about` },
    publisher: { "@type": "Organization", name: GUIDE_AUTHOR, url: `${SITE_URL}/` },
    mainEntityOfPage: `${SITE_URL}${path}`,
  };

  return (
    <main className="mx-auto max-w-3xl px-5 py-12 sm:py-16">
      <JsonLd data={schema} />
      <Breadcrumbs items={breadcrumbs} />
      <article className="mt-5">
        <h1 className="text-4xl font-bold tracking-tight text-slate-950 sm:text-5xl">{guide.title}</h1>
        <p className="mt-4 text-sm text-slate-600">
          By <Link href="/about">{GUIDE_AUTHOR}</Link> &middot; <time dateTime={guide.date}>{formatGuideDate(guide.date)}</time>
        </p>
        {notice && (
          <aside className="mt-6 rounded-xl border border-indigo-200 bg-indigo-50 p-4 text-sm leading-6 text-slate-700">{notice}</aside>
        )}
        <div className="reading-copy mt-8">
          <p>{guide.intro}</p>
          {guide.sections.map(({ title, paragraphs }) => (
            <section key={title}>
              <h2>{title}</h2>
              {paragraphs.map((paragraph, index) => <p key={index}>{paragraph}</p>)}
            </section>
          ))}
          {children}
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
