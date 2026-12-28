import type { Metadata } from "next";
import "./globals.css";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { AnalyticsPreferences } from "@/components/analytics-preferences";
import { ADSENSE_PUBLISHER_ID } from "@/lib/advertising";
import { SITE_URL, brandDescription } from "@/lib/site";

const analyticsId = /^G-[A-Z0-9]+$/.test(process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID || "")
  ? process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID
  : undefined;

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: "OSINTScan – Free Username Search & Digital Footprint Checker", template: "%s | OSINTScan" },
  description: brandDescription,
  authors: [{ name: "Soman Abbasi", url: "/about" }],
  icons: {
    icon: ["/favicon.ico", "/icon.png"],
    apple: "/apple-touch-icon.png",
  },
  manifest: "/site.webmanifest",
  verification: { google: "BFtPanIXisSNmF0wW1-fwbPoYjsLWCfvTt4VP_HGmtw" },
  other: { "google-adsense-account": ADSENSE_PUBLISHER_ID },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body className="flex min-h-screen flex-col bg-slate-50 font-sans text-slate-900 antialiased">
        <Header />
        <div className="flex-1">{children}</div>
        <Footer />
        {analyticsId && <AnalyticsPreferences measurementId={analyticsId} />}
      </body>
    </html>
  );
}
