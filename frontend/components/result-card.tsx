import type { PlatformResult } from "@/lib/types";
import { PlatformIcon } from "./platform-icon";
import { StatusBadge } from "./status-badge";

export function ResultCard({ result }: { result: PlatformResult }) {
  return (
    <article className="space-y-3 rounded-xl border border-slate-200 p-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <PlatformIcon category={result.category} name={result.displayName} />
          <h3 className="font-semibold">{result.displayName}</h3>
        </div>
        <StatusBadge status={result.status} />
      </div>
      <p className="text-sm text-slate-600">{result.detectionReason}</p>
      {result.profileUrl && (
        <a href={result.profileUrl} target="_blank" rel="noopener noreferrer" className="text-sm underline">
          Open public profile
        </a>
      )}
    </article>
  );
}
