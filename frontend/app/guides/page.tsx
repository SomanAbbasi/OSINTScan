import Link from "@/components/site-link";
import { GUIDES, formatGuideDate } from "@/lib/guides";
import { constructMetadata } from "@/lib/seo";

export const metadata = constructMetadata({
  title: "Privacy and Digital Footprint Guides",
  description: "Step-by-step guides for finding your old accounts, reviewing your public profiles, and improving account security.",
  canonical: "/guides",
});

export default function GuidesPage() {
  return (
    <main className="mx-auto w-full max-w-6xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8 lg:py-16">
      <h1 className="max-w-4xl text-3xl font-bold tracking-tight text-balance text-slate-950 sm:text-4xl lg:text-5xl">Privacy and digital footprint guides</h1>
      <p className="mt-5 max-w-2xl text-lg leading-8 text-slate-600">Find your old accounts, decide what to keep public, and work through account security one step at a time.</p>
      <div className="mt-10 grid gap-4 sm:grid-cols-2">
        {GUIDES.map((guide) => (
          <article key={guide.slug} className="rounded-xl border border-slate-200 bg-white p-5">
            <h2 className="text-xl font-semibold"><Link href={`/guides/${guide.slug}`}>{guide.title}</Link></h2>
            <p className="mt-2 text-slate-600">{guide.description}</p>
            <time className="mt-3 block text-sm text-slate-500" dateTime={guide.date}>{formatGuideDate(guide.date)}</time>
          </article>
        ))}
      </div>
      <p className="mt-10 text-slate-600">
        Comparing tools? See the <Link href="/comparisons">username tool comparisons</Link>. Questions about the scanner are answered in the <Link href="/faq">FAQ</Link>.
      </p>
    </main>
  );
}
