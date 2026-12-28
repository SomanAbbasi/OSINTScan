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
      <p>Google AdSense and its advertising partners may serve ads in guide articles, the methodology article, and the manual X account guide. OSINTScan keeps advertising code off pages with the username scanner or its results.</p>
      <ul>
        <li>Third-party vendors, including Google, use cookies to serve ads based on your prior visits to this website or other websites.</li>
        <li>Google&rsquo;s use of advertising cookies, including the DoubleClick cookie, enables it and its partners to serve ads to you based on your visits to this site and/or other sites on the Internet.</li>
        <li>Vendors may also use web beacons, IP addresses, or other identifiers for ad delivery, frequency capping, measurement, and fraud prevention.</li>
      </ul>
      <p>You may opt out of personalized advertising by visiting Google&rsquo;s <a href="https://adssettings.google.com/">Ads Settings</a> (also available through <a href="https://myadcenter.google.com/">My Ad Center</a>). You can opt out of some third-party vendors&rsquo; use of cookies for personalized advertising at <a href="https://www.aboutads.info/choices/">www.aboutads.info</a>, and, in the European Union, at <a href="https://www.youronlinechoices.eu/">Your Online Choices</a>. Learn more in <a href="https://policies.google.com/technologies/ads">how Google uses cookies in advertising</a>. If you opt out, you may still see ads, but they will not be personalized based on your browsing.</p>
      <p>Where a consent message is shown, for example to visitors in the European Economic Area, the United Kingdom, and Switzerland, use it to accept or refuse advertising cookies. When Google Analytics is configured, the Analytics preferences control handles that choice separately.</p>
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
