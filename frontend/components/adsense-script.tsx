import { ADSENSE_PUBLISHER_ID, isAdSensePage } from "@/lib/advertising";

export function AdSenseScript({ pathname }: { pathname: string }) {
  if (process.env.NODE_ENV !== "production" || !isAdSensePage(pathname)) return null;

  return (
    <script
      async
      src={`https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${ADSENSE_PUBLISHER_ID}`}
      crossOrigin="anonymous"
    />
  );
}
