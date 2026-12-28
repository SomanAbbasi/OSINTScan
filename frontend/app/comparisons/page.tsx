import Link from "@/components/site-link";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { COMPARISONS } from "@/lib/comparisons";
import { constructMetadata } from "@/lib/seo";

export const metadata = constructMetadata({
  title: "Username OSINT Tool Comparisons",
  description: "Plain-language comparisons of username search tools including Sherlock, Maigret, WhatsMyName, and OSINTScan: how they work, setup, accuracy, and best uses.",
  canonical: "/comparisons",
});

export default function ComparisonsPage() {
  return (
    <main className="mx-auto max-w-3xl px-5 py-12 sm:py-16">
      <Breadcrumbs items={[
        { name: "Home", path: "/" },
        { name: "Comparisons", path: "/comparisons" },
      ]} />
      <h1 className="mt-5 text-4xl font-bold tracking-tight text-slate-950 sm:text-5xl">Username tool comparisons</h1>
      <p className="mt-5 text-lg leading-8 text-slate-600">
        How popular username search tools differ in the way they check profiles, what they need to run, and which job each suits best.
        Each comparison is based on the projects&apos; public documentation and on how their detection rules work.
      </p>
      <ul className="mt-9 space-y-4">
        {COMPARISONS.map(({ slug, title, description }) => (
          <li key={slug} className="rounded-xl border border-slate-200 bg-white p-5">
            <h2 className="text-xl font-semibold text-slate-950"><Link href={`/comparisons/${slug}`}>{title}</Link></h2>
            <p className="mt-2 leading-7 text-slate-600">{description}</p>
          </li>
        ))}
      </ul>
      <p className="mt-8 text-sm text-slate-600">
        Looking for a broader overview? Read <Link href="/guides/best-username-search-tools-osint-comparison">seven free username search tools compared</Link> or{" "}
        <Link href="/guides/whatsmyname-alternative-web-tool">free WhatsMyName alternatives</Link>.
      </p>
    </main>
  );
}
