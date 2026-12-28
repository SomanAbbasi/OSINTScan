import Link from "@/components/site-link";
import { ScanWorkspace } from "@/components/scan-workspace";
import { reviewedPlatformIds } from "@/lib/platforms";
import { constructMetadata } from "@/lib/seo";
import { brandDescription } from "@/lib/site";
import { JsonLd } from "@/components/json-ld";
import { FaqList } from "@/components/faq-list";
import { websiteSchema } from "@/lib/structured-data";

export const metadata = constructMetadata({
  title: "OSINTScan – Free Username Search & Digital Footprint Checker",
  absoluteTitle: true,
  description: brandDescription,
  canonical: "/",
});

const faqs = [
  {
    question: "Does a matching username prove that an account is mine?",
    answer: "No. Different people can choose the same username on different services. A matching result means a public page responded in a way the scanner recognized. Confirm ownership using your own sign-in, a registration message you already have, or the public URL shown in the signed-in account settings.",
  },
  {
    question: "What does it mean when I get no matches?",
    answer: "The username may be absent from the checked sites, or the account may use another spelling, be private, or have a profile format that changed. Some sites return an unavailable or ambiguous response. Use the official account settings or recovery process for an account you remember using.",
  },
  {
    question: "Are my searches saved?",
    answer: "We do not log search inputs, write them to a database, or maintain a search history. The browser and server keep the input and results in temporary memory so you can use the live check. You decide whether to download a copy. A website that receives a public profile request can apply its own privacy policy.",
  },
  {
    question: "Can I delete an account using this tool?",
    answer: "Use the original service to change, secure, or delete an account. Check whether you need billing records, a data export, or to transfer a shared project before closing it. If you have lost access, use the service's official recovery process and keep any confirmation it issues.",
  },
];

export default function HomePage() {
  return (
    <main className="mx-auto w-full max-w-6xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8 lg:py-16">
      <JsonLd data={websiteSchema} />
      <section className="space-y-6">
        <h1 className="max-w-4xl text-3xl font-bold tracking-tight text-balance text-slate-950 sm:text-4xl lg:text-5xl">Check your own digital footprint</h1>
        <p className="max-w-3xl text-base leading-7 text-slate-600 sm:text-lg sm:leading-8">{brandDescription}</p>
        <ScanWorkspace allowedIds={reviewedPlatformIds} />
      </section>
      <div className="reading-copy mt-10 max-w-3xl sm:mt-12">
        <h2>Start with a username you remember using</h2>
        <p>Your old usernames can connect to profiles you created for a game, a forum, a public project, or a service you no longer use. Those profiles may still show biographies, links, and posts from a time when you had different privacy preferences.</p>
        <p>Think of a username you entered yourself during registration. If you had different handles for work and hobbies, check them separately. Your password manager and registration emails are also useful because they can confirm which services you actually used. Keep anything sensitive out of the search field and in your own records.</p>
        <h2>How to use the check</h2>
        <ol>
          <li><strong>Enter one of your usernames.</strong> Use the handle you recognize from your own account or profile address. If you used multiple spellings, repeat the check separately for the variants you remember using.</li>
          <li><strong>Review the possible matches.</strong> OSINTScan compares publicly reachable profile responses with rules in a reviewed, local dataset. Generic landing pages, redirects, and unavailable sites can produce incomplete or uncertain results.</li>
          <li><strong>Confirm the accounts you own.</strong> Open the platform&rsquo;s official site independently before signing in. Compare the public profile with the username and account details available in your own settings or registration records.</li>
        </ol>
        <h2>Choose what to secure first</h2>
        <p>Begin with the accounts that still matter, such as profiles you use professionally or services that can help recover other accounts. Review recovery methods and active sessions. Consider a unique password or passkey and an extra verification step. While signed out, check whether the profile exposes an old contact address, a public link, or posts you meant to restrict.</p>
        <p>For an account you no longer need, check billing and shared ownership before requesting deletion. Save the documents you still use and note the provider&rsquo;s expected completion date. For an unresolved match, keep the lead separate from accounts you have confirmed. Revisit it only if you have a legitimate reason to chase down that particular account.</p>
        <p><Link href="/guides/delete-old-accounts">Work through an old-account deletion</Link> or <Link href="/guides/secure-social-profiles">review your social profile settings</Link>. The <Link href="/how-it-works">methodology</Link> explains the public signals the check uses.</p>
        <p>For platform-specific steps, start with the <Link href="/platforms/snapchat">Snapchat username guide</Link>, compare <Link href="/platforms/tiktok">TikTok</Link> and <Link href="/platforms/instagram">Instagram</Link> visibility, or run the dedicated <Link href="/username-search">username search</Link>.</p>
        <FaqList faqs={faqs} />
      </div>
    </main>
  );
}
