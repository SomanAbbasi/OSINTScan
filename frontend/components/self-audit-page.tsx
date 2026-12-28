import Link from "@/components/site-link";
import { GuideArticle } from "@/components/guide-article";
import { constructMetadata } from "@/lib/seo";
import { getSelfAuditPage, type SelfAuditPageSlug } from "@/lib/self-audit-pages";

const subject: Record<SelfAuditPageSlug, string> = {
  "email-lookup": "email addresses",
  "phone-lookup": "phone numbers",
  "email-breach-check": "email addresses",
};

const related: Record<SelfAuditPageSlug, { href: string; label: string }[]> = {
  "email-lookup": [
    { href: "/email-breach-check", label: "Email breach check" },
    { href: "/guides/email-osint", label: "Email OSINT explained" },
    { href: "/guides/secure-old-email-accounts", label: "Secure old email accounts" },
  ],
  "phone-lookup": [
    { href: "/guides/phone-osint", label: "Phone OSINT explained" },
    { href: "/guides/account-recovery-checklist", label: "Account recovery checklist" },
    { href: "/digital-footprint-check", label: "Digital footprint check" },
  ],
  "email-breach-check": [
    { href: "/email-lookup", label: "Email lookup self-audit" },
    { href: "/guides/how-to-check-email-breach-exposure", label: "Breach exposure guide" },
    { href: "/guides/secure-old-email-accounts", label: "Secure old email accounts" },
  ],
};

export function selfAuditMetadata(slug: SelfAuditPageSlug) {
  const page = getSelfAuditPage(slug);
  return constructMetadata({ title: page.title, description: page.description, canonical: `/${slug}` });
}

export function SelfAuditPage({ slug }: { slug: SelfAuditPageSlug }) {
  const page = getSelfAuditPage(slug);
  return (
    <GuideArticle
      guide={page}
      path={`/${slug}`}
      breadcrumbs={[
        { name: "Home", path: "/" },
        { name: page.title.split(":")[0], path: `/${slug}` },
      ]}
      notice={<>
        <strong>For your own {subject[slug]} only.</strong> This checklist helps you review and reduce your own exposure.
        It is not a way to identify, track, or look up other people, and OSINTScan never asks you to enter {subject[slug]}.
      </>}
    >
      <h2>Related self-audit pages</h2>
      <ul>
        {related[slug].map(({ href, label }) => (
          <li key={href}><Link href={href}>{label}</Link></li>
        ))}
      </ul>
    </GuideArticle>
  );
}
