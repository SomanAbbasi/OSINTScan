import Link from "@/components/site-link";
import { ReadingPage } from "@/components/reading-page";
import { constructMetadata } from "@/lib/seo";
import { SUPPORT_EMAIL, SUPPORT_URL } from "@/lib/site";

export const metadata = constructMetadata({
  title: "Contact OSINTScan",
  description: "Contact Soman Abbasi about an OSINTScan issue, suggestion, or privacy question.",
  canonical: "/contact",
});

export default function ContactPage() {
  return (
    <ReadingPage title="Contact OSINTScan" intro="Send a support request to Soman Abbasi, the project maintainer.">
      <h2>Report a problem or suggest an improvement</h2>
      <p>Include the page you were using, what you expected, and what happened. For a platform rule problem, the platform name and a brief description are usually enough.</p>
      <p>Email <a href={`mailto:${SUPPORT_EMAIL}`}>{SUPPORT_EMAIL}</a> for support or privacy inquiries.</p>
      <p><a href={SUPPORT_URL}>Open the support form on GitHub</a>. GitHub requires an account to submit and publishes filed issues. Leave out usernames, passwords, recovery codes, and private screenshots.</p>
      <h2>Corrections to a guide</h2>
      <p>If a guide or platform page describes a setting or process that has changed, send the page address and a short description of the change. We review corrections against the platform&rsquo;s official help pages and update the page&rsquo;s last-updated date when we fix it.</p>
      <h2>Questions about a result</h2>
      <p>Read the <Link href="/how-it-works">methodology</Link> for common causes of wrong or unavailable results. If a profile is yours and you need to change or delete it, use that platform&rsquo;s official support channel. OSINTScan cannot edit, remove, or report accounts on other websites.</p>
    </ReadingPage>
  );
}
