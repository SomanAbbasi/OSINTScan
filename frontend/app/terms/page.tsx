import Link from "@/components/site-link";
import { ReadingPage } from "@/components/reading-page";
import { constructMetadata } from "@/lib/seo";

export const metadata = constructMetadata({
  title: "Terms and Acceptable Use",
  description: "Conditions for using OSINTScan to check your own public usernames and verify your own accounts.",
  canonical: "/terms",
});

export default function TermsPage() {
  return (
    <ReadingPage title="Terms and Acceptable Use" intro="Use OSINTScan only to review usernames you use or have used yourself. Last updated December 18, 2026.">
      <h2>Acceptable use</h2>
      <p>You may use the tool for personal digital footprint review and account security. Follow applicable law and the rules of every website you visit as part of your review.</p>
      <p>The following uses are prohibited:</p>
      <ul>
        <li>Stalking, harassment, unwanted surveillance, or collecting or sharing another person&rsquo;s private information.</li>
        <li>Scraping abuse, bulk enumeration, automated submissions, evasion of rate limits, or disruption of the service.</li>
        <li>Trying to access an account without permission, misrepresenting ownership, discriminating against someone, or any other unlawful activity.</li>
        <li>Publishing or reselling results about someone else or using a match as evidence of a person&rsquo;s identity.</li>
      </ul>
      <h2 id="rate-limits">Rate limits and enforcement</h2>
      <p>We may limit traffic or suspend access that violates these terms. Platform availability and response patterns change, so scan coverage and precision vary over time.</p>
      <h2>Results and account decisions</h2>
      <p>A username match does not prove ownership. Use the relevant platform&rsquo;s official account settings and recovery process to verify and manage your own accounts. OSINTScan provides informational results as available.</p>
      <h2>Contact</h2>
      <p>Use the <Link href="/contact">contact page</Link> to report misuse or ask about these terms. The <Link href="/privacy">Privacy Policy</Link> explains how scans are processed.</p>
    </ReadingPage>
  );
}
