import type { ReactNode } from "react";
import Link from "@/components/site-link";
import { ScanWorkspace } from "@/components/scan-workspace";
import { reviewedPlatformIds } from "@/lib/platforms";

export function UsernameAuditPage({
  children,
  showGuide = true,
}: { children?: ReactNode; showGuide?: boolean }) {
  return (
    <main className="mx-auto w-full max-w-6xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8 lg:py-16 space-y-6">
      {children}
      <h1 className="max-w-4xl text-3xl font-bold tracking-tight text-balance text-slate-950 sm:text-4xl lg:text-5xl">Search for your own username</h1>
      <p className="max-w-3xl text-base leading-7 text-slate-600 sm:text-lg sm:leading-8">
        Run a free username search across reviewed public profile sources. Verify any promising match
        through your own account records before updating or closing a profile.
      </p>
      <ScanWorkspace allowedIds={reviewedPlatformIds} />
      {showGuide && (
        <div className="reading-copy max-w-3xl">
          <h2>Enter the handle from your public profile</h2>
          <p>Use the exact handle from the profile address or the username listed in account settings. A display name can contain spaces, formatting, or an old name people recognize, while the account has a different handle. Copy just the handle from your own record. Enter it without the leading @, the site address, or any extra punctuation you did not actually use.</p>
          <p>If the account has been through a rename, check the current spelling first and run your own former handle as a separate check. Keep an old handle on your personal list if you still have links or receipts that refer to it. An unrelated account can pick up the former handle, so verify the destination before editing or reporting anything.</p>
          <h2>Read the signals before acting</h2>
          <p>A possible match means a reviewed public endpoint produced the expected profile signals. A missing result or an unavailable check means the scanner could not confirm a public profile at that address. Websites can change their responses, require sign-in for some views, or limit requests. Check important accounts directly from your own signed-in settings and verify the exact public profile URL there.</p>
          <p>Use the filters to find a specific service in your own results. If you save a copy, keep only the names and URLs you need to complete your account review. A result you could not confirm can stay on a short follow-up list while you work on the accounts you already recognize.</p>
          <h2>Verify results on the platforms you use</h2>
          <ul>
            <li><Link href="/platforms/snapchat">Snapchat username search</Link> and Public Profile checks</li>
            <li><Link href="/platforms/instagram">Instagram username search</Link> and profile visibility</li>
            <li><Link href="/platforms/tiktok">TikTok username search</Link> and profile links</li>
            <li><Link href="/platforms/reddit">Reddit username search</Link> and account history</li>
            <li><Link href="/platforms/github-user">GitHub username search</Link> and public contribution details</li>
          </ul>
          <p><Link href="/guides/why-username-search-results-can-be-wrong">Learn how to verify your own results</Link> or browse the <Link href="/guides">privacy and account-security guides</Link>.</p>
        </div>
      )}
    </main>
  );
}
