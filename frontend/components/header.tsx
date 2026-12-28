import Link from "@/components/site-link";
import { ShieldCheck } from "lucide-react";

export function Header() {
  return (
    <header className="border-b border-slate-200 bg-white">
      <div className="mx-auto flex w-full max-w-6xl flex-wrap items-center justify-between gap-x-8 gap-y-3 px-4 py-4 sm:px-6 lg:px-8">
        <Link href="/" className="inline-flex items-center gap-2 font-bold text-slate-950">
          <ShieldCheck aria-hidden className="h-6 w-6 text-indigo-700" /> OSINTScan
        </Link>
        <nav aria-label="Main navigation" className="flex flex-wrap items-center gap-x-4 gap-y-2 text-sm font-medium sm:gap-x-5">
          <Link href="/username-search">Check my username</Link>
          <Link href="/guides">Guides</Link>
          <Link href="/platforms">Platforms</Link>
          <Link href="/comparisons">Comparisons</Link>
          <Link href="/how-it-works">Methodology</Link>
        </nav>
      </div>
    </header>
  );
}
