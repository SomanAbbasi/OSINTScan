import Link from "@/components/site-link";

export function PrivacyNotice() {
  return (
    <p className="text-sm leading-6 text-slate-600">
      Use a username that belongs to you. A match does not prove account ownership. Searches are
      processed in temporary memory and are not logged or saved to a search history.{" "}
      <Link className="underline" href="/privacy">Privacy details</Link>
    </p>
  );
}
