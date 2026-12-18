import { NextRequest, NextResponse } from "next/server";
import { isAdSensePage } from "@/lib/advertising";

const searchParameters = new Set(["q", "query", "target", "username", "email", "phone", "scan", "scanid", "result"]);

export function middleware(request: NextRequest) {
  const { pathname, searchParams } = request.nextUrl;
  const privateKeys = [...searchParams.keys()].filter((key) => searchParameters.has(key.toLowerCase()));

  let response = NextResponse.next();
  if (privateKeys.length && isAdSensePage(pathname)) {
    const canonicalRequest = request.nextUrl.clone();
    for (const key of privateKeys) canonicalRequest.searchParams.delete(key);
    response = NextResponse.redirect(canonicalRequest, 307);
    response.headers.set("Referrer-Policy", "no-referrer");
  }

  if (pathname === "/search" || privateKeys.length > 0) {
    response.headers.set("X-Robots-Tag", "noindex, follow");
    response.headers.set("Cache-Control", "private, no-store");
  }

  return response;
}

export const config = {
  matcher: ["/((?!api/|_next/|.*\\..*).*)"],
};
