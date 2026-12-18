import type { PlatformResult } from "@/lib/types";
import { StatusBadge } from "./status-badge";

export function ResultTable({ results }: { results: PlatformResult[] }) {
  return (
    <div className="overflow-x-auto rounded-xl border border-slate-200">
      <table className="w-full text-left text-sm">
        <thead className="bg-slate-50">
          <tr>
            <th scope="col" className="p-3">Platform</th>
            <th scope="col" className="p-3">Category</th>
            <th scope="col" className="p-3">Result</th>
            <th scope="col" className="p-3">Public profile</th>
          </tr>
        </thead>
        <tbody>
          {results.map((result) => (
            <tr key={result.platformId} className="border-t border-slate-200">
              <th scope="row" className="p-3 font-medium">{result.displayName}</th>
              <td className="p-3 capitalize">{result.category}</td>
              <td className="p-3"><StatusBadge status={result.status} /></td>
              <td className="p-3">
                {result.profileUrl && <a href={result.profileUrl} target="_blank" rel="noopener noreferrer" className="underline">Open profile</a>}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
