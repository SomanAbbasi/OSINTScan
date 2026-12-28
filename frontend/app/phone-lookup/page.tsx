import { SelfAuditPage, selfAuditMetadata } from "@/components/self-audit-page";

export const metadata = selfAuditMetadata("phone-lookup");

export default function Page() {
  return <SelfAuditPage slug="phone-lookup" />;
}
