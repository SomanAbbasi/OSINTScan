import Link from "@/components/site-link";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { FaqList } from "@/components/faq-list";
import { ScanWorkspace } from "@/components/scan-workspace";
import { reviewedPlatformIds } from "@/lib/platforms";
import { constructMetadata } from "@/lib/seo";

export const metadata = constructMetadata({
  title: "Digital Footprint Check — Free Personal Footprint Audit",
  description: "Run a free digital footprint check on your own username across 550+ public platforms, then follow a simple plan to verify, secure, or close what you find.",
  canonical: "/digital-footprint-check",
});

const faqs = [
  {
    question: "What does a digital footprint check look at?",
    answer: "The scan checks whether a public profile exists for your username on each platform in the reviewed catalog. The rest of the audit covers your email address, phone number, and search results using your own records and the official websites involved.",
  },
  {
    question: "Is the check private?",
    answer: "OSINTScan does not ask you to sign in and does not keep your search. Each check requests only a public profile address. Review the privacy policy for full details.",
  },
  {
    question: "Does a match prove the account is mine?",
    answer: "No. Other people can use the same username. Open the profile on the official website and confirm it from your own signed-in account before changing or reporting anything.",
  },
  {
    question: "How often should I check my digital footprint?",
    answer: "Every few months is a good routine, and whenever you change a main username, email address, or phone number.",
  },
];

export default function DigitalFootprintCheckPage() {
  return (
    <main className="mx-auto w-full max-w-6xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8 lg:py-16 space-y-6">
      <Breadcrumbs items={[
        { name: "Home", path: "/" },
        { name: "Digital Footprint Check", path: "/digital-footprint-check" },
      ]} />
      <h1 className="max-w-4xl text-3xl font-bold tracking-tight text-balance text-slate-950 sm:text-4xl lg:text-5xl">Digital footprint check</h1>
      <p className="max-w-3xl text-base leading-7 text-slate-600 sm:text-lg sm:leading-8">
        Your digital footprint is everything about you that other people can find online: old profiles, posts,
        listings, and records you may have forgotten. Start with your username below, then work through the rest of the checklist.
      </p>
      <ScanWorkspace allowedIds={reviewedPlatformIds} />
      <div className="reading-copy max-w-3xl">
        <h2>A complete footprint check in five steps</h2>
        <ol>
          <li>
            <h3>Scan the usernames you have used</h3>
            <p>Enter each handle you remember, one at a time, including old gaming tags and forum names. The scan requests the public profile address on each reviewed platform and labels what it finds by confidence.</p>
          </li>
          <li>
            <h3>Verify each possible match</h3>
            <p>Open promising results on the official website by typing the address yourself. Keep an account on your list only when your own records or signed-in settings confirm it. <Link href="/guides/why-username-search-results-can-be-wrong">Why results can be wrong</Link>.</p>
          </li>
          <li>
            <h3>Check your email address and phone number</h3>
            <p>Search your mailbox for sign-up messages, check a reputable breach service, and look for public pages that show your number. The <Link href="/email-lookup">email lookup</Link>, <Link href="/email-breach-check">email breach check</Link>, and <Link href="/phone-lookup">phone lookup</Link> self-audits walk you through each one.</p>
          </li>
          <li>
            <h3>Search for your name</h3>
            <p>Search your full name in quotation marks, with and without your town or employer. Note pages you control and pages you may want to ask a site owner to update.</p>
          </li>
          <li>
            <h3>Secure, tidy, or close</h3>
            <p>Secure accounts you keep with unique passwords and two-step verification. Remove details you no longer want to share. Close accounts you no longer use. <Link href="/guides/how-to-reduce-your-digital-footprint">How to reduce your digital footprint</Link>.</p>
          </li>
        </ol>
        <h2>What a footprint check cannot show</h2>
        <p>Public checks only see what is public. Private profiles, deleted accounts, and information held inside a service are out of reach, and some platforms block automated checks altogether. Use the results as a starting list, and confirm important accounts directly on each platform.</p>
        <FaqList faqs={faqs} />
        <p><Link href="/guides/how-to-check-your-digital-footprint">Step-by-step digital footprint guide</Link> &middot; <Link href="/platforms">Platforms covered</Link></p>
      </div>
    </main>
  );
}
