import Link from "@/components/site-link";

export function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-white">
      <div className="mx-auto flex w-full max-w-6xl flex-wrap items-center justify-between gap-4 px-4 py-7 text-sm text-slate-600 sm:px-6 lg:px-8">
        <p>OSINTScan &middot; Personal digital footprint and account security</p>
        <nav aria-label="Site information" className="flex flex-wrap gap-x-5 gap-y-2">
          <Link href="/digital-footprint-check">Footprint check</Link>
          <Link href="/comparisons">Comparisons</Link>
          <Link href="/faq">FAQ</Link>
          <Link href="/about">About</Link>
          <Link href="/privacy">Privacy</Link>
          <Link href="/terms">Terms</Link>
          <Link href="/contact">Contact</Link>
        </nav>
      </div>
    </footer>
  );
}
