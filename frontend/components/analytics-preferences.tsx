"use client";

import { useEffect, useState } from "react";
import Script from "next/script";

const preferenceKey = "osintscan-analytics";

export function AnalyticsPreferences({ measurementId }: { measurementId: string }) {
  const [choice, setChoice] = useState<"granted" | "denied">("denied");
  const [show, setShow] = useState(false);
  const [allowOnPage, setAllowOnPage] = useState(false);

  useEffect(() => {
    const existing = localStorage.getItem(preferenceKey);
    if (existing === "granted") setChoice("granted");
    setAllowOnPage(!window.location.search && window.location.pathname !== "/search");
  }, []);

  function save(next: "granted" | "denied") {
    localStorage.setItem(preferenceKey, next);
    if (choice === "granted" && next === "denied") {
      for (const cookie of document.cookie.split(";")) {
        const name = cookie.split("=")[0].trim();
        if (name === "_ga" || name.startsWith("_ga_")) {
          document.cookie = `${name}=; Max-Age=0; Path=/`;
          document.cookie = `${name}=; Max-Age=0; Path=/; Domain=osintscan.app`;
        }
      }
      window.location.reload();
      return;
    }
    setChoice(next);
    setShow(false);
  }

  return (
    <div id="analytics-preferences" className="no-print mx-auto w-full max-w-6xl px-5 pb-5 text-sm text-slate-600">
      <button type="button" className="underline" aria-expanded={show} onClick={() => setShow(!show)}>
        Analytics preferences
      </button>
      {show && (
        <div className="mt-3 max-w-lg rounded-xl border border-slate-200 bg-white p-4">
          <p>Optional Google Analytics measures page visits. Your choice is saved in this browser.</p>
          <div className="mt-3 flex flex-wrap gap-3">
            <button type="button" className="rounded-lg bg-indigo-700 px-3 py-2 !text-white" onClick={() => save("granted")}>Allow analytics</button>
            <button type="button" className="rounded-lg border border-slate-300 px-3 py-2" onClick={() => save("denied")}>Reject analytics</button>
          </div>
        </div>
      )}
      {choice === "granted" && allowOnPage && (
        <>
          <Script id="analytics-initialize" strategy="afterInteractive">
            {`window.dataLayer = window.dataLayer || [];
              function gtag(){window.dataLayer.push(arguments);}
              gtag('consent','default',{ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied',analytics_storage:'granted'});
              gtag('js', new Date());
              gtag('config', ${JSON.stringify(measurementId)}, {
                send_page_view: false, allow_google_signals: false, allow_ad_personalization_signals: false
              });
              gtag('event','page_view',{page_location:window.location.origin + window.location.pathname,page_referrer:''});`}
          </Script>
          <Script strategy="afterInteractive" src={`https://www.googletagmanager.com/gtag/js'id=${measurementId}`} />
        </>
      )}
    </div>
  );
}
