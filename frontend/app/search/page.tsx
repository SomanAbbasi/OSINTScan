import { UsernameAuditPage } from "@/components/username-audit-page";
import { constructMetadata } from "@/lib/seo";

export const metadata = constructMetadata({
  title: "Username Search",
  canonical: "/username-search",
  noIndex: true,
});

export default function SearchPage() {
  return <UsernameAuditPage showGuide={false} />;
}
