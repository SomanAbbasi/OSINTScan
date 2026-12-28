import Link from "@/components/site-link";
import { ReadingPage } from "@/components/reading-page";
import { constructMetadata } from "@/lib/seo";
import { PROJECT_URL } from "@/lib/site";

export const metadata = constructMetadata({
  title: "About OSINTScan",
  description: "Meet the maintainer and learn how OSINTScan checks your own public usernames, handles data, and credits WhatsMyName.",
  canonical: "/about",
});

export default function AboutPage() {
  return (
    <ReadingPage title="About OSINTScan" intro="OSINTScan helps you find and secure accounts you may have forgotten. It is built and maintained by Soman Abbasi.">
      <h2>Our mission</h2>
      <p>OSINTScan exists to help people see and reduce their own digital footprint. Everything on the site, from the username search to the guides, is written for someone reviewing accounts they created themselves. We do not build features for tracking, identifying, or profiling other people, and the <Link href="/terms">terms of use</Link> prohibit using the tool that way.</p>
      <h2>What OSINTScan does</h2>
      <ul>
        <li>Checks a username you use or used against public profile addresses on more than 550 reviewed sites, and labels each result as a likely match, not found, or inconclusive.</li>
        <li>Lets you filter, export, and work through those results so you can confirm, tidy, or close your own accounts.</li>
        <li>Publishes free <Link href="/guides">guides</Link>, <Link href="/platforms">platform privacy pages</Link>, and <Link href="/comparisons">tool comparisons</Link> on deleting old accounts, securing profiles, and reducing your digital footprint.</li>
      </ul>
      <h2>What OSINTScan does not do</h2>
      <ul>
        <li>It does not search email addresses or phone numbers, look up real names, or reveal private information behind a username.</li>
        <li>It does not sign in to any platform, bypass privacy settings, or check sites that rely on sign-up forms.</li>
        <li>It does not check adult or sensitive-category sites, sell data, or keep a record of who searched for what.</li>
        <li>It does not prove who owns an account. A matching handle is a lead for you to confirm on the official site.</li>
      </ul>
      <h2>Why the project exists</h2>
      <p>A username can outlast the account you meant to use it for. Old profiles may still show a public bio, an outdated link or activity you no longer want connected to your current accounts. This tool gives you a starting list for reviewing those traces.</p>
      <p>The software, dataset changes, and issue history are available in the <a href={PROJECT_URL}>OSINTScan repository</a>. The project is independent of the platforms it checks.</p>
      <h2 id="public-data">How public username checks work</h2>
      <p>When you enter a username you use or used, the scanner tests publicly reachable profile routes in a reviewed local dataset. It checks for platform-specific signals, such as a recognizable profile response or a missing-page response. An inaccessible page or an unexpected response may leave a check inconclusive.</p>
      <p id="accuracy">A matching username does not prove account ownership. Sign in through the platform&rsquo;s official site and consult your own records before changing or reporting an account. Read the <Link href="/how-it-works">methodology and limitations</Link> for details.</p>
      <h2>Privacy commitment</h2>
      <p>The app does not log search inputs, keep a search history, or publish result pages. It holds the input and results temporarily in memory to run the check and return a response. Review the <Link href="/privacy">Privacy Policy</Link> for server processing, optional analytics, and advertising disclosures.</p>
      <h2 id="editorial-standards">Editorial standards</h2>
      <p>Guides and platform pages are written by the OSINTScan Editorial Team and reviewed by founder Soman Abbasi before publication. Each one is checked against the platform&rsquo;s official help pages and settings at the time of writing. Every guide shows when it was first published and when it was last updated, and we revise guides when a platform changes its settings, rules, or deletion process.</p>
      <p>We describe only what OSINTScan actually does. When a step depends on another service, we link to that service&rsquo;s own help pages rather than repeating details that may change. OSINTScan does not publish paid placements or affiliate links; tools are mentioned only when they help you review your own accounts.</p>
      <h2 id="corrections">Corrections</h2>
      <p>If a guide is out of date or a result looks wrong, please <Link href="/contact">tell us</Link>. Include the page address and what has changed. Confirmed corrections are made to the page and reflected in its last-updated date.</p>
      <h2>How the site is funded</h2>
      <p>OSINTScan is free to use. Editorial pages may show Google AdSense advertising, which helps cover hosting. Ads are kept off the username scanner and its results, and advertisers have no influence over the content. The <Link href="/privacy">privacy policy</Link> explains how advertising cookies work and how to manage them.</p>
      <h2>WhatsMyName attribution</h2>
      <p>OSINTScan&rsquo;s public-profile detection rules are adapted from <a href="https://github.com/WebBreacher/WhatsMyName">WhatsMyName by Micah WebBreacher Hoffman and contributors</a>, copyright 2015-2026 Micah Hoffman. The source is the final 691-entry archive published November 9, 2026.</p>
      <p>We removed entries outside the scope of a personal account audit and normalized the remaining rules for this application. The adapted dataset is available under the <a href="https://creativecommons.org/licenses/by-sa/4.0/">Creative Commons Attribution-ShareAlike 4.0 International license</a>. <a href={`${PROJECT_URL}/blob/main/wmn-data.json`}>View OSINTScan&rsquo;s adapted dataset</a>.</p>
      <h2>Contact</h2>
      <p><Link href="/contact">Contact the maintainer</Link> about the tool, its dataset, or the privacy policy.</p>
    </ReadingPage>
  );
}
