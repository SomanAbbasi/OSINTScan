import { SelfAuditPage, selfAuditMetadata } from "@/components/self-audit-page";

export const metadata = selfAuditMetadata("email-lookup");

export default function Page() {
  return <SelfAuditPage slug="email-lookup" />;
}
