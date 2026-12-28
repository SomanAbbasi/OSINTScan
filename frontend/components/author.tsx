import Link from "@/components/site-link";
import { AUTHOR, formatGuideDate } from "@/lib/guides";
import { SITE_URL } from "@/lib/site";

export const authorSchema = {
  "@type": "Organization",
  name: AUTHOR.name,
  url: `${SITE_URL}/about#editorial-standards`,
  founder: { "@type": "Person", name: AUTHOR.founder },
} as const;

export function Byline({ published, updated }: { published: string; updated: string }) {
  return (
    <p className="mt-4 text-sm text-slate-600">
      By <Link href="/about">{AUTHOR.name}</Link>
      {" "}&middot; Published <time dateTime={published}>{formatGuideDate(published)}</time>
      {updated !== published && (
        <> &middot; Last updated <time dateTime={updated}>{formatGuideDate(updated)}</time></>
      )}
    </p>
  );
}

export function AuthorBio() {
  return (
    <aside aria-label="About the author" className="mt-10 rounded-xl border border-slate-200 bg-white p-5 text-sm leading-6 text-slate-600">
      <p className="font-semibold text-slate-900">{AUTHOR.name} &middot; {AUTHOR.role}</p>
      <p className="mt-1">{AUTHOR.bio}</p>
      <p className="mt-2">
        <Link href="/about#editorial-standards">Editorial standards</Link> &middot; <Link href="/contact">Report a correction</Link>
      </p>
    </aside>
  );
}
