import { notFound } from "next/navigation";
import Link from "@/components/site-link";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { JsonLd } from "@/components/json-ld";
import { COMPARISONS, getComparisonBySlug } from "@/lib/comparisons";
import { GUIDE_AUTHOR, formatGuideDate } from "@/lib/guides";
import { constructMetadata } from "@/lib/seo";
import { SITE_URL } from "@/lib/site";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return COMPARISONS.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props) {
  const comparison = getComparisonBySlug((await params).slug);
  if (!comparison) notFound();
  return constructMetadata({
    title: comparison.title,
    description: comparison.description,
    canonical: `/comparisons/${comparison.slug}`,
  });
}

export default async function ComparisonPage({ params }: Props) {
  const comparison = getComparisonBySlug((await params).slug);
  if (!comparison) notFound();
  const path = `/comparisons/${comparison.slug}`;
  const schema = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: comparison.title,
    description: comparison.description,
    datePublished: comparison.date,
    author: { "@type": "Organization", name: GUIDE_AUTHOR, url: `${SITE_URL}/about` },
    publisher: { "@type": "Organization", name: GUIDE_AUTHOR, url: `${SITE_URL}/` },
    mainEntityOfPage: `${SITE_URL}${path}`,
  };

  return (
    <main className="mx-auto max-w-4xl px-5 py-12 sm:py-16">
      <JsonLd data={schema} />
      <Breadcrumbs items={[
        { name: "Home", path: "/" },
        { name: "Comparisons", path: "/comparisons" },
        { name: comparison.title, path },
      ]} />
      <article className="mt-5">
        <h1 className="text-4xl font-bold tracking-tight text-slate-950 sm:text-5xl">{comparison.title}</h1>
        <p className="mt-4 text-sm text-slate-600">
          By <Link href="/about">{GUIDE_AUTHOR}</Link> &middot; <time dateTime={comparison.date}>{formatGuideDate(comparison.date)}</time>
        </p>
        <div className="reading-copy mt-8">
          <p>{comparison.intro}</p>
        </div>
        <div className="mt-8 overflow-x-auto rounded-xl border border-slate-200 bg-white">
          <table className="w-full min-w-[640px] text-left text-sm">
            <thead className="bg-slate-50 text-slate-700">
              <tr>
                <th scope="col" className="p-3 font-semibold">Dimension</th>
                {comparison.columns.map((column) => <th key={column} scope="col" className="p-3 font-semibold">{column}</th>)}
              </tr>
            </thead>
            <tbody>
              {comparison.rows.map(({ dimension, values }) => (
                <tr key={dimension} className="border-t border-slate-200 align-top">
                  <th scope="row" className="p-3 font-medium text-slate-900">{dimension}</th>
                  {values.map((value, index) => <td key={index} className="p-3 text-slate-600">{value}</td>)}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="reading-copy mt-8">
          {comparison.sections.map(({ heading, body }) => (
            <section key={heading}>
              <h2>{heading}</h2>
              {body.map((paragraph, index) => <p key={index}>{paragraph}</p>)}
            </section>
          ))}
          <h2>Limitations</h2>
          <ul>
            {comparison.limitations.map((item) => <li key={item}>{item}</li>)}
          </ul>
          <p className="mt-8 border-t border-slate-200 pt-4">
            <Link href="/username-search">Check your own username</Link> &middot; <Link href="/comparisons">More comparisons</Link> &middot; <Link href="/how-it-works">How OSINTScan checks profiles</Link>
          </p>
        </div>
      </article>
    </main>
  );
}
