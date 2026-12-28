import { Breadcrumbs } from "@/components/breadcrumbs";
import { JsonLd } from "@/components/json-ld";
import { UsernameAuditPage } from "@/components/username-audit-page";
import { constructMetadata } from "@/lib/seo";
import { usernameSearchDescription, usernameSearchSchema } from "@/lib/structured-data";

export const metadata = constructMetadata({
  title: "Username Search — Free Public Account Finder Across 550+ Sites",
  description: usernameSearchDescription,
  canonical: "/username-search",
});

export default function UsernameSearchPage() {
  return (
    <UsernameAuditPage>
      <JsonLd data={usernameSearchSchema} />
      <Breadcrumbs items={[
        { name: "Home", path: "/" },
        { name: "Username Search", path: "/username-search" },
      ]} />
    </UsernameAuditPage>
  );
}
