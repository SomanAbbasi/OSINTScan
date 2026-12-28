import type { ReactNode } from "react";
import Link from "@/components/site-link";
import { AuthorBio, Byline, authorSchema } from "@/components/author";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { FaqList } from "@/components/faq-list";
import { getGuideLinks } from "@/lib/guide-links";
import { JsonLd } from "@/components/json-ld";
import { GUIDE_AUTHOR, type Guide } from "@/lib/guides";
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
    datePublished: guide.published,
    dateModified: guide.date,
    author: authorSchema,
    publisher: { "@type": "Organization", name: GUIDE_AUTHOR, url: `${SITE_URL}/` },
    mainEntityOfPage: `${SITE_URL}${path}`,
  };

  return (
    <main className="mx-auto w-full max-w-3xl px-4 py-10 sm:px-6 sm:py-14 lg:py-16">
      <JsonLd data={schema} />
      <Breadcrumbs items={breadcrumbs} />
      <article className="mt-5">
        <h1 className="text-3xl font-bold tracking-tight text-balance text-slate-950 sm:text-4xl lg:text-5xl">{guide.title}</h1>
        <Byline published={guide.published} updated={guide.date} />
        {notice && (
          <aside className="mt-6 rounded-xl border border-indigo-200 bg-indigo-50 p-4 text-sm leading-6 text-slate-700">{notice}</aside>
        )}
        {guide.sections.length >= 3 && (
          <nav aria-labelledby="toc-heading" className="mt-8 rounded-xl border border-slate-200 bg-white p-5 text-sm">
            <p id="toc-heading" className="font-semibold text-slate-900">On this page</p>
            <ol className="mt-2 list-decimal space-y-1 pl-5 text-slate-700">
              {guide.sections.map(({ title, id }) => (
                <li key={id}><a href={`#${id}`} className="hover:underline">{title}</a></li>
              ))}
            </ol>
          </nav>
        )}
        <div className="reading-copy mt-8">
          <p>{guide.intro}</p>
          {guide.sections.map(({ title, id, paragraphs }) => (
            <section key={id} aria-labelledby={id}>
              <h2 id={id} className="scroll-mt-6">{title}</h2>
              {paragraphs.map((paragraph, index) => <p key={index}>{paragraph}</p>)}
            </section>
          ))}
          {guide.faqs && guide.faqs.length > 0 && <FaqList faqs={guide.faqs} />}
          {children}
          <RelatedLinks slug={guide.slug} />
          <p className="mt-8 border-t border-slate-200 pt-4">
            <Link href={guide.tool?.href || "/username-search"}>{guide.tool?.label || "Check your own username"}</Link>
            {" "} &middot; {" "}
            <Link href="/guides">Browse more privacy guides</Link>
          </p>
        </div>
        <AuthorBio />
      </article>
    </main>
  );
}

function RelatedLinks({ slug }: { slug: string }) {
  const { guides, platforms } = getGuideLinks(slug);
  if (!guides.length && !platforms.length) return null;
  return (
    <section aria-labelledby="related-heading">
      <h2 id="related-heading">Related reading</h2>
      <ul>
        {guides.map(({ href, title }) => <li key={href}><Link href={href}>{title}</Link></li>)}
        {platforms.map(({ href, title }) => <li key={href}><Link href={href}>{title}</Link></li>)}
      </ul>
    </section>
  );
}
