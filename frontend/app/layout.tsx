import type { Metadata } from "next";
import "./globals.css";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { AnalyticsPreferences } from "@/components/analytics-preferences";
import { PUBLISHER_ID, SITE_URL, brandDescription } from "@/lib/site";

const analyticsId = /^G-[A-Z0-9]+$/.test(process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID || "")
  ? process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID
  : undefined;

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: "Personal Digital Footprint Check | OSINTScan", template: "%s | OSINTScan" },
  description: brandDescription,
  authors: [{ name: "Soman Abbasi", url: "/about" }],
  icons: {
    icon: ["/favicon.ico", "/icon.png"],
    apple: "/apple-touch-icon.png",
  },
  manifest: "/site.webmanifest",
  verification: { google: "BFtPanIXisSNmF0wW1-fwbPoYjsLWCfvTt4VP_HGmtw" },
  other: PUBLISHER_ID ? { "google-adsense-account": PUBLISHER_ID } : undefined,
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body className="flex min-h-screen flex-col bg-slate-50 font-sans text-slate-900 antialiased">
        <Header />
        <div className="flex-1">{children}</div>
        <Footer />
        {analyticsId && <AnalyticsPreferences measurementId={analyticsId} />}
        {/*
          AdSense script slot. ADSENSE_PUBLISHER_ID enables ownership verification above.
          After approval, load the publisher script through your certified consent platform
          on eligible editorial pages only. Keep ads out of the username form and results.

          <script async
            src={`https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${PUBLISHER_ID}`}
            crossOrigin="anonymous"
          />
        */}
      </body>
    </html>
  );
}
