import Link from "@/components/site-link";
import { ReadingPage } from "@/components/reading-page";
import { constructMetadata } from "@/lib/seo";

export const metadata = constructMetadata({
  title: "Privacy Policy",
  description: "How OSINTScan handles search inputs, temporary scan data, cookies, Google Analytics, and Google AdSense advertising.",
  canonical: "/privacy",
});

export default function PrivacyPage() {
  return (
    <ReadingPage title="Privacy Policy" intro="This policy covers osintscan.app and its username-checking service. Last updated December 28, 2026.">
      <h2>Username checks and temporary storage</h2>
      <p>We accept the username you enter to check candidate public profile pages. We do not log search inputs, store them in a database, write them to browser storage, or maintain a search history. The app and API keep the input and results temporarily in memory while the check runs and while the live result is available. The browser loses the live view when you leave or reload it. In-memory server sessions expire automatically. If you choose to export a report, the resulting file stays under your control.</p>
      <p>We submit candidate handles to third-party platforms as part of ordinary public profile requests. Those platforms may keep request records under their own privacy policies. When you open one of their links, their practices apply. Rate limiting uses temporary IP-based counters. Infrastructure providers may retain ordinary connection and HTTP request metadata for security and operations. The app does not place submitted usernames in page URLs or send them to analytics or advertisers.</p>
      <h2>Cookies, local storage and Google Analytics</h2>
      <p>When Google Analytics is configured, it loads only after you allow optional analytics. Google Analytics may set first-party cookies such as <code>_ga</code> and process device information, approximate location, and usage data. We use aggregate visit information to maintain the site. The app keeps your analytics preference in this browser&rsquo;s local storage. You can change your choice from Analytics preferences at the bottom of the page when analytics is enabled. You can also remove site cookies and stored preferences through your browser.</p>
      <p>See <a href="https://policies.google.com/technologies/partner-sites">how Google uses data from sites that use its services</a>. Google also provides an <a href="https://tools.google.com/dlpage/gaoptout">Analytics opt-out browser add-on</a>.</p>
      <h2>Google AdSense and third-party advertising</h2>
      <p>Google AdSense and its advertising partners may serve ads in guide articles, the methodology article, and the manual X account guide. Third-party vendors, including Google, may use cookies, web beacons, IP addresses, or other identifiers for ad delivery, measurement, fraud prevention, and, where permitted, personalization based on prior visits to this or other sites. OSINTScan keeps advertising code off pages with the username scanner or its results.</p>
      <p>You can manage personalized Google ads in <a href="https://myadcenter.google.com/">My Ad Center</a> and manage participating third-party vendors at <a href="https://optout.aboutads.info/">AboutAds</a>. Use the advertising consent message where available to manage your choices. When Google Analytics is configured, the Analytics preferences control handles that choice separately.</p>
      <h2>Children</h2>
      <p>OSINTScan is not directed at children under 13, and we do not knowingly collect personal information from them. The username search does not create accounts or keep search inputs. Parents who want to review a child&rsquo;s accounts can use the platform pages, which describe the parental controls offered by services such as Roblox.</p>
      <h2>Your choices and rights</h2>
      <p>Because we do not store search inputs or results, there is no search history for us to provide or delete. Depending on where you live, you may have rights to access, correct, or delete personal information and to object to certain processing. For analytics and advertising data, use the controls described above and Google&rsquo;s own tools. For anything else, contact us and we will respond to your request.</p>
      <h2>Changes to this policy</h2>
      <p>We will update this page when our practices change and revise the date at the top. Significant changes will be noted on this page.</p>
      <h2>Questions and requests</h2>
      <p>Use the <Link href="/contact">contact page</Link> for privacy questions. Please omit passwords, recovery codes, and private account identifiers from your message.</p>
    </ReadingPage>
  );
}
