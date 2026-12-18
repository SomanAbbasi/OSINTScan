import { createPortal } from "react-dom";
import type { PlatformResult, ScanSummary } from "@/lib/types";

export function PrintableReport({ summary, matches }: { summary: ScanSummary; matches: PlatformResult[] }) {
  if (typeof document === "undefined") return null;
  return createPortal(
    <section id="printable-audit-report" className="hidden">
      <h1 className="mb-3 text-2xl font-bold">Personal username check</h1>
      <p>Username {summary.username} · {summary.totalChecked} rules checked · {matches.length} possible matches</p>
      <p>A username match does not prove account ownership. Verify profiles through the official service.</p>
      <table className="mt-4 w-full text-left text-sm">
        <thead><tr><th>Platform</th><th>Public profile</th></tr></thead>
        <tbody>
          {matches.map((match) => (
            <tr key={match.platformId}>
              <td className="py-1">{match.displayName}</td>
              <td className="break-all py-1">{match.profileUrl || "Unavailable"}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <p className="mt-4">Detection rules adapted from WhatsMyName, CC BY-SA 4.0.</p>
    </section>,
    document.body,
  );
}
