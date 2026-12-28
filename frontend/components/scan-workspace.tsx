"use client";

import { useEffect, useState } from "react";
import { ScanApiError, cancelScan, createScan, getScanEventsUrl, getScanSummary } from "@/lib/api-client";
import { filterResults, sortResults } from "@/lib/platform-utils";
import type { PlatformResult, ScanResponse, ScanSummary } from "@/lib/types";
import { UsernameSearchForm } from "./username-search-form";
import { PrivacyNotice } from "./privacy-notice";
import { ScanProgress } from "./scan-progress";
import { ResultFilters } from "./result-filters";
import { ResultCard } from "./result-card";
import { ResultTable } from "./result-table";
import { ExportMenu } from "./export-menu";
import { PrintableReport } from "./printable-report";
import { Pagination } from "./pagination";

type SortOrder = Parameters<typeof sortResults>[1];

const isTransient = (err: unknown) =>
  !(err instanceof ScanApiError) || err.status === 0 || err.status >= 500;

/** Retries once after a short pause when the network or the server briefly fails. */
async function createScanWithRetry(username: string) {
  try {
    return await createScan({ target: username, engines: ["whatsmyname"] });
  } catch (err) {
    if (!isTransient(err)) throw err;
    await new Promise((resolve) => setTimeout(resolve, 1500));
    return createScan({ target: username, engines: ["whatsmyname"] });
  }
}

function startErrorMessage(err: unknown) {
  if (err instanceof ScanApiError) {
    if (err.status === 429) {
      return `You have started several checks in a short time. Try again in ${err.retryAfter ? `${Math.ceil(err.retryAfter / 60)} minute(s)` : "a few minutes"}.`;
    }
    if (err.status === 400 || err.status === 422) {
      return `${err.message} Reload the page if the problem continues.`;
    }
  }
  return "The check could not reach the scan server. Check your connection, allow api.osintscan.app if you use a content blocker, and try again.";
}

export function ScanWorkspace({ allowedIds }: { allowedIds: string[] }) {
  const [scan, setScan] = useState<ScanResponse | null>(null);
  const [results, setResults] = useState<PlatformResult[]>([]);
  const [submitting, setSubmitting] = useState(false);
  const [cancelling, setCancelling] = useState(false);
  const [error, setError] = useState("");
  const [currentPlatform, setCurrentPlatform] = useState("");
  const [statusFilter, setStatusFilter] = useState("matches");
  const [categoryFilter, setCategoryFilter] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [sortBy, setSortBy] = useState<SortOrder>("confidence");
  const [viewMode, setViewMode] = useState<"cards" | "table">("cards");
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(12);

  const running = scan?.status === "running" || scan?.status === "pending";
  const scanId = scan?.scanId;

  useEffect(() => {
    try {
      sessionStorage.removeItem("whatsmyname_active_scan_v2");
      sessionStorage.removeItem("whatsmyname_tab_sessions_v1");
    } catch {
      // Storage can be disabled in the browser.
    }
  }, []);

  useEffect(() => {
    if (!scanId || !running) return;
    const allowed = new Set(allowedIds);
    const stream = new EventSource(getScanEventsUrl(scanId));
    let stopped = false;
    let timer: ReturnType<typeof setTimeout> | undefined;

    function receiveSummary(summary: ScanSummary) {
      setResults(summary.results.filter((result) => allowed.has(result.platformId)));
      if (summary.status === "completed" || summary.status === "cancelled" || summary.status === "failed") {
        const status = summary.status;
        setScan((active) => active && { ...active, status });
        if (status === "failed") setError("The check could not finish. Please try again.");
      }
    }

    stream.addEventListener("platform_started", (event) => {
      const data = JSON.parse(event.data) as { platformId: string; displayName: string };
      if (allowed.has(data.platformId)) setCurrentPlatform(data.displayName);
    });
    stream.addEventListener("platform_result", (event) => {
      const result = JSON.parse(event.data) as PlatformResult;
      if (allowed.has(result.platformId)) {
        setResults((previous) => [...previous.filter((item) => item.platformId !== result.platformId), result]);
      }
    });
    stream.addEventListener("scan_completed", (event) => receiveSummary(JSON.parse(event.data) as ScanSummary));
    stream.addEventListener("scan_cancelled", () => setScan((active) => active && { ...active, status: "cancelled" }));
    stream.addEventListener("scan_failed", () => {
      setScan((active) => active && { ...active, status: "failed" });
      setError("The check could not finish. Please try again.");
    });

    async function poll() {
      if (!scanId || stopped) return;
      try {
        const summary = await getScanSummary(scanId);
        if (stopped) return;
        receiveSummary(summary);
        if (summary.status === "running" || summary.status === "pending") timer = setTimeout(poll, 1500);
      } catch {
        if (stopped) return;
        setScan((active) => active && { ...active, status: "failed" });
        setError("The connection was interrupted. Start a new check to try again.");
      }
    }

    stream.onerror = () => { stream.close(); void poll(); };

    return () => {
      stopped = true;
      stream.close();
      clearTimeout(timer);
    };
  }, [allowedIds, running, scanId]);

  async function start(username: string) {
    setSubmitting(true);
    setScan(null);
    setResults([]);
    setError("");
    setCurrentPlatform("");
    setPage(1);
    setCategoryFilter("all");
    setStatusFilter("matches");
    setSearchQuery("");
    try {
      const active = await createScanWithRetry(username);
      setScan(active);
    } catch (err) {
      setError(startErrorMessage(err));
    } finally {
      setSubmitting(false);
    }
  }

  async function stop() {
    if (!scanId) return;
    setCancelling(true);
    try {
      await cancelScan(scanId);
      setScan((active) => active && (active.status === "running" || active.status === "pending") ? { ...active, status: "cancelled" } : active);
    } catch {
      setError("The check could not be cancelled. You can leave this page to clear the live view.");
    } finally {
      setCancelling(false);
    }
  }

  const matches = results.filter((result) => result.status === "FOUND");
  const counts = {
    all: results.length,
    matches: matches.length,
    highConfidence: matches.filter((result) => result.confidence === "high").length,
    manualReview: results.filter((result) => result.requiresManualVerification).length,
    notFound: results.filter((result) => result.status === "NOT_FOUND").length,
    blocked: results.filter((result) => ["BLOCKED", "RATE_LIMITED"].includes(result.status)).length,
    errors: results.filter((result) => ["ERROR", "TIMEOUT"].includes(result.status)).length,
  };
  const categories = Array.from(new Set(results.map(({ category }) => category))).sort();
  const filtered = sortResults(filterResults(results, { statusFilter, categoryFilter, searchQuery }), sortBy);
  const currentPage = Math.min(page, Math.max(1, Math.ceil(filtered.length / pageSize)));
  const visible = filtered.slice((currentPage - 1) * pageSize, currentPage * pageSize);
  const summary: ScanSummary | null = scan ? {
    ...scan,
    results,
    totalChecked: results.length,
    foundCount: counts.matches,
    notFoundCount: counts.notFound,
    uncertainCount: results.filter(({ status }) => status === "UNCERTAIN").length,
    blockedCount: counts.blocked,
    errorCount: counts.errors,
    durationSeconds: results.reduce((longest, result) => Math.max(longest, result.durationMs / 1000), 0),
    osintResults: [],
  } : null;

  return (
    <div id="scanner" className="min-w-0 scroll-mt-6 space-y-5 rounded-2xl border border-slate-200 bg-white p-4 sm:p-6">
      <UsernameSearchForm onSearch={start} isLoading={submitting || running} />
      <PrivacyNotice />
      {running && scan && <ScanProgress totalChecked={results.length} totalPlatforms={scan.totalPlatforms} currentPlatform={currentPlatform} onCancel={stop} isCancelling={cancelling} />}
      {error && <p className="text-sm text-red-700" role="alert">{error}</p>}
      {scan && (scan.status === "completed" || scan.status === "cancelled" || results.length > 0) && (
        <section aria-label="Username check results" className="space-y-4 border-t border-slate-200 pt-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h2 className="text-lg font-bold">{matches.length} possible {matches.length === 1 ? "match" : "matches"}</h2>
            {summary && matches.length > 0 && <ExportMenu summary={summary} matches={matches} />}
          </div>
          {scan.status === "cancelled" && <p className="text-sm text-slate-600">Check cancelled. Results below may be incomplete.</p>}
          {results.length > 0 && (
            <ResultFilters
              statusFilter={statusFilter}
              onStatusChange={(value) => { setStatusFilter(value); setPage(1); }}
              categoryFilter={categoryFilter}
              onCategoryChange={(value) => { setCategoryFilter(value); setPage(1); }}
              searchQuery={searchQuery}
              onSearchQueryChange={(value) => { setSearchQuery(value); setPage(1); }}
              sortBy={sortBy}
              onSortByChange={(value) => { setSortBy(value); setPage(1); }}
              viewMode={viewMode}
              onViewModeChange={setViewMode}
              categories={categories}
              counts={counts}
            />
          )}
          {!visible.length && <p className="text-sm text-slate-600">No results in this view.</p>}
          {visible.length > 0 && (viewMode === "cards" ? (
            <div className="grid gap-3 md:grid-cols-2">
              {visible.map((result) => <ResultCard key={result.platformId} result={result} />)}
            </div>
          ) : <ResultTable results={visible} />)}
          {visible.length > 0 && (
            <Pagination currentPage={currentPage} totalItems={filtered.length} pageSize={pageSize} onPageChange={setPage} onPageSizeChange={(size) => { setPageSize(size); setPage(1); }} pageSizeOptions={[12, 24, 48]} />
          )}
        </section>
      )}
      {summary && matches.length > 0 && <PrintableReport summary={summary} matches={matches} />}
    </div>
  );
}
