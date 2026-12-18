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
      <h2>Why the project exists</h2>
      <p>A username can outlast the account you meant to use it for. Old profiles may still show a public bio, an outdated link or activity you no longer want connected to your current accounts. This tool gives you a starting list for reviewing those traces.</p>
      <p>The software, dataset changes, and issue history are available in the <a href={PROJECT_URL}>OSINTScan repository</a>. The project is independent of the platforms it checks.</p>
      <h2 id="public-data">How public username checks work</h2>
      <p>When you enter a username you use or used, the scanner tests publicly reachable profile routes in a reviewed local dataset. It checks for platform-specific signals, such as a recognizable profile response or a missing-page response. An inaccessible page or an unexpected response may leave a check inconclusive.</p>
      <p id="accuracy">A matching username does not prove account ownership. Sign in through the platform&rsquo;s official site and consult your own records before changing or reporting an account. Read the <Link href="/how-it-works">methodology and limitations</Link> for details.</p>
      <h2>Privacy commitment</h2>
      <p>The app does not log search inputs, keep a search history, or publish result pages. It holds the input and results temporarily in memory to run the check and return a response. Review the <Link href="/privacy">Privacy Policy</Link> for server processing, optional analytics, and advertising disclosures.</p>
      <h2>WhatsMyName attribution</h2>
      <p>OSINTScan&rsquo;s public-profile detection rules are adapted from <a href="https://github.com/WebBreacher/WhatsMyName">WhatsMyName by Micah WebBreacher Hoffman and contributors</a>, copyright 2015-2026 Micah Hoffman. The source is the final 691-entry archive published November 9, 2026.</p>
      <p>We removed entries outside the scope of a personal account audit and normalized the remaining rules for this application. The adapted dataset is available under the <a href="https://creativecommons.org/licenses/by-sa/4.0/">Creative Commons Attribution-ShareAlike 4.0 International license</a>. <a href={`${PROJECT_URL}/blob/main/wmn-data.json`}>View OSINTScan&rsquo;s adapted dataset</a>.</p>
      <h2>Contact</h2>
      <p><Link href="/contact">Contact the maintainer</Link> about the tool, its dataset, or the privacy policy.</p>
    </ReadingPage>
  );
}
