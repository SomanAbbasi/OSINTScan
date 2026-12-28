import Link from "@/components/site-link";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { JsonLd } from "@/components/json-ld";
import { constructMetadata } from "@/lib/seo";
import { faqSchema } from "@/lib/structured-data";

export const metadata = constructMetadata({
  title: "Frequently Asked Questions (FAQ)",
  description: "Answers about OSINTScan's free username search, how results are checked, what the scan cannot see, privacy, and responsible use.",
  canonical: "/faq",
});

const categories = [
  {
    title: "About OSINTScan",
    items: [
      {
        question: "What is OSINTScan?",
        answer: "OSINTScan is a free tool and set of guides for reviewing your own digital footprint. Its username search checks whether a public profile exists for a handle across a reviewed list of platforms, and its guides explain how to verify, secure, or close the accounts you find.",
      },
      {
        question: "What does OSINT mean?",
        answer: "OSINT stands for open-source intelligence: drawing conclusions from information anyone can reach without special access, such as public web pages and profiles.",
      },
      {
        question: "Is OSINTScan free?",
        answer: "Yes. The username search and the guides are free to use without an account. The site is supported by advertising on editorial pages; ads are not shown inside the scanner.",
      },
      {
        question: "Can I search an email address or phone number?",
        answer: "OSINTScan searches usernames only. For email addresses and phone numbers, the email lookup, email breach check, and phone lookup pages explain how to audit your own exposure with your own records and reputable services.",
      },
    ],
  },
  {
    title: "Username search results",
    items: [
      {
        question: "How does the username search work?",
        answer: "For each platform in the reviewed catalog, the scanner requests the public profile address for your handle and compares the response with known signals for a real profile and for a missing one. The rules come from the open WhatsMyName project and are filtered to public profile checks.",
      },
      {
        question: "Does a matching username prove an account is mine?",
        answer: "No. Different people can use the same handle on different services. Open each result on the official website and confirm it from your own signed-in account settings before acting on it.",
      },
      {
        question: "Why is a result marked inconclusive or unavailable?",
        answer: "Some platforms show a sign-in page, challenge automated requests, or return the same page for real and missing profiles. When the scanner cannot tell the difference reliably, it says so rather than guessing. Check those platforms directly.",
      },
      {
        question: "Why are some platforms not included?",
        answer: "Checks that depend on sign-up or password-reset forms, that look up archived or deleted content, or that cover adult services are left out on purpose. Some popular platforms block automated checks; their platform pages explain how to review your profile by hand.",
      },
    ],
  },
  {
    title: "Privacy and data",
    items: [
      {
        question: "Does OSINTScan store my searches?",
        answer: "No. Search inputs are not logged, stored in a database, or kept as a search history. Inputs and results stay in memory only while the check runs and the live result is available. The privacy policy has the full details.",
      },
      {
        question: "Do I need an account?",
        answer: "No. There is no sign-up, and the scanner never asks for a password.",
      },
      {
        question: "Can OSINTScan see private profiles or messages?",
        answer: "No. The scanner only requests public profile addresses. It cannot see private accounts, messages, passwords, or anything a platform keeps behind sign-in.",
      },
    ],
  },
  {
    title: "Responsible use",
    items: [
      {
        question: "What is OSINTScan meant to be used for?",
        answer: "Reviewing your own accounts, checking where a brand or project name you manage is registered, and authorised security work. It is not meant for tracking, identifying, or contacting private people who have not agreed to it.",
      },
      {
        question: "Someone is using my username. What should I do?",
        answer: "A shared handle alone is not wrongdoing. If an account is impersonating you, gather what you can see publicly and use that platform's impersonation report. Do not contact or report accounts only because they share your handle.",
      },
      {
        question: "How do I delete accounts I find?",
        answer: "Sign in to the platform, export anything you want to keep, and use its own account settings to delete the account. The delete old accounts guide walks through the process.",
      },
    ],
  },
];

export default function FaqPage() {
  const all = categories.flatMap(({ items }) => items);
  return (
    <main className="mx-auto w-full max-w-3xl px-4 py-10 sm:px-6 sm:py-14 lg:py-16">
      <JsonLd data={faqSchema(all)} />
      <Breadcrumbs items={[
        { name: "Home", path: "/" },
        { name: "FAQ", path: "/faq" },
      ]} />
      <h1 className="mt-5 text-3xl font-bold tracking-tight text-balance text-slate-950 sm:text-4xl lg:text-5xl">Frequently asked questions</h1>
      <p className="mt-5 text-lg leading-8 text-slate-600">
        How the username search works, what it cannot see, how your searches are handled, and how to use the results responsibly.
      </p>
      <div className="reading-copy mt-9">
        {categories.map(({ title, items }) => (
          <section key={title}>
            <h2>{title}</h2>
            {items.map(({ question, answer }) => (
              <details key={question} className="rounded-xl border border-slate-200 bg-white px-4 py-3">
                <summary>{question}</summary>
                <p>{answer}</p>
              </details>
            ))}
          </section>
        ))}
        <p className="mt-8 border-t border-slate-200 pt-4">
          <Link href="/how-it-works">How the checks work</Link> &middot; <Link href="/privacy">Privacy policy</Link> &middot; <Link href="/guides/delete-old-accounts">Delete old accounts</Link> &middot; <Link href="/contact">Contact</Link>
        </p>
      </div>
    </main>
  );
}
