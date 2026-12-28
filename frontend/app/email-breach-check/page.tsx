import { SelfAuditPage, selfAuditMetadata } from "@/components/self-audit-page";

export const metadata = selfAuditMetadata("email-breach-check");

export default function Page() {
  return <SelfAuditPage slug="email-breach-check" />;
}
