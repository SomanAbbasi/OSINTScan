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
    <ReadingPage title="Terms and Acceptable Use" intro="Use OSINTScan only to review usernames you use or have used yourself. Last updated December 28, 2026.">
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
      <h2>Content and licences</h2>
      <p>Guides and site text are provided for personal, informational use. Public-profile detection rules are adapted from the WhatsMyName project and remain available under the Creative Commons Attribution-ShareAlike 4.0 license, as described on the <Link href="/about">about page</Link>. Third-party names and trademarks belong to their owners and are used only to describe their services.</p>
      <h2>No warranty</h2>
      <p>OSINTScan is provided as is and as available. Results depend on third-party websites that change without notice, so we cannot guarantee that any result is complete, accurate, or current. Guides are general information, not legal or professional advice. To the extent permitted by law, we are not liable for decisions made on the basis of a result or a guide.</p>
      <h2>Changes to these terms</h2>
      <p>We may update these terms as the service changes. The date at the top shows the latest revision, and continued use after a change means you accept the updated terms.</p>
      <h2>Contact</h2>
      <p>Use the <Link href="/contact">contact page</Link> to report misuse or ask about these terms. The <Link href="/privacy">Privacy Policy</Link> explains how scans are processed.</p>
    </ReadingPage>
  );
}
