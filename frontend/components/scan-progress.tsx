export function ScanProgress({
  totalChecked,
  totalPlatforms,
  currentPlatform,
  onCancel,
  isCancelling,
}: {
  totalChecked: number;
  totalPlatforms: number;
  currentPlatform: string;
  onCancel: () => void;
  isCancelling: boolean;
}) {
  return (
    <div className="space-y-2 rounded-xl border border-indigo-100 bg-indigo-50 p-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <p aria-live="polite" className="text-sm font-semibold text-slate-900">
          Checked {totalChecked} of {totalPlatforms} public profile rules
        </p>
        <button className="text-sm underline" type="button" onClick={onCancel} disabled={isCancelling}>
          {isCancelling ? "Cancelling..." : "Cancel check"}
        </button>
      </div>
      <progress aria-label="Username check progress" value={totalChecked} max={totalPlatforms || 1} className="w-full accent-indigo-700" />
      {currentPlatform && <p className="text-xs text-slate-600">Checking {currentPlatform}</p>}
    </div>
  );
}
