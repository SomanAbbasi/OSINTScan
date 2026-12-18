import { AdSenseScript } from "@/components/adsense-script";
import Link from "@/components/site-link";
import { ReadingPage } from "@/components/reading-page";
import { constructMetadata } from "@/lib/seo";

export const metadata = constructMetadata({
  title: "How the Username Self-Audit Works",
  description: "Learn what public profile signals OSINTScan checks, why matches can be wrong, and how to verify your own accounts.",
  canonical: "/how-it-works",
});

export default function MethodologyPage() {
  return (
    <ReadingPage title="How the username self-audit works" intro="A profile check gives you leads for reviewing your own accounts. The result is one observation about a public page at a particular time.">
      <AdSenseScript pathname="/how-it-works" />
      <h2>What happens when you submit a username</h2>
      <ol>
        <li>Enter a single handle you use or remember using. Leave out your real name, email address, and password.</li>
        <li>The application checks that the handle has the expected format and passes it to the scanner in the request body.</li>
        <li>The scanner inserts the handle into a reviewed list of public profile URLs. It compares each response with expected signals for that platform.</li>
        <li>Open candidate matches on the official website. Use your own saved credentials, account settings or correspondence to decide which are yours.</li>
      </ol>
      <h2>What the results mean</h2>
      <ul>
        <li><strong>Possible match.</strong> The response looked like a public profile. Anyone can choose the same handle on a different site.</li>
        <li><strong>No match.</strong> The response matched the rule&rsquo;s missing-profile pattern. A renamed account, private page, or changed routing can still produce this outcome.</li>
        <li><strong>Uncertain or unavailable.</strong> The response could not be classified reliably. Platforms might rate-limit automated requests or show a generic page.</li>
      </ul>
      <h2>What you should verify yourself</h2>
      <p>Go to the official app or type its address yourself when signing in. A known recovery address, a saved account record or access to the authenticated profile settings is better evidence of ownership than a familiar picture or a handle. Save only the links or notes you need for your own checklist.</p>
      <h2>Data sources and processing</h2>
      <p>The scanner uses a reviewed derivative of the November 2026 WhatsMyName archive under CC BY-SA 4.0. See <Link href="/about">About and full attribution</Link>. Rules can become stale as sites update their profiles. The scanner uses temporary memory and does not write search inputs to an application log or database.</p>
      <p><Link href="/username-search">Check your username</Link> or read the <Link href="/guides/why-username-search-results-can-be-wrong">guide to false positives</Link> before acting on a match.</p>
    </ReadingPage>
  );
}
